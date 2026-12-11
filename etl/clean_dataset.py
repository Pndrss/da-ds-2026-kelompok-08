"""Modular Data Cleaning pipeline for BPS Sumatera Utara (2016-2025).

Implements Data Processing & Cleaning theory (W4S01 & W5S01):
schema standardization, text sanitization, 1:1 entity resolution,
scale-verified unit normalization, period/series separation, structural
zero reclassification, deterministic source-priority deduplication,
cross-sector accounting verification, Tukey IQR & MAD outlier flagging,
and separation into 3 clean wide CSV tables:
  - data/cleaned/provinsi_sumut.csv
  - data/cleaned/kabupaten_kota.csv
  - data/cleaned/sektor_lapangan_usaha.csv
"""

from __future__ import annotations

import argparse
import html
import re
from dataclasses import dataclass
from pathlib import Path

import numpy as np
import pandas as pd

DEFAULT_RAW_PATH = Path("data/raw/data_bps_sumut_2016_2025_long.csv")
DEFAULT_OUT_DIR = Path("data/cleaned")

SOURCE_PRIORITY: dict[str, int] = {
    "Tabel Excel resmi BPS (Sektor_Tambahan.xlsx)": 1,
    "WebAPI SIMDASI": 2,
    "WebAPI dinamis": 3,
    "Publikasi BPS PDF": 4,
    "WebAPI tabel statis": 5,
}

SECTORS: list[tuple[str, str]] = [
    ("A", "Pertanian, Kehutanan, dan Perikanan"),
    ("B", "Pertambangan dan Penggalian"),
    ("C", "Industri Pengolahan"),
    ("D", "Pengadaan Listrik dan Gas"),
    ("E", "Pengadaan Air, Pengelolaan Sampah, Limbah, dan Daur Ulang"),
    ("F", "Konstruksi"),
    ("G", "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor"),
    ("H", "Transportasi dan Pergudangan"),
    ("I", "Penyediaan Akomodasi dan Makan Minum"),
    ("J", "Informasi dan Komunikasi"),
    ("K", "Jasa Keuangan dan Asuransi"),
    ("L", "Real Estat"),
    ("M,N", "Jasa Perusahaan"),
    ("O", "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial Wajib"),
    ("P", "Jasa Pendidikan"),
    ("Q", "Jasa Kesehatan dan Kegiatan Sosial"),
    ("R,S,T,U", "Jasa Lainnya"),
]

SECTOR_MAP = dict(SECTORS)

SECTOR_KEYWORDS: list[tuple[str, tuple[str, ...]]] = [
    ("A", ("pertanian",)),
    ("B", ("pertambangan",)),
    ("C", ("industri pengolahan",)),
    ("D", ("listrik dan gas",)),
    ("E", ("pengadaan air",)),
    ("F", ("konstruksi",)),
    ("G", ("perdagangan besar",)),
    ("H", ("transportasi",)),
    ("I", ("penyediaan akomodasi", "makan minum")),
    ("J", ("informasi dan komunikasi",)),
    ("K", ("jasa keuangan",)),
    ("L", ("real estat", "real estate")),
    ("M,N", ("jasa perusahaan",)),
    ("O", ("administrasi pemerintahan",)),
    ("P", ("jasa pendidikan",)),
    ("Q", ("jasa kesehatan",)),
    ("R,S,T,U", ("jasa lainnya",)),
]

UNIT_NORMALIZATION: dict[str, str] = {
    "miliar rupiah": "Miliar rupiah",
    "milyar rupiah": "Miliar rupiah",
    "juta rupiah": "Juta rupiah",
    "ribu rupiah": "Ribu rupiah",
    "persen": "Persen",
    "indeks": "Indeks",
    "tahun": "Tahun",
}

PERIOD_MAP: dict[str, str] = {
    "tahun": "Tahunan",
    "agustus": "Agustus",
    "semester 2 (agustus)": "Agustus",
    "februari": "Februari",
    "semester 1 (februari)": "Februari",
    "maret": "Maret",
    "semester 1 (maret)": "Maret",
    "semester 2 (september)": "September",
    "semester 1": "Semester 1",
    "semester 2": "Semester 2",
}


@dataclass
class CleaningReport:
    """Tracks exact row/anomaly counts across every cleaning stage."""

    raw_rows: int = 0
    raw_cols: int = 0
    invalid_numeric_dropped: int = 0
    unit_tahun_fixed: int = 0
    juta_converted_to_miliar: int = 0
    juta_mislabeled_miliar_kept: int = 0
    quarterly_rows_isolated: int = 0
    structural_zeros_nulled: int = 0
    pre_dedup_rows: int = 0
    post_dedup_rows: int = 0
    duplicates_resolved: int = 0
    conflicting_value_keys: int = 0
    provinsi_rows: int = 0
    kabupaten_rows: int = 0
    sektor_rows: int = 0


def sanitize_text_series(series: pd.Series) -> pd.Series:
    """Strip whitespace, decode HTML entities, and collapse repeated spaces."""
    if series.empty:
        return series
    mask = series.notna()
    cleaned = series.copy()
    vals = (
        series.loc[mask]
        .astype(str)
        .map(html.unescape)
        .str.replace("\xa0", " ", regex=False)
        .str.replace(r"\s+", " ", regex=True)
        .str.strip()
    )
    cleaned.loc[mask] = vals
    return cleaned


def validate_geography(df: pd.DataFrame) -> pd.DataFrame:
    """Enforce 1:1 kode_wilayah <-> nama_wilayah mapping and assign tingkat_wilayah."""
    mapping = df.groupby("kode_wilayah")["nama_wilayah"].nunique()
    bad_codes = mapping[mapping > 1]
    if not bad_codes.empty:
        raise ValueError(f"Non-1:1 nama_wilayah for kode_wilayah: {bad_codes.to_dict()}")

    rev_mapping = df.groupby("nama_wilayah")["kode_wilayah"].nunique()
    bad_names = rev_mapping[rev_mapping > 1]
    if not bad_names.empty:
        raise ValueError(f"Non-1:1 kode_wilayah for nama_wilayah: {bad_names.to_dict()}")

    out = df.copy()
    out["tingkat_wilayah"] = np.where(
        out["kode_wilayah"] == 1200, "Provinsi", "Kabupaten/Kota"
    )
    return out


def normalize_units(df: pd.DataFrame, report: CleaningReport) -> pd.DataFrame:
    """Harmonize unit labels and fix verified scale/label discrepancies."""
    out = df.copy()
    out["satuan_clean"] = out["satuan"].str.lower().map(UNIT_NORMALIZATION)
    unmapped = out["satuan_clean"].isna()
    if unmapped.any():
        raise ValueError(f"Unmapped satuan values: {out.loc[unmapped, 'satuan'].unique().tolist()}")

    # 1) Fix mislabeled 'Tahun' on Pertumbuhan ekonomi (Padang Lawas WebAPI dinamis)
    mask_tahun_err = (out["indikator"] == "Pertumbuhan ekonomi") & (
        out["satuan_clean"] == "Tahun"
    )
    report.unit_tahun_fixed = int(mask_tahun_err.sum())
    out.loc[mask_tahun_err, "satuan_clean"] = "Persen"

    # 2) Verified scale check for 'Juta rupiah':
    #    - PDRB ADHK static table rows (475,312 .. 121,300,000) are genuinely in Juta -> / 1000
    #    - PDRB ADHB static table rows for 1200 Jasa Lainnya (817.65 .. 978.39) sum to 3,523.51
    #      which already matches Miliar rupiah -> fix unit label only, do NOT divide.
    mask_juta = out["satuan_clean"] == "Juta rupiah"
    mask_juta_scale = mask_juta & (out["indikator"] == "PDRB ADHK")
    mask_juta_label_only = mask_juta & (out["indikator"] != "PDRB ADHK")

    out.loc[mask_juta_scale, "nilai"] = out.loc[mask_juta_scale, "nilai"] / 1000.0
    out.loc[mask_juta, "satuan_clean"] = "Miliar rupiah"

    report.juta_converted_to_miliar = int(mask_juta_scale.sum())
    report.juta_mislabeled_miliar_kept = int(mask_juta_label_only.sum())
    return out


def _classify_sector_and_period(row: pd.Series) -> tuple[str, str, str, str]:
    """Extract canonical (indikator_baku, seri_metodologi, sektor_kode, periode_clean)."""
    ind = row["indikator"]
    kat = row["kategori"]
    per_raw = row["periode"]
    sumber = row["sumber"]
    low_kat = kat.lower()
    low_sumber = sumber.lower()

    periode_clean = PERIOD_MAP.get(per_raw.lower(), per_raw)

    # Quarter detection inside static table kategori, e.g. '; 2016*); IV'
    q_match = re.search(r";\s*(I|II|III|IV)\s*$", kat)
    if q_match:
        periode_clean = f"Triwulan {q_match.group(1)}"

    if ind in ("PDRB ADHB", "PDRB ADHK", "Pertumbuhan ekonomi"):
        sektor_kode = "UNMAPPED"
        for code, kws in SECTOR_KEYWORDS:
            if any(kw in low_kat for kw in kws):
                sektor_kode = code
                break
        if sektor_kode == "UNMAPPED" and any(
            tok in low_kat for tok in ("total", "produk domestik", "pdrb")
        ):
            sektor_kode = "TOTAL"
        if ind == "PDRB ADHK" or ind == "Pertumbuhan ekonomi":
            seri = "ADHK_2010"
        else:
            seri = "ADHB"
        return (ind, seri, sektor_kode, periode_clean)

    if ind == "Indeks Pembangunan Manusia":
        if "long form" in low_sumber or "sp2020" in low_kat or "2024" in low_sumber or "2025" in low_sumber:
            seri = "LF_SP2020"
        else:
            seri = "SP2010"
        return (ind, seri, "NON_SECTOR", periode_clean)

    if ind == "PDRB per kapita":
        if "konstan" in low_kat or low_kat.endswith(" hk") or "konstan" in low_sumber:
            return ("PDRB per kapita ADHK", "ADHK_2010", "NON_SECTOR", periode_clean)
        return ("PDRB per kapita ADHB", "ADHB", "NON_SECTOR", periode_clean)

    return (ind, "Standar", "NON_SECTOR", periode_clean)


def standardize_entities_and_series(df: pd.DataFrame) -> pd.DataFrame:
    """Classify canonical indicator names, methodological series, sectors, and periods."""
    parsed = df.apply(_classify_sector_and_period, axis=1, result_type="expand")
    out = df.copy()
    out["indikator_baku"] = parsed[0]
    out["seri_metodologi"] = parsed[1]
    out["sektor_kode"] = parsed[2]
    out["periode_clean"] = parsed[3]
    out["nama_sektor"] = out["sektor_kode"].map(
        lambda k: SECTOR_MAP.get(k, "Total PDRB" if k == "TOTAL" else "")
    )
    if (out["sektor_kode"] == "UNMAPPED").any():
        bad = out.loc[out["sektor_kode"] == "UNMAPPED", ["indikator", "kategori"]].drop_duplicates()
        raise ValueError(f"Unmapped sector categories:\n{bad}")
    return out


def reclassify_structural_zeros(df: pd.DataFrame, report: CleaningReport) -> pd.DataFrame:
    """Convert unreported Sektor E 0.0 placeholders (2016-2020 Nias/Nias Barat/Padang Lawas) to NaN."""
    out = df.copy()
    mask_sektor_e_zero = (
        out["indikator_baku"].isin(["PDRB ADHB", "PDRB ADHK", "Pertumbuhan ekonomi"])
        & (out["sektor_kode"] == "E")
        & (out["nilai"] == 0.0)
    )
    report.structural_zeros_nulled = int(mask_sektor_e_zero.sum())
    out.loc[mask_sektor_e_zero, "nilai"] = np.nan
    return out


def resolve_source_duplicates(df: pd.DataFrame, report: CleaningReport) -> pd.DataFrame:
    """Deduplicate identical semantic keys using deterministic BPS authority hierarchy."""
    key_cols = [
        "kode_wilayah",
        "indikator_baku",
        "seri_metodologi",
        "sektor_kode",
        "tahun",
        "periode_clean",
    ]
    out = df.copy()
    out["prioritas_sumber"] = out["metode"].map(SOURCE_PRIORITY).fillna(99).astype(int)
    out["is_null"] = out["nilai"].isna()

    grouped_vals = out.groupby(key_cols, sort=False)["nilai"]
    spread = grouped_vals.transform("max") - grouped_vals.transform("min")
    report.conflicting_value_keys = int(
        out.loc[spread > 0.011].groupby(key_cols, sort=False).ngroups
    )

    out_sorted = out.sort_values(
        key_cols + ["is_null", "prioritas_sumber", "tanggal_akses"],
        ascending=[True] * len(key_cols) + [True, True, False],
    )
    dedup = out_sorted.drop_duplicates(subset=key_cols, keep="first").copy()

    report.pre_dedup_rows = len(out)
    report.post_dedup_rows = len(dedup)
    report.duplicates_resolved = len(out) - len(dedup)
    return dedup


def _iqr_outlier_mask(values: pd.Series) -> pd.Series:
    """Return boolean mask of Tukey IQR outliers (Q1 - 1.5*IQR, Q3 + 1.5*IQR)."""
    valid = values.dropna()
    if len(valid) < 4:
        return pd.Series(False, index=values.index)
    q1, q3 = valid.quantile([0.25, 0.75])
    iqr = q3 - q1
    if iqr == 0:
        return pd.Series(False, index=values.index)
    lower = q1 - 1.5 * iqr
    upper = q3 + 1.5 * iqr
    return (values < lower) | (values > upper)


def _mad_outlier_mask(values: pd.Series, threshold: float = 3.5) -> pd.Series:
    """Return boolean mask of robust Modified Z-score outliers (|0.6745*(x-med)/MAD| > threshold)."""
    valid = values.dropna()
    if len(valid) < 4:
        return pd.Series(False, index=values.index)
    med = valid.median()
    mad = (valid - med).abs().median()
    if mad == 0:
        return pd.Series(False, index=values.index)
    mod_z = 0.6745 * (values - med).abs() / mad
    return mod_z > threshold


def _attach_outlier_flags(
    df: pd.DataFrame, numeric_cols: list[str], group_col: str | list[str] | None = None
) -> pd.DataFrame:
    """Flag Tukey IQR and Robust MAD statistical outliers cleanly without removing observations."""
    out = df.copy()
    iqr_hits: dict[int, list[str]] = {idx: [] for idx in out.index}
    mad_hits: dict[int, list[str]] = {idx: [] for idx in out.index}

    for col in numeric_cols:
        if col not in out.columns:
            continue
        if group_col is None:
            m_iqr = _iqr_outlier_mask(out[col])
            m_mad = _mad_outlier_mask(out[col])
        else:
            m_iqr = out.groupby(group_col, sort=False)[col].transform(_iqr_outlier_mask)
            m_mad = out.groupby(group_col, sort=False)[col].transform(_mad_outlier_mask)

        for idx in out.index[m_iqr.fillna(False)]:
            iqr_hits[idx].append(col)
        for idx in out.index[m_mad.fillna(False)]:
            mad_hits[idx].append(col)

    out["flag_outlier_iqr"] = ["; ".join(iqr_hits[i]) if iqr_hits[i] else "Normal" for i in out.index]
    out["flag_outlier_mad"] = ["; ".join(mad_hits[i]) if mad_hits[i] else "Normal" for i in out.index]
    return out


def _coalesce_periods(
    df: pd.DataFrame,
    indikator: str,
    preferred_periods: list[str],
) -> pd.DataFrame:
    """Select one canonical observation per (kode_wilayah, tahun) across period priority."""
    sub = df[df["indikator_baku"] == indikator].copy()
    rank_map = {p: idx for idx, p in enumerate(preferred_periods)}
    sub = sub[sub["periode_clean"].isin(rank_map)].copy()
    sub["period_rank"] = sub["periode_clean"].map(rank_map)
    sub["is_null"] = sub["nilai"].isna()
    sub = sub.sort_values(
        ["kode_wilayah", "tahun", "is_null", "period_rank", "prioritas_sumber"],
        ascending=[True, True, True, True, True],
    )
    return sub.drop_duplicates(subset=["kode_wilayah", "tahun"], keep="first")


def _extract_series(
    df: pd.DataFrame,
    indikator: str,
    sektor_kode: str = "NON_SECTOR",
    periode: str | list[str] = "Tahunan",
    seri: str | None = None,
) -> pd.Series:
    """Extract aligned Series indexed by (kode_wilayah, tahun)."""
    if isinstance(periode, list):
        sub = _coalesce_periods(df, indikator, periode)
    else:
        mask = (df["indikator_baku"] == indikator) & (df["periode_clean"] == periode)
        if sektor_kode != "ANY":
            mask &= df["sektor_kode"] == sektor_kode
        if seri is not None:
            mask &= df["seri_metodologi"] == seri
        sub = df.loc[mask].copy()
        if sub.duplicated(subset=["kode_wilayah", "tahun"]).any():
            sub = sub.sort_values(["kode_wilayah", "tahun", "prioritas_sumber"]).drop_duplicates(
                subset=["kode_wilayah", "tahun"], keep="first"
            )
    return sub.set_index(["kode_wilayah", "tahun"])["nilai"]


def build_provinsi_table(
    clean_annual: pd.DataFrame, sektor_df: pd.DataFrame
) -> pd.DataFrame:
    """Build Clean Wide CSV for Provinsi Sumatera Utara (kode_wilayah == 1200, 10 rows)."""
    prov = clean_annual[clean_annual["kode_wilayah"] == 1200].copy()
    years = sorted(prov["tahun"].unique().tolist())
    base = pd.DataFrame(
        {
            "kode_wilayah": [1200] * len(years),
            "nama_wilayah": ["Sumatera Utara"] * len(years),
            "tingkat_wilayah": ["Provinsi"] * len(years),
            "tahun": years,
        }
    ).set_index(["kode_wilayah", "tahun"])

    base["pdrb_adhb_miliar"] = _extract_series(prov, "PDRB ADHB", "TOTAL", "Tahunan")
    base["pdrb_adhk_miliar"] = _extract_series(prov, "PDRB ADHK", "TOTAL", "Tahunan")
    base["pertumbuhan_ekonomi_persen"] = _extract_series(prov, "Pertumbuhan ekonomi", "TOTAL", "Tahunan")
    base["pertumbuhan_sem1_persen"] = _extract_series(prov, "Pertumbuhan ekonomi", "TOTAL", "Semester 1")
    base["pertumbuhan_sem2_persen"] = _extract_series(prov, "Pertumbuhan ekonomi", "TOTAL", "Semester 2")
    base["pdrb_perkapita_adhb_ribu"] = _extract_series(prov, "PDRB per kapita ADHB", "NON_SECTOR", "Tahunan")
    base["pdrb_perkapita_adhk_ribu"] = _extract_series(prov, "PDRB per kapita ADHK", "NON_SECTOR", "Tahunan")

    base["ipm_sp2010"] = _extract_series(prov, "Indeks Pembangunan Manusia", "NON_SECTOR", "Tahunan", "SP2010")
    base["ipm_lf_sp2020"] = _extract_series(prov, "Indeks Pembangunan Manusia", "NON_SECTOR", "Tahunan", "LF_SP2020")
    base["ipm"] = base["ipm_lf_sp2020"].combine_first(base["ipm_sp2010"])
    base["seri_ipm_aktif"] = np.where(base["ipm_lf_sp2020"].notna(), "LF_SP2020", "SP2010")

    base["kemiskinan_maret_persen"] = _extract_series(prov, "Persentase penduduk miskin", "NON_SECTOR", "Maret")
    base["kemiskinan_september_persen"] = _extract_series(prov, "Persentase penduduk miskin", "NON_SECTOR", "September")

    base["tpt_agustus_persen"] = _extract_series(
        prov, "Tingkat Pengangguran Terbuka (TPT)", "NON_SECTOR", ["Agustus", "Tahunan"]
    )
    base["tpt_februari_persen"] = _extract_series(
        prov, "Tingkat Pengangguran Terbuka (TPT)", "NON_SECTOR", "Februari"
    )
    base["tpak_agustus_persen"] = _extract_series(
        prov, "Tingkat Partisipasi Angkatan Kerja (TPAK)", "NON_SECTOR", ["Agustus", "Tahunan"]
    )
    base["tpak_februari_persen"] = _extract_series(
        prov, "Tingkat Partisipasi Angkatan Kerja (TPAK)", "NON_SECTOR", "Februari"
    )

    # Accounting check: Sum of 17 sectors vs TOTAL PDRB
    sec_prov = (
        sektor_df[sektor_df["kode_wilayah"] == 1200]
        .groupby(["kode_wilayah", "tahun"], as_index=True)[["pdrb_adhb_miliar", "pdrb_adhk_miliar"]]
        .sum(min_count=17)
    )
    base["selisih_sum_sektor_adhb_miliar"] = (base["pdrb_adhb_miliar"] - sec_prov["pdrb_adhb_miliar"]).round(4)
    base["selisih_sum_sektor_adhk_miliar"] = (base["pdrb_adhk_miliar"] - sec_prov["pdrb_adhk_miliar"]).round(4)

    out = base.reset_index()
    numeric_cols = [
        "pdrb_adhb_miliar",
        "pdrb_adhk_miliar",
        "pertumbuhan_ekonomi_persen",
        "pdrb_perkapita_adhb_ribu",
        "pdrb_perkapita_adhk_ribu",
        "ipm",
        "kemiskinan_maret_persen",
        "tpt_agustus_persen",
        "tpak_agustus_persen",
    ]
    out["jumlah_missing_indikator_utama"] = out[numeric_cols].isna().sum(axis=1)
    out = _attach_outlier_flags(out, numeric_cols, group_col=None)
    ordered_cols = ["kode_wilayah", "nama_wilayah", "tingkat_wilayah", "tahun"] + [
        c for c in out.columns if c not in ("kode_wilayah", "nama_wilayah", "tingkat_wilayah", "tahun")
    ]
    return out[ordered_cols].sort_values(["kode_wilayah", "tahun"]).reset_index(drop=True)


def build_kabupaten_table(
    clean_annual: pd.DataFrame, sektor_df: pd.DataFrame
) -> pd.DataFrame:
    """Build Clean Wide CSV for 33 Kabupaten/Kota (33 x 10 = 330 rows)."""
    kab = clean_annual[clean_annual["kode_wilayah"] != 1200].copy()
    grid = (
        kab[["kode_wilayah", "nama_wilayah", "tingkat_wilayah", "tahun"]]
        .drop_duplicates()
        .sort_values(["kode_wilayah", "tahun"])
        .set_index(["kode_wilayah", "tahun"])
    )

    grid["pdrb_adhb_miliar"] = _extract_series(kab, "PDRB ADHB", "TOTAL", "Tahunan")
    grid["pdrb_adhk_miliar"] = _extract_series(kab, "PDRB ADHK", "TOTAL", "Tahunan")
    grid["pertumbuhan_ekonomi_persen"] = _extract_series(kab, "Pertumbuhan ekonomi", "TOTAL", "Tahunan")
    grid["pdrb_perkapita_adhb_ribu"] = _extract_series(kab, "PDRB per kapita ADHB", "NON_SECTOR", "Tahunan")
    grid["pdrb_perkapita_adhk_ribu"] = _extract_series(kab, "PDRB per kapita ADHK", "NON_SECTOR", "Tahunan")

    grid["ipm_sp2010"] = _extract_series(kab, "Indeks Pembangunan Manusia", "NON_SECTOR", "Tahunan", "SP2010")
    grid["ipm_lf_sp2020"] = _extract_series(kab, "Indeks Pembangunan Manusia", "NON_SECTOR", "Tahunan", "LF_SP2020")
    grid["ipm"] = grid["ipm_lf_sp2020"].combine_first(grid["ipm_sp2010"])
    grid["seri_ipm_aktif"] = np.where(grid["ipm_lf_sp2020"].notna(), "LF_SP2020", "SP2010")

    grid["kemiskinan_maret_persen"] = _extract_series(kab, "Persentase penduduk miskin", "NON_SECTOR", "Maret")
    grid["tpt_agustus_persen"] = _extract_series(
        kab, "Tingkat Pengangguran Terbuka (TPT)", "NON_SECTOR", ["Agustus", "Tahunan"]
    )
    grid["tpak_agustus_persen"] = _extract_series(
        kab, "Tingkat Partisipasi Angkatan Kerja (TPAK)", "NON_SECTOR", ["Agustus", "Tahunan"]
    )

    # Track whether Sakernas 2017-2025 used SIMDASI or WebAPI dinamis fallback
    sak_src = (
        _coalesce_periods(kab, "Tingkat Pengangguran Terbuka (TPT)", ["Agustus", "Tahunan"])
        .set_index(["kode_wilayah", "tahun"])["metode"]
    )
    grid["sumber_tpt"] = sak_src

    sec_kab = (
        sektor_df[sektor_df["kode_wilayah"] != 1200]
        .groupby(["kode_wilayah", "tahun"], as_index=True)[["pdrb_adhb_miliar", "pdrb_adhk_miliar"]]
        .sum(min_count=16)
    )
    grid["selisih_sum_sektor_adhb_miliar"] = (grid["pdrb_adhb_miliar"] - sec_kab["pdrb_adhb_miliar"]).round(4)
    grid["selisih_sum_sektor_adhk_miliar"] = (grid["pdrb_adhk_miliar"] - sec_kab["pdrb_adhk_miliar"]).round(4)

    out = grid.reset_index()
    numeric_cols = [
        "pdrb_adhb_miliar",
        "pdrb_adhk_miliar",
        "pertumbuhan_ekonomi_persen",
        "pdrb_perkapita_adhb_ribu",
        "pdrb_perkapita_adhk_ribu",
        "ipm",
        "kemiskinan_maret_persen",
        "tpt_agustus_persen",
        "tpak_agustus_persen",
    ]
    out["jumlah_missing_indikator_utama"] = out[numeric_cols].isna().sum(axis=1)
    # Cross-sectional outlier profiling per year across 33 districts
    out = _attach_outlier_flags(out, numeric_cols, group_col="tahun")
    ordered_cols = ["kode_wilayah", "nama_wilayah", "tingkat_wilayah", "tahun"] + [
        c for c in out.columns if c not in ("kode_wilayah", "nama_wilayah", "tingkat_wilayah", "tahun")
    ]
    return out[ordered_cols].sort_values(["kode_wilayah", "tahun"]).reset_index(drop=True)


def build_sektor_table(clean_annual: pd.DataFrame) -> pd.DataFrame:
    """Build Clean Wide CSV for 17 Sektor Lapangan Usaha across 34 regions x 10 years."""
    sec = clean_annual[
        clean_annual["sektor_kode"].isin(SECTOR_MAP.keys())
        & (clean_annual["periode_clean"] == "Tahunan")
    ].copy()

    # Master grid: 34 regions x 10 years x 17 canonical sectors = 5,780 rows
    regions = (
        clean_annual[["kode_wilayah", "nama_wilayah", "tingkat_wilayah"]]
        .drop_duplicates()
        .sort_values("kode_wilayah")
    )
    years = sorted(clean_annual["tahun"].unique().tolist())
    sector_df_meta = pd.DataFrame(SECTORS, columns=["kode_sektor", "nama_sektor"])

    grid = (
        regions.assign(_k=1)
        .merge(pd.DataFrame({"tahun": years, "_k": 1}), on="_k")
        .merge(sector_df_meta.assign(_k=1), on="_k")
        .drop(columns="_k")
        .set_index(["kode_wilayah", "tahun", "kode_sektor"])
    )

    for ind_name, col_name in [
        ("PDRB ADHB", "pdrb_adhb_miliar"),
        ("PDRB ADHK", "pdrb_adhk_miliar"),
        ("Pertumbuhan ekonomi", "pertumbuhan_ekonomi_persen"),
    ]:
        sub = sec[sec["indikator_baku"] == ind_name].set_index(
            ["kode_wilayah", "tahun", "sektor_kode"]
        )["nilai"]
        grid[col_name] = sub

    # Compute sector share against TOTAL PDRB per region-year
    totals = clean_annual[
        (clean_annual["sektor_kode"] == "TOTAL") & (clean_annual["periode_clean"] == "Tahunan")
    ]
    tot_adhb = (
        totals[totals["indikator_baku"] == "PDRB ADHB"]
        .set_index(["kode_wilayah", "tahun"])["nilai"]
    )
    tot_adhk = (
        totals[totals["indikator_baku"] == "PDRB ADHK"]
        .set_index(["kode_wilayah", "tahun"])["nilai"]
    )

    out = grid.reset_index()
    out["total_pdrb_adhb_miliar"] = out.set_index(["kode_wilayah", "tahun"]).index.map(tot_adhb)
    out["total_pdrb_adhk_miliar"] = out.set_index(["kode_wilayah", "tahun"]).index.map(tot_adhk)
    out["kontribusi_adhb_persen"] = (
        out["pdrb_adhb_miliar"] / out["total_pdrb_adhb_miliar"] * 100.0
    ).round(4)
    out["kontribusi_adhk_persen"] = (
        out["pdrb_adhk_miliar"] / out["total_pdrb_adhk_miliar"] * 100.0
    ).round(4)
    out = out.drop(columns=["total_pdrb_adhb_miliar", "total_pdrb_adhk_miliar"])

    # Primary source method used for this region-year-sector
    src_first = (
        sec.sort_values(["kode_wilayah", "tahun", "sektor_kode", "prioritas_sumber"])
        .drop_duplicates(subset=["kode_wilayah", "tahun", "sektor_kode"], keep="first")
        .set_index(["kode_wilayah", "tahun", "sektor_kode"])["metode"]
    )
    out["sumber_terpilih"] = out.set_index(["kode_wilayah", "tahun", "kode_sektor"]).index.map(
        src_first
    )

    out["status_data_sektor"] = np.where(
        out[["pdrb_adhb_miliar", "pdrb_adhk_miliar", "pertumbuhan_ekonomi_persen"]]
        .isna()
        .all(axis=1),
        "Kosong",
        np.where(
            out["pertumbuhan_ekonomi_persen"].isna(),
            "Pertumbuhan tidak tersedia di sumber mentah",
            "Lengkap",
        ),
    )

    # Outlier detection per (tingkat_wilayah, kode_sektor)
    out = _attach_outlier_flags(
        out,
        ["pdrb_adhb_miliar", "pdrb_adhk_miliar", "pertumbuhan_ekonomi_persen"],
        group_col=["tingkat_wilayah", "kode_sektor"],
    )
    id_cols = ["kode_wilayah", "nama_wilayah", "tingkat_wilayah", "tahun", "kode_sektor", "nama_sektor"]
    ordered_cols = id_cols + [c for c in out.columns if c not in id_cols]
    return out[ordered_cols].sort_values(["kode_wilayah", "tahun", "kode_sektor"]).reset_index(drop=True)


def run_cleaning(
    raw_path: Path = DEFAULT_RAW_PATH,
    out_dir: Path = DEFAULT_OUT_DIR,
) -> tuple[pd.DataFrame, pd.DataFrame, pd.DataFrame, CleaningReport]:
    """Execute end-to-end Data Cleaning pipeline and write the 3 wide CSV outputs."""
    report = CleaningReport()
    raw_df = pd.read_csv(raw_path, low_memory=False)
    report.raw_rows, report.raw_cols = raw_df.shape

    work = raw_df.copy()
    for col in work.select_dtypes(include=["object", "string"]).columns:
        work[col] = sanitize_text_series(work[col])

    work["kode_wilayah"] = pd.to_numeric(work["kode_wilayah"], errors="coerce")
    work["tahun"] = pd.to_numeric(work["tahun"], errors="coerce")
    work["nilai"] = pd.to_numeric(work["nilai"], errors="coerce")
    valid_mask = (
        work["kode_wilayah"].notna()
        & work["tahun"].notna()
        & work["indikator"].notna()
        & work["nilai"].notna()
    )
    report.invalid_numeric_dropped = int((~valid_mask).sum())
    work = work.loc[valid_mask].copy()
    work["kode_wilayah"] = work["kode_wilayah"].astype(int)
    work["tahun"] = work["tahun"].astype(int)

    work = validate_geography(work)
    work = normalize_units(work, report)
    work = standardize_entities_and_series(work)
    work = reclassify_structural_zeros(work, report)
    dedup = resolve_source_duplicates(work, report)

    # Isolate sub-annual quarterly rows from annual wide tables
    is_quarterly = dedup["periode_clean"].str.startswith("Triwulan ")
    report.quarterly_rows_isolated = int(is_quarterly.sum())
    clean_annual = dedup.loc[~is_quarterly].copy()

    sektor_df = build_sektor_table(clean_annual)
    prov_df = build_provinsi_table(clean_annual, sektor_df)
    kab_df = build_kabupaten_table(clean_annual, sektor_df)

    report.provinsi_rows = len(prov_df)
    report.kabupaten_rows = len(kab_df)
    report.sektor_rows = len(sektor_df)

    out_dir.mkdir(parents=True, exist_ok=True)
    prov_df.to_csv(out_dir / "provinsi_sumut.csv", index=False, encoding="utf-8-sig")
    kab_df.to_csv(out_dir / "kabupaten_kota.csv", index=False, encoding="utf-8-sig")
    sektor_df.to_csv(out_dir / "sektor_lapangan_usaha.csv", index=False, encoding="utf-8-sig")

    return prov_df, kab_df, sektor_df, report


def print_report(report: CleaningReport, out_dir: Path) -> None:
    """Print deterministic row reconciliation and anomaly summary."""
    print("=== LAPORAN CLEANING DATA BPS SUMUT (2016-2025) ===")
    print(f"Input mentah                         : {report.raw_rows:,} baris x {report.raw_cols} kolom")
    print(f"Drop tipe numerik/kunci invalid      : {report.invalid_numeric_dropped:,}")
    print(f"Koreksi satuan 'Tahun' -> 'Persen'   : {report.unit_tahun_fixed:,}")
    print(f"Konversi 'Juta' -> 'Miliar' (/1000)  : {report.juta_converted_to_miliar:,}")
    print(f"Label 'Juta' berskala Miliar dijaga  : {report.juta_mislabeled_miliar_kept:,}")
    print(f"Nol struktural Sektor E -> NaN       : {report.structural_zeros_nulled:,}")
    print(f"Konflik nilai antar sumber (>0.011)  : {report.conflicting_value_keys:,} kunci unik")
    print(f"Duplikat antar sumber diselesaikan   : {report.duplicates_resolved:,} -> sisa {report.post_dedup_rows:,} observasi unik")
    print(f"Observasi Triwulanan dipisahkan      : {report.quarterly_rows_isolated:,}")
    print(f"Output 1 ({out_dir / 'provinsi_sumut.csv'})       : {report.provinsi_rows:,} baris")
    print(f"Output 2 ({out_dir / 'kabupaten_kota.csv'})       : {report.kabupaten_rows:,} baris")
    print(f"Output 3 ({out_dir / 'sektor_lapangan_usaha.csv'}): {report.sektor_rows:,} baris")


def main() -> int:
    parser = argparse.ArgumentParser(description="Clean BPS Sumut raw long CSV into 3 wide CSVs.")
    parser.add_argument("--raw", type=Path, default=DEFAULT_RAW_PATH, help="Path ke CSV raw long")
    parser.add_argument("--out-dir", type=Path, default=DEFAULT_OUT_DIR, help="Direktori output cleaned")
    args = parser.parse_args()

    _, _, _, report = run_cleaning(args.raw, args.out_dir)
    print_report(report, args.out_dir)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
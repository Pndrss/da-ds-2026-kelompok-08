"""Data Processing, Feature Engineering, & Forecast-as-Columns Pipeline.

Integrates and transforms the 3 cleaned CSVs in `data/cleaned/`
(`provinsi_sumut.csv`, `kabupaten_kota.csv`, `sektor_lapangan_usaha.csv`)
following lecture modules (W4S01, W5S01, W6S01, K-Means_Clustering, Optimization)
into ONE single ready-to-use final CSV in `data/processed/`:
  - data/processed/dataset_ekonomi_sumut_final.csv (340 actual rows, predictions as columns)
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

DEFAULT_CLEAN_DIR = Path("data/cleaned")
DEFAULT_OUT_DIR = Path("data/processed")
DEFAULT_ML_DATA_PATH = Path("app/ml/data/dataset_ekonomi_sumut_final.csv")

SECTOR_SLUG_MAP: dict[str, tuple[str, str, str]] = {
    "A": ("a", "Primer", "Pertanian, Kehutanan, dan Perikanan"),
    "B": ("b", "Primer", "Pertambangan dan Penggalian"),
    "C": ("c", "Sekunder", "Industri Pengolahan"),
    "D": ("d", "Sekunder", "Pengadaan Listrik dan Gas"),
    "E": ("e", "Sekunder", "Pengadaan Air, Pengelolaan Sampah, Limbah, dan Daur Ulang"),
    "F": ("f", "Sekunder", "Konstruksi"),
    "G": ("g", "Tersier", "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor"),
    "H": ("h", "Tersier", "Transportasi dan Pergudangan"),
    "I": ("i", "Tersier", "Penyediaan Akomodasi dan Makan Minum"),
    "J": ("j", "Tersier", "Informasi dan Komunikasi"),
    "K": ("k", "Tersier", "Jasa Keuangan dan Asuransi"),
    "L": ("l", "Tersier", "Real Estat"),
    "M,N": ("mn", "Tersier", "Jasa Perusahaan"),
    "O": ("o", "Tersier", "Administrasi Pemerintahan, Pertahanan, dan Jaminan Sosial Wajib"),
    "P": ("p", "Tersier", "Jasa Pendidikan"),
    "Q": ("q", "Tersier", "Jasa Kesehatan dan Kegiatan Sosial"),
    "R,S,T,U": ("rstu", "Tersier", "Jasa Lainnya"),
}

KOTA_CODES = {1271, 1272, 1273, 1274, 1275, 1276, 1277, 1278}


def _ols_next(years: np.ndarray, values: np.ndarray) -> float:
    """Predict value at years[-1] + 1 using closed-form OLS on years <= years[-1]."""
    valid = ~np.isnan(values)
    x = years[valid].astype(float)
    y = values[valid].astype(float)
    if len(x) == 0:
        return np.nan
    if len(x) == 1:
        return float(y[0])
    x_mean = float(np.mean(x))
    y_mean = float(np.mean(y))
    denom = float(np.sum((x - x_mean) ** 2))
    slope = float(np.sum((x - x_mean) * (y - y_mean)) / denom) if denom > 0 else 0.0
    intercept = y_mean - slope * x_mean
    return float(slope * (years[-1] + 1.0) + intercept)


def _wma3_next(values: np.ndarray) -> float:
    """Weighted Moving Average (weights 1, 2, 3) on up to 3 latest non-null values."""
    valid = values[~np.isnan(values)].astype(float)
    if len(valid) == 0:
        return np.nan
    window = valid[-3:]
    weights = np.arange(1, len(window) + 1, dtype=float)
    return float(np.sum(window * weights) / np.sum(weights))


def _sma3_next(values: np.ndarray) -> float:
    """Simple Moving Average on up to 3 latest non-null values."""
    valid = values[~np.isnan(values)].astype(float)
    if len(valid) == 0:
        return np.nan
    return float(np.mean(valid[-3:]))


def _predict_next_from_history(
    years: np.ndarray, values: np.ndarray
) -> tuple[float, float, float]:
    """Return (ols_next, wma3_next, sma3_next) clamped to realistic economic bounds."""
    ols_val = float(np.clip(_ols_next(years, values), -25.0, 25.0))
    wma_val = float(np.clip(_wma3_next(values), -25.0, 25.0))
    sma_val = float(np.clip(_sma3_next(values), -25.0, 25.0))
    return round(ols_val, 2), round(wma_val, 2), round(sma_val, 2)


def process_sektor_data(
    sektor_clean: pd.DataFrame,
    macro_totals: pd.DataFrame,
) -> pd.DataFrame:
    """Impute sparse Sektor E/growth gaps, add LQ, log1p, and 2026 forecast columns."""
    sec = sektor_clean.sort_values(["kode_wilayah", "kode_sektor", "tahun"]).copy()
    sec["kode_sektor_slug"] = sec["kode_sektor"].map(lambda k: SECTOR_SLUG_MAP[k][0])
    sec["kelompok_sektor"] = sec["kode_sektor"].map(lambda k: SECTOR_SLUG_MAP[k][1])
    sec["status_imputasi_sektor"] = "Asli"

    # Merge total PDRB ADHB/ADHK per (kode_wilayah, tahun) for ratio imputation & share update
    tot_map_adhb = macro_totals.set_index(["kode_wilayah", "tahun"])["pdrb_adhb"]
    tot_map_adhk = macro_totals.set_index(["kode_wilayah", "tahun"])["pdrb_adhk"]
    sec["_tot_adhb"] = sec.set_index(["kode_wilayah", "tahun"]).index.map(tot_map_adhb)
    sec["_tot_adhk"] = sec.set_index(["kode_wilayah", "tahun"]).index.map(tot_map_adhk)

    # 1) Back-scale missing Sektor E PDRB (15 rows in 2016-2020) using earliest valid share
    for col, tot_col in [("pdrb_adhb_miliar", "_tot_adhb"), ("pdrb_adhk_miliar", "_tot_adhk")]:
        missing_mask = sec[col].isna()
        if missing_mask.any():
            valid_shares = (
                sec.dropna(subset=[col])
                .sort_values("tahun")
                .assign(_share=lambda d: d[col] / d[tot_col])
                .drop_duplicates(subset=["kode_wilayah", "kode_sektor"], keep="first")
                .set_index(["kode_wilayah", "kode_sektor"])["_share"]
            )
            anchor_share = sec.set_index(["kode_wilayah", "kode_sektor"]).index.map(valid_shares)
            sec.loc[missing_mask, col] = (sec.loc[missing_mask, tot_col] * anchor_share[missing_mask]).round(4)
            sec.loc[missing_mask, "status_imputasi_sektor"] = "Imputasi Rasio PDRB"

    # 2) Compute real growth from ADHK_(t)/ADHK_(t-1)-1 where BPS growth was unreported (23 rows)
    sec["_adhk_prev"] = sec.groupby(["kode_wilayah", "kode_sektor"])["pdrb_adhk_miliar"].shift(1)
    sec["_growth_calc"] = ((sec["pdrb_adhk_miliar"] / sec["_adhk_prev"]) - 1.0) * 100.0
    miss_g = sec["pertumbuhan_ekonomi_persen"].isna() & sec["_growth_calc"].notna()
    sec.loc[miss_g, "pertumbuhan_ekonomi_persen"] = sec.loc[miss_g, "_growth_calc"].round(2)
    sec.loc[miss_g & (sec["status_imputasi_sektor"] == "Asli"), "status_imputasi_sektor"] = (
        "Derivasi Pertumbuhan ADHK"
    )

    # Fallback for 2016 missing sector growth (Provinsi Real Estat 2016: 5.88% mean Sem1+Sem2)
    still_miss = sec["pertumbuhan_ekonomi_persen"].isna()
    if still_miss.any():
        sec.loc[still_miss, "pertumbuhan_ekonomi_persen"] = (
            sec.groupby(["tingkat_wilayah", "kode_sektor"])["pertumbuhan_ekonomi_persen"]
            .transform(lambda s: s.bfill().ffill().fillna(0.0))[still_miss]
            .round(2)
        )
        sec.loc[still_miss, "status_imputasi_sektor"] = "Imputasi Semester/Tren Sektor"

    # Recompute exact sector shares
    sec["kontribusi_adhb_persen"] = (sec["pdrb_adhb_miliar"] / sec["_tot_adhb"] * 100.0).round(4)
    sec["kontribusi_adhk_persen"] = (sec["pdrb_adhk_miliar"] / sec["_tot_adhk"] * 100.0).round(4)

    # Location Quotient (LQ): share_sektor_wilayah / share_sektor_provinsi
    prov_share = (
        sec[sec["kode_wilayah"] == 1200]
        .set_index(["tahun", "kode_sektor"])["kontribusi_adhk_persen"]
    )
    sec["_prov_share"] = sec.set_index(["tahun", "kode_sektor"]).index.map(prov_share)
    sec["lq_adhk"] = (sec["kontribusi_adhk_persen"] / sec["_prov_share"]).round(4)

    # Log1p skewness transforms (W5S01)
    sec["log1p_pdrb_adhb"] = np.log1p(sec["pdrb_adhb_miliar"].clip(lower=0)).round(4)
    sec["log1p_pdrb_adhk"] = np.log1p(sec["pdrb_adhk_miliar"].clip(lower=0)).round(4)

    # 2026 forecast columns per (kode_wilayah, kode_sektor)
    fc_rows = []
    for (kw, ks), grp in sec.groupby(["kode_wilayah", "kode_sektor"], sort=False):
        grp = grp.sort_values("tahun")
        ols_26, wma_26, sma_26 = _predict_next_from_history(
            grp["tahun"].to_numpy(), grp["pertumbuhan_ekonomi_persen"].to_numpy()
        )
        adhk_25 = float(grp.iloc[-1]["pdrb_adhk_miliar"])
        pred_adhk_26 = round(adhk_25 * (1.0 + wma_26 / 100.0), 2)
        fc_rows.append(
            {
                "kode_wilayah": kw,
                "kode_sektor": ks,
                "prediksi_ols_2026": ols_26,
                "prediksi_wma3_2026": wma_26,
                "prediksi_pertumbuhan_2026": wma_26,
                "prediksi_pdrb_adhk_2026": pred_adhk_26,
            }
        )
    fc_df = pd.DataFrame(fc_rows)
    sec = sec.merge(fc_df, on=["kode_wilayah", "kode_sektor"], how="left")
    sec = sec.drop(columns=["_tot_adhb", "_tot_adhk", "_adhk_prev", "_growth_calc", "_prov_share"])
    return sec.sort_values(["kode_wilayah", "tahun", "kode_sektor"]).reset_index(drop=True)


def _build_base_panel(prov_clean: pd.DataFrame, kab_clean: pd.DataFrame) -> pd.DataFrame:
    """Combine cleaned Provinsi & Kabupaten/Kota tables into a canonical 340-row panel."""
    common_map = {
        "kode_wilayah": "kode_wilayah",
        "nama_wilayah": "nama_wilayah",
        "tingkat_wilayah": "tingkat_wilayah",
        "tahun": "tahun",
        "pdrb_adhb_miliar": "pdrb_adhb",
        "pdrb_adhk_miliar": "pdrb_adhk",
        "pertumbuhan_ekonomi_persen": "pertumbuhan",
        "pdrb_perkapita_adhb_ribu": "pdrb_perkapita_adhb",
        "pdrb_perkapita_adhk_ribu": "pdrb_perkapita_adhk",
        "ipm": "ipm_lf",
        "seri_ipm_aktif": "seri_ipm_aktif",
        "kemiskinan_maret_persen": "kemiskinan",
        "tpt_agustus_persen": "tpt",
        "tpak_agustus_persen": "tpak",
        "flag_outlier_iqr": "flag_outlier_iqr",
        "flag_outlier_mad": "flag_outlier_mad",
    }

    p = prov_clean[list(common_map.keys())].rename(columns=common_map)
    k = kab_clean[list(common_map.keys())].rename(columns=common_map)
    panel = pd.concat([p, k], ignore_index=True).sort_values(["kode_wilayah", "tahun"]).reset_index(drop=True)

    panel["jenis_wilayah"] = np.where(
        panel["kode_wilayah"] == 1200,
        "Provinsi",
        np.where(panel["kode_wilayah"].isin(KOTA_CODES), "Kota", "Kabupaten"),
    )
    panel["jenis_data"] = "Aktual"
    panel["status_imputasi"] = "Asli"

    # 1) Back-project missing 2016 Kab/Kota TPT & TPAK using Provinsi 2016/2017 ratio
    prov_sub = panel[panel["kode_wilayah"] == 1200].set_index("tahun")
    for col in ("tpt", "tpak"):
        ratio_16_17 = float(prov_sub.loc[2016, col] / prov_sub.loc[2017, col])
        kab_2017 = panel[(panel["kode_wilayah"] != 1200) & (panel["tahun"] == 2017)].set_index("kode_wilayah")[col]
        mask_2016 = (panel["kode_wilayah"] != 1200) & (panel["tahun"] == 2016) & panel[col].isna()
        panel.loc[mask_2016, col] = (
            panel.loc[mask_2016, "kode_wilayah"].map(kab_2017) * ratio_16_17
        ).round(2)
        panel.loc[mask_2016, "status_imputasi"] = "Imputasi Rasio Sakernas 2016"

    # 2) Impute missing Provinsi 1200 PDRB per kapita (2016-2019 & 2025) from PDRB & Kab mean ratio
    kab_mean_pk_adhb = panel[panel["kode_wilayah"] != 1200].groupby("tahun")["pdrb_perkapita_adhb"].mean()
    kab_mean_pk_adhk = panel[panel["kode_wilayah"] != 1200].groupby("tahun")["pdrb_perkapita_adhk"].mean()

    for col, kab_means in [("pdrb_perkapita_adhb", kab_mean_pk_adhb), ("pdrb_perkapita_adhk", kab_mean_pk_adhk)]:
        mask_miss = (panel["kode_wilayah"] == 1200) & panel[col].isna()
        if mask_miss.any():
            valid_prov = panel[(panel["kode_wilayah"] == 1200) & panel[col].notna()].copy()
            valid_prov["_ratio"] = valid_prov[col] / valid_prov["tahun"].map(kab_means)
            avg_ratio = float(valid_prov["_ratio"].mean())
            panel.loc[mask_miss, col] = (panel.loc[mask_miss, "tahun"].map(kab_means) * avg_ratio).round(2)
            panel.loc[mask_miss, "status_imputasi"] = np.where(
                panel.loc[mask_miss, "status_imputasi"] == "Asli",
                "Imputasi Rasio Per Kapita Provinsi",
                panel.loc[mask_miss, "status_imputasi"] + " | Imputasi Per Kapita Provinsi",
            )

    return panel


def _enrich_sector_pivots(panel: pd.DataFrame, sec_df: pd.DataFrame) -> pd.DataFrame:
    """Pivot 17 processed sectors + Primer/Sekunder/Tersier aggregates onto (wilayah, tahun)."""
    out = panel.set_index(["kode_wilayah", "tahun"]).copy()

    # Macro-sector aggregates (Primer / Sekunder / Tersier)
    grp_sec = (
        sec_df.groupby(["kode_wilayah", "tahun", "kelompok_sektor"])[["pdrb_adhk_miliar", "pdrb_adhb_miliar"]]
        .sum()
        .unstack("kelompok_sektor")
    )
    for grp_name, slug in [("Primer", "primer"), ("Sekunder", "sekunder"), ("Tersier", "tersier")]:
        out[f"pdrb_adhk_{slug}"] = grp_sec["pdrb_adhk_miliar"][grp_name].round(2)
        out[f"pdrb_adhb_{slug}"] = grp_sec["pdrb_adhb_miliar"][grp_name].round(2)
        out[f"share_{slug}_persen"] = (out[f"pdrb_adhk_{slug}"] / out["pdrb_adhk"] * 100.0).round(2)

    out_reset = out.reset_index().sort_values(["kode_wilayah", "tahun"])
    for slug in ("primer", "sekunder", "tersier"):
        prev = out_reset.groupby("kode_wilayah")[f"pdrb_adhk_{slug}"].shift(1)
        grw = ((out_reset[f"pdrb_adhk_{slug}"] / prev) - 1.0) * 100.0
        # Backfill 2016 macro-group growth from 2017 observation to keep 0 NaNs
        out_reset[f"pertumbuhan_{slug}"] = (
            grw.groupby(out_reset["kode_wilayah"]).bfill().round(2)
        )

    out = out_reset.set_index(["kode_wilayah", "tahun"])

    # Pivot 17 individual sectors cleanly
    for kode_sektor, (slug, _, _) in SECTOR_SLUG_MAP.items():
        sub = sec_df[sec_df["kode_sektor"] == kode_sektor].set_index(["kode_wilayah", "tahun"])
        out[f"pdrb_adhk_sektor_{slug}"] = sub["pdrb_adhk_miliar"].round(2)
        out[f"pdrb_adhb_sektor_{slug}"] = sub["pdrb_adhb_miliar"].round(2)
        out[f"pertumbuhan_sektor_{slug}"] = sub["pertumbuhan_ekonomi_persen"].round(2)

    # Dominant sector per region-year
    dom_idx = sec_df.groupby(["kode_wilayah", "tahun"])["pdrb_adhk_miliar"].idxmax()
    dom = sec_df.loc[dom_idx].set_index(["kode_wilayah", "tahun"])
    out["sektor_dominan_kode"] = dom["kode_sektor"]
    out["sektor_dominan_nama"] = dom["nama_sektor"]
    out["sektor_dominan_share_persen"] = dom["kontribusi_adhk_persen"].round(2)

    return out.reset_index().sort_values(["kode_wilayah", "tahun"]).reset_index(drop=True)


def _engineer_transformations(df: pd.DataFrame) -> pd.DataFrame:
    """Construct W4S01 & W5S01 derived features, log1p transforms, Z-score, Min-Max, and bins."""
    out = df.sort_values(["kode_wilayah", "tahun"]).copy()

    # Cross-check growth vs real ADHK ratio
    adhk_prev = out.groupby("kode_wilayah")["pdrb_adhk"].shift(1)
    out["pertumbuhan_bps"] = out["pertumbuhan"].round(2)
    calc_growth = ((out["pdrb_adhk"] / adhk_prev) - 1.0) * 100.0
    out["pertumbuhan_hitung"] = calc_growth.fillna(out["pertumbuhan_bps"]).round(2)
    out["selisih_pertumbuhan"] = (out["pertumbuhan_bps"] - out["pertumbuhan_hitung"]).round(3)

    # Lag-1 and YoY deltas
    out["pertumbuhan_sebelumnya"] = out.groupby("kode_wilayah")["pertumbuhan"].shift(1).fillna(out["pertumbuhan"])
    out["perubahan_pp"] = (out["pertumbuhan"] - out["pertumbuhan_sebelumnya"]).round(2)
    km_prev = out.groupby("kode_wilayah")["kemiskinan"].shift(1).fillna(out["kemiskinan"])
    out["delta_kemiskinan"] = (out["kemiskinan"] - km_prev).round(2)

    # Benchmarks against Provinsi Sumatera Utara per year
    prov_bench = out[out["kode_wilayah"] == 1200].set_index("tahun")
    out["rel_lpe_vs_prov"] = (out["pertumbuhan"] - out["tahun"].map(prov_bench["pertumbuhan"])).round(2)
    out["rel_kemiskinan_vs_prov"] = (out["kemiskinan"] - out["tahun"].map(prov_bench["kemiskinan"])).round(2)
    out["rel_ipm_vs_prov"] = (out["ipm_lf"] - out["tahun"].map(prov_bench["ipm_lf"])).round(2)
    out["rasio_ipm_kemiskinan"] = (out["ipm_lf"] / (out["kemiskinan"] + 0.1)).round(2)

    # W5S01 Skewness Numerical Transforms (log1p)
    out["log1p_pdrb_adhk"] = np.log1p(out["pdrb_adhk"].clip(lower=0)).round(4)
    out["log1p_pdrb_adhb"] = np.log1p(out["pdrb_adhb"].clip(lower=0)).round(4)
    out["log1p_pdrb_perkapita_adhk"] = np.log1p(out["pdrb_perkapita_adhk"].clip(lower=0)).round(4)

    # W4S01 Z-Score Standardization & Min-Max Normalization per year across Kab/Kota
    # (computed using Kab/Kota mean & std so Provinsi outlier doesn't skew district scores)
    kab_mask = out["tingkat_wilayah"] == "Kabupaten/Kota"
    for src, z_name in [
        ("pertumbuhan", "z_pertumbuhan"),
        ("log1p_pdrb_adhk", "z_pdrb_adhk_log"),
        ("ipm_lf", "z_ipm"),
        ("kemiskinan", "z_kemiskinan"),
        ("tpt", "z_tpt"),
    ]:
        kab_stats = out.loc[kab_mask].groupby("tahun")[src].agg(["mean", "std"])
        m = out["tahun"].map(kab_stats["mean"])
        s = out["tahun"].map(kab_stats["std"]).replace(0, 1.0)
        out[z_name] = ((out[src] - m) / s).round(4)

    for src, mm_name in [
        ("pertumbuhan", "minmax_pertumbuhan"),
        ("ipm_lf", "minmax_ipm"),
        ("kemiskinan", "minmax_kemiskinan"),
    ]:
        kab_mm = out.loc[kab_mask].groupby("tahun")[src].agg(["min", "max"])
        mn = out["tahun"].map(kab_mm["min"])
        mx = out["tahun"].map(kab_mm["max"])
        span = (mx - mn).replace(0, 1.0)
        out[mm_name] = ((out[src] - mn) / span).clip(0.0, 1.0).round(4)

    # W5S01 Discretization (Domain IPM BPS & Quartile PDRB ADHK)
    out["kategori_ipm_bps"] = pd.cut(
        out["ipm_lf"],
        bins=[-np.inf, 60.0, 70.0, 80.0, np.inf],
        labels=["Rendah", "Sedang", "Tinggi", "Sangat Tinggi"],
        right=False,
    ).astype(str)
    out["kuartil_pdrb_adhk"] = (
        out.groupby("tahun")["pdrb_adhk"]
        .transform(lambda s: pd.qcut(s.rank(method="first"), 4, labels=["Q1 (Kecil)", "Q2", "Q3", "Q4 (Besar)"]))
        .astype(str)
    )
    return out


def _add_prediction_and_ml_columns(df: pd.DataFrame) -> tuple[pd.DataFrame, dict[str, float]]:
    """Compute walk-forward t+1 predictions and 2026 forecast, K-Means, and Risk ML columns."""
    out = df.sort_values(["kode_wilayah", "tahun"]).copy()

    # 1) Walk-forward causal 1-step predictions (years <= t -> target t+1)
    wf_ols, wf_wma, wf_sma = [], [], []
    for _, grp in out.groupby("kode_wilayah", sort=False):
        grp = grp.sort_values("tahun")
        yrs = grp["tahun"].to_numpy()
        vals = grp["pertumbuhan"].to_numpy()
        for idx in range(len(grp)):
            ols_v, wma_v, sma_v = _predict_next_from_history(yrs[: idx + 1], vals[: idx + 1])
            wf_ols.append(ols_v)
            wf_wma.append(wma_v)
            wf_sma.append(sma_v)

    out["tahun_target_prediksi"] = out["tahun"] + 1
    out["prediksi_ols_tahun_depan"] = wf_ols
    out["prediksi_wma3_tahun_depan"] = wf_wma
    out["prediksi_rata3_tahun_depan"] = wf_sma

    # Evaluate walk-forward MAE across Kab/Kota 2019-2025 (where >= 3 yrs history & realized next yr exist)
    next_actual = out.groupby("kode_wilayah")["pertumbuhan"].shift(-1)
    bt_mask = (
        (out["tingkat_wilayah"] == "Kabupaten/Kota")
        & (out["tahun"] >= 2018)
        & (out["tahun"] <= 2024)
        & next_actual.notna()
    )
    mae_scores = {
        "wma3": float(np.mean(np.abs(next_actual[bt_mask] - out.loc[bt_mask, "prediksi_wma3_tahun_depan"]))),
        "rata_rata_3": float(np.mean(np.abs(next_actual[bt_mask] - out.loc[bt_mask, "prediksi_rata3_tahun_depan"]))),
        "ols": float(np.mean(np.abs(next_actual[bt_mask] - out.loc[bt_mask, "prediksi_ols_tahun_depan"]))),
    }
    best_method = min(mae_scores, key=mae_scores.get)
    best_col_map = {
        "wma3": "prediksi_wma3_tahun_depan",
        "rata_rata_3": "prediksi_rata3_tahun_depan",
        "ols": "prediksi_ols_tahun_depan",
    }
    out["prediksi_pertumbuhan_tahun_depan"] = out[best_col_map[best_method]].round(2)
    out["selisih_prediksi_tahun_depan_pp"] = (
        out["prediksi_pertumbuhan_tahun_depan"] - out["pertumbuhan"]
    ).round(2)

    # 2) Explicit 2026 forecast columns attached per region (no empty 2026 rows!)
    latest_2025 = out[out["tahun"] == int(out["tahun"].max())].copy()
    acuan_25_map = latest_2025.set_index("kode_wilayah")["pertumbuhan"].round(2)
    ols_26_map = latest_2025.set_index("kode_wilayah")["prediksi_ols_tahun_depan"].round(2)
    wma_26_map = latest_2025.set_index("kode_wilayah")["prediksi_wma3_tahun_depan"].round(2)
    sma_26_map = latest_2025.set_index("kode_wilayah")["prediksi_rata3_tahun_depan"].round(2)
    best_26_map = latest_2025.set_index("kode_wilayah")["prediksi_pertumbuhan_tahun_depan"].round(2)
    adhk_25_map = latest_2025.set_index("kode_wilayah")["pdrb_adhk"]

    out["pertumbuhan_acuan_2025"] = out["kode_wilayah"].map(acuan_25_map)
    out["prediksi_ols_2026"] = out["kode_wilayah"].map(ols_26_map)
    out["prediksi_wma3_2026"] = out["kode_wilayah"].map(wma_26_map)
    out["prediksi_rata3_2026"] = out["kode_wilayah"].map(sma_26_map)
    out["prediksi_pertumbuhan"] = out["kode_wilayah"].map(best_26_map)
    out["prediksi_pdrb_adhk_2026"] = (
        out["kode_wilayah"].map(adhk_25_map) * (1.0 + out["prediksi_pertumbuhan"] / 100.0)
    ).round(2)
    out["selisih_prediksi_2026_pp"] = (
        out["prediksi_pertumbuhan"] - out["pertumbuhan_acuan_2025"]
    ).round(2)
    out["arah_pertumbuhan"] = np.where(
        out["selisih_prediksi_2026_pp"] > 0.10,
        "Meningkat",
        np.where(out["selisih_prediksi_2026_pp"] < -0.10, "Menurun", "Relatif stabil"),
    )
    out["model_prediksi"] = f"{best_method} (Walk-Forward MAE {mae_scores[best_method]:.3f} pp)"

    # 3) Rule-based composite risk score (0-100) for 2026 horizon
    pred_lpe = out["prediksi_pertumbuhan"]
    delta_fc = out["selisih_prediksi_2026_pp"]
    km_latest = out["kode_wilayah"].map(latest_2025.set_index("kode_wilayah")["kemiskinan"])
    tpt_latest = out["kode_wilayah"].map(latest_2025.set_index("kode_wilayah")["tpt"])
    skor = (
        np.clip((5.2 - pred_lpe) * 14.0, 0.0, 45.0)
        + np.clip(-delta_fc * 10.0, 0.0, 20.0)
        + np.clip(km_latest * 1.3, 0.0, 20.0)
        + np.clip(tpt_latest * 1.5, 0.0, 15.0)
    ).clip(0.0, 100.0).round(1)
    out["skor_risiko"] = skor
    out["kategori_risiko"] = np.where(
        skor >= 60.0, "Tinggi", np.where(skor >= 35.0, "Sedang", "Rendah")
    )

    # 4) Unsupervised K-Means Clustering (K=3 on standardized 2025 Kab/Kota profile)
    kab_25 = latest_2025[latest_2025["tingkat_wilayah"] == "Kabupaten/Kota"].copy()
    cluster_feats = ["pertumbuhan", "pdrb_adhk", "ipm_lf", "kemiskinan", "tpt"]
    scaler = StandardScaler()
    X_cl = scaler.fit_transform(kab_25[cluster_feats].to_numpy())
    km_model = KMeans(n_clusters=3, random_state=42, n_init=10)
    raw_labels = km_model.fit_predict(X_cl)
    kab_25["_raw_cluster"] = raw_labels
    rank_df = (
        kab_25.groupby("_raw_cluster")[["pdrb_adhk", "ipm_lf", "kemiskinan"]]
        .mean()
        .assign(score=lambda d: d["ipm_lf"] + np.log1p(d["pdrb_adhk"]) * 3.0 - d["kemiskinan"])
        .sort_values("score", ascending=False)
    )
    ordered_cids = list(rank_df.index)
    label_names = {
        ordered_cids[0]: (0, "Klaster 1: Aglomerasi Industri & Output Tinggi"),
        ordered_cids[1]: (1, "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"),
        ordered_cids[2]: (2, "Klaster 3: Rentan Struktural & Perlu Akselerasi"),
    }
    cid_map = {
        int(row["kode_wilayah"]): label_names[int(row["_raw_cluster"])][0]
        for _, row in kab_25.iterrows()
    }
    cname_map = {
        int(row["kode_wilayah"]): label_names[int(row["_raw_cluster"])][1]
        for _, row in kab_25.iterrows()
    }
    out["klaster_ekonomi"] = out["kode_wilayah"].map(cid_map).fillna(-1).astype(int)
    out["kategori_klaster"] = out["kode_wilayah"].map(cname_map).fillna("Benchmark Provinsi")

    # 5) Supervised ML Risk Classification column (`prediksi_risiko_ml`, `probabilitas_risiko_ml`)
    root_dir = Path(__file__).resolve().parent.parent
    models_dir = root_dir / "models"
    if str(models_dir) not in sys.path:
        sys.path.insert(0, str(models_dir))
    from supervised_classification import EconomicRiskClassifier

    clf = EconomicRiskClassifier(random_state=42)
    clf.train_and_compare(out)
    ml_risk_map: dict[int, str] = {}
    ml_prob_map: dict[int, float] = {}
    for _, row in latest_2025.iterrows():
        pred_ml = clf.predict_single(
            pertumbuhan_lag1=float(row["pertumbuhan"]),
            kemiskinan=float(row["kemiskinan"]),
            ipm_lf=float(row["ipm_lf"]),
            tpt=float(row["tpt"]),
            tpak=float(row["tpak"]),
            pdrb_adhk=float(row["pdrb_adhk"]),
            delta_kemiskinan=float(row["delta_kemiskinan"]),
            pdrb_perkapita_adhk=float(row["pdrb_perkapita_adhk"]),
            share_primer_persen=float(row["share_primer_persen"]),
            share_tersier_persen=float(row["share_tersier_persen"]),
            pertumbuhan_primer_lag1=float(row["pertumbuhan_primer"]),
            pertumbuhan_tersier_lag1=float(row["pertumbuhan_tersier"]),
        )
        kw = int(row["kode_wilayah"])
        ml_risk_map[kw] = pred_ml["predicted_status"]
        ml_prob_map[kw] = round(
            float(pred_ml["class_probabilities"].get("Berisiko Melambat", 0.0)), 4
        )

    out["prediksi_risiko_ml"] = out["kode_wilayah"].map(ml_risk_map)
    out["probabilitas_risiko_ml"] = out["kode_wilayah"].map(ml_prob_map)

    return out, mae_scores


def run_processing(
    clean_dir: Path = DEFAULT_CLEAN_DIR,
    out_dir: Path = DEFAULT_OUT_DIR,
    ml_data_path: Path | None = DEFAULT_ML_DATA_PATH,
) -> tuple[pd.DataFrame, dict[str, float]]:
    """Run full Data Processing pipeline and write ONLY 1 final CSV to data/processed/."""
    prov_clean = pd.read_csv(clean_dir / "provinsi_sumut.csv")
    kab_clean = pd.read_csv(clean_dir / "kabupaten_kota.csv")
    sec_clean = pd.read_csv(clean_dir / "sektor_lapangan_usaha.csv")

    base_panel = _build_base_panel(prov_clean, kab_clean)
    sec_proc = process_sektor_data(sec_clean, base_panel[["kode_wilayah", "tahun", "pdrb_adhb", "pdrb_adhk"]])
    panel_with_sec = _enrich_sector_pivots(base_panel, sec_proc)
    panel_transformed = _engineer_transformations(panel_with_sec)
    final_df, mae_scores = _add_prediction_and_ml_columns(panel_transformed)

    out_dir.mkdir(parents=True, exist_ok=True)
    # Remove any leftover secondary processed CSVs so data/processed/ strictly holds 1 final CSV
    for stale in ("provinsi_sumut_processed.csv", "sektor_lapangan_usaha_processed.csv"):
        stale_path = out_dir / stale
        if stale_path.exists():
            stale_path.unlink()

    final_path = out_dir / "dataset_ekonomi_sumut_final.csv"
    final_df.to_csv(final_path, index=False, encoding="utf-8-sig")

    if ml_data_path is not None:
        ml_data_path.parent.mkdir(parents=True, exist_ok=True)
        final_df.to_csv(ml_data_path, index=False, encoding="utf-8-sig")

    return final_df, mae_scores


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Process 3 cleaned BPS Sumut tables into 1 final CSV in data/processed with predictions as columns."
    )
    parser.add_argument("--clean-dir", type=Path, default=DEFAULT_CLEAN_DIR)
    parser.add_argument("--out-dir", type=Path, default=DEFAULT_OUT_DIR)
    parser.add_argument("--no-ml-sync", action="store_true")
    args = parser.parse_args()

    ml_path = None if args.no_ml_sync else DEFAULT_ML_DATA_PATH
    final_df, mae_scores = run_processing(args.clean_dir, args.out_dir, ml_path)

    print("=== LAPORAN DATA PROCESSING BPS SUMUT (2016-2025) ===")
    print(f"Walk-forward MAE (Kab/Kota 2019-2025): { {k: round(v, 4) for k, v in mae_scores.items()} }")
    print(f"Output Final ({args.out_dir / 'dataset_ekonomi_sumut_final.csv'}): {final_df.shape[0]:,} baris x {final_df.shape[1]} kolom | null={int(final_df.isna().sum().sum())}")
    print(f"Baris Prediksi terpisah (tahun=2026) : {(final_df['tahun'] == 2026).sum()} (Semua prediksi ditempatkan sebagai KOLOM!)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
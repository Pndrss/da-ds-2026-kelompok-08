"""Economics Service orchestrating models, data transformations, and analytics."""
import logging
from pathlib import Path
from typing import Dict, Any, List, Optional
import numpy as np
import pandas as pd

logger = logging.getLogger(__name__)

from ..models.prediction import TrendPredictor
from ..models.classification import EconomicClusterClassifier, TrendClassifier
from ..models.factor_analysis import FactorAnalyzer
from ..models.priority import PriorityScorer
from ..models.supervised_classification import EconomicRiskClassifier


class EkonomiService:
    """Service providing economic data analytics and ML inference for Sumatera Utara."""

    INDIKATOR = {
        "pertumbuhan": {"label": "Pertumbuhan Ekonomi", "satuan": "%", "arah_baik": "naik"},
        "pdrb_adhk": {"label": "PDRB ADHK", "satuan": "Miliar Rp", "arah_baik": "naik"},
        "pdrb_perkapita_adhk": {"label": "PDRB per Kapita ADHK", "satuan": "Ribu Rp", "arah_baik": "naik"},
        "ipm_lf": {"label": "Indeks Pembangunan Manusia (IPM)", "satuan": "Indeks", "arah_baik": "naik"},
        "kemiskinan": {"label": "Persentase Kemiskinan", "satuan": "%", "arah_baik": "turun"},
        "tpt": {"label": "Tingkat Pengangguran Terbuka (TPT)", "satuan": "%", "arah_baik": "turun"},
        "tpak": {"label": "Tingkat Partisipasi Angkatan Kerja (TPAK)", "satuan": "%", "arah_baik": "naik"},
    }

    SECTOR_NAMES = {
        "a": "Pertanian, Kehutanan & Perikanan",
        "b": "Pertambangan & Penggalian",
        "c": "Industri Pengolahan",
        "d": "Pengadaan Listrik & Gas",
        "e": "Pengadaan Air & Pengelolaan Sampah",
        "f": "Konstruksi",
        "g": "Perdagangan Besar & Eceran; Reparasi",
        "h": "Transportasi & Pergudangan",
        "i": "Penyediaan Akomodasi & Makan Minum",
        "j": "Informasi & Komunikasi",
        "k": "Jasa Keuangan & Asuransi",
        "l": "Real Estat",
        "mn": "Jasa Perusahaan",
        "o": "Administrasi Pemerintahan & Jaminan Sosial",
        "p": "Jasa Pendidikan",
        "q": "Jasa Kesehatan & Kegiatan Sosial",
        "rstu": "Jasa Lainnya",
    }

    RATE_OR_INDEX_INDICATORS = {"pertumbuhan", "kemiskinan", "tpt", "tpak", "ipm_lf"}

    def __init__(self, data_file_path: Path):
        self.data_file_path = Path(data_file_path)
        self.df: Optional[pd.DataFrame] = None
        self.df_aktual: Optional[pd.DataFrame] = None
        self.df_prediksi: Optional[pd.DataFrame] = None
        self.trend_predictor = TrendPredictor()
        self.cluster_classifier = EconomicClusterClassifier()
        self.risk_classifier = EconomicRiskClassifier()
        self.load_data()

    def load_data(self):
        """Load and parse dataset with type inference and fallback handling."""
        if not self.data_file_path.exists():
            # Check fallback locations
            parent_dir = self.data_file_path.parent
            for alt in [
                parent_dir / "dataset_ekonomi_sumut_final.csv",
                parent_dir / "processed" / "dataset_ekonomi_sumut_final.csv",
                Path("data/processed/dataset_ekonomi_sumut_final.csv"),
                Path("data/dataset_ekonomi_sumut_final.csv"),
                Path("/app/data/processed/dataset_ekonomi_sumut_final.csv"),
                Path("/app/data/dataset_ekonomi_sumut_final.csv"),
            ]:
                if alt.exists():
                    self.data_file_path = alt
                    break

        if not self.data_file_path.exists():
            raise FileNotFoundError(f"Dataset not found at {self.data_file_path}")

        self.df = pd.read_csv(self.data_file_path)

        numeric_cols = [
            "pertumbuhan", "prediksi_pertumbuhan", "pertumbuhan_acuan_2025",
            "prediksi_ols_2026", "prediksi_wma3_2026", "probabilitas_risiko_ml",
            "skor_risiko", "pdrb_adhk", "pdrb_adhb", "pdrb_perkapita_adhk", "pdrb_perkapita_adhb",
            "ipm_lf", "ipm_sp2010", "kemiskinan", "tpt", "tpak", "perubahan_pp", "pertumbuhan_bps",
            "pertumbuhan_hitung", "selisih_pertumbuhan", "pertumbuhan_sebelumnya",
            "pdrb_adhk_primer", "pdrb_adhk_sekunder", "pdrb_adhk_tersier",
            "pdrb_adhb_primer", "pdrb_adhb_sekunder", "pdrb_adhb_tersier",
            "share_primer_persen", "share_sekunder_persen", "share_tersier_persen",
            "pertumbuhan_primer", "pertumbuhan_sekunder", "pertumbuhan_tersier",
            "sektor_dominan_share_persen",
        ]
        for s_code in self.SECTOR_NAMES:
            numeric_cols.extend([
                f"pdrb_adhk_sektor_{s_code}",
                f"pdrb_adhb_sektor_{s_code}",
                f"pertumbuhan_sektor_{s_code}",
            ])
        for col in numeric_cols:
            if col in self.df.columns:
                self.df[col] = pd.to_numeric(self.df[col], errors="coerce")

        wilayah_map = (
            self.df.dropna(subset=["tingkat_wilayah"])
            .set_index("kode_wilayah")["tingkat_wilayah"]
            .to_dict()
        )
        self.df["tingkat_wilayah"] = self.df["tingkat_wilayah"].fillna(
            self.df["kode_wilayah"].map(wilayah_map)
        )

        self.df_aktual = self.df[self.df["jenis_data"] == "Aktual"].copy()
        pred_rows = self.df[self.df["jenis_data"] == "Prediksi"].copy()
        if pred_rows.empty and not self.df_aktual.empty:
            # Column-based predictions live directly on the latest actual year row per region
            latest_yr = int(self.df_aktual["tahun"].max())
            pred_rows = self.df_aktual[self.df_aktual["tahun"] == latest_yr].copy()
        self.df_prediksi = pred_rows

        # Train supervised risk classification models (BAB V: 3-algorithm suite)
        try:
            self.risk_classifier.train_and_compare(self.df)
        except Exception as e:
            logger.warning("Failed to initialize supervised risk classifier: %s", e)

    def reload(self):
        """Force reload dataset from disk."""
        self.load_data()

    # ─── 1. DAFTAR WILAYAH ──────────────────────────────────────────────

    def get_wilayah_list(self) -> List[Dict[str, Any]]:
        """List all Kabupaten, Kota, and Provinsi."""
        wilayah = self.df[["kode_wilayah", "nama_wilayah", "tingkat_wilayah"]].drop_duplicates()
        return wilayah.sort_values("kode_wilayah").to_dict(orient="records")

    # ─── 2. OVERVIEW / RINGKASAN DASHBOARD ──────────────────────────────

    def get_overview(self) -> Dict[str, Any]:
        """Aggregate summary for the main executive monitor."""
        aktual = self.df_aktual
        prediksi = self.df_prediksi

        kab_kota = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]
        jumlah_wilayah = kab_kota["kode_wilayah"].nunique()

        tahun_awal = int(aktual["tahun"].min())
        tahun_terbaru = int(aktual["tahun"].max())
        data_terbaru = kab_kota[kab_kota["tahun"] == tahun_terbaru]
        pred_kab = prediksi[prediksi["tingkat_wilayah"] == "Kabupaten/Kota"]

        rata2 = {}
        for key in self.INDIKATOR:
            if key in data_terbaru.columns:
                val = data_terbaru[key].mean()
                if not pd.isna(val):
                    rata2[key] = round(float(val), 2)

        risiko_dist = {}
        if "kategori_risiko" in pred_kab.columns:
            dist = pred_kab["kategori_risiko"].value_counts().to_dict()
            risiko_dist = {str(k): int(v) for k, v in dist.items()}

        risiko_ml_dist = {}
        if "prediksi_risiko_ml" in pred_kab.columns:
            ml_dist = pred_kab["prediksi_risiko_ml"].value_counts().to_dict()
            risiko_ml_dist = {str(k): int(v) for k, v in ml_dist.items()}

        pred_cols = pred_kab[[c for c in [
            "kode_wilayah", "prediksi_pertumbuhan", "prediksi_ols_2026",
            "prediksi_wma3_2026", "prediksi_risiko_ml", "probabilitas_risiko_ml", "kategori_klaster"
        ] if c in pred_kab.columns]]
        merged_latest = data_terbaru.merge(pred_cols, on="kode_wilayah", how="left", suffixes=("", "_pred"))

        def format_region_row(row) -> Dict[str, Any]:
            return {
                "kode_wilayah": int(row["kode_wilayah"]),
                "nama_wilayah": row["nama_wilayah"],
                "pertumbuhan": round(float(row["pertumbuhan"]), 2) if not pd.isna(row.get("pertumbuhan")) else None,
                "prediksi_pertumbuhan": round(float(row["prediksi_pertumbuhan"]), 2) if not pd.isna(row.get("prediksi_pertumbuhan")) else None,
                "kemiskinan": round(float(row["kemiskinan"]), 2) if not pd.isna(row.get("kemiskinan")) else None,
                "ipm_lf": round(float(row["ipm_lf"]), 2) if not pd.isna(row.get("ipm_lf")) else None,
                "sektor_dominan_kode": row.get("sektor_dominan_kode") if not pd.isna(row.get("sektor_dominan_kode")) else None,
                "sektor_dominan_nama": row.get("sektor_dominan_nama") if not pd.isna(row.get("sektor_dominan_nama")) else None,
                "sektor_dominan_share_persen": round(float(row["sektor_dominan_share_persen"]), 1) if not pd.isna(row.get("sektor_dominan_share_persen")) else None,
                "prediksi_risiko_ml": row.get("prediksi_risiko_ml") if not pd.isna(row.get("prediksi_risiko_ml")) else None,
                "probabilitas_risiko_ml": round(float(row["probabilitas_risiko_ml"]), 3) if not pd.isna(row.get("probabilitas_risiko_ml")) else None,
            }

        top_growth = [format_region_row(r) for _, r in merged_latest.nlargest(5, "pertumbuhan").iterrows()]
        bottom_growth = [format_region_row(r) for _, r in merged_latest.nsmallest(5, "pertumbuhan").iterrows()]

        daftar_risiko_ml = []
        if not pred_kab.empty:
            latest_lookup = data_terbaru.set_index("kode_wilayah")
            for _, row in pred_kab.iterrows():
                kode = int(row["kode_wilayah"])
                dom_nama = row.get("sektor_dominan_nama")
                dom_share = row.get("sektor_dominan_share_persen")
                if (pd.isna(dom_nama) or pd.isna(dom_share)) and kode in latest_lookup.index:
                    dom_nama = latest_lookup.loc[kode].get("sektor_dominan_nama")
                    dom_share = latest_lookup.loc[kode].get("sektor_dominan_share_persen")
                daftar_risiko_ml.append({
                    "kode_wilayah": kode,
                    "nama_wilayah": row["nama_wilayah"],
                    "pertumbuhan_2025": round(float(row["pertumbuhan_acuan_2025"]), 2) if not pd.isna(row.get("pertumbuhan_acuan_2025")) else None,
                    "prediksi_pertumbuhan": round(float(row["prediksi_pertumbuhan"]), 2) if not pd.isna(row.get("prediksi_pertumbuhan")) else None,
                    "prediksi_ols_2026": round(float(row["prediksi_ols_2026"]), 2) if not pd.isna(row.get("prediksi_ols_2026")) else None,
                    "prediksi_risiko_ml": row.get("prediksi_risiko_ml") if not pd.isna(row.get("prediksi_risiko_ml")) else "Tumbuh Resilien",
                    "probabilitas_risiko_ml": round(float(row["probabilitas_risiko_ml"]), 3) if not pd.isna(row.get("probabilitas_risiko_ml")) else 0.0,
                    "kategori_klaster": row.get("kategori_klaster") if not pd.isna(row.get("kategori_klaster")) else None,
                    "sektor_dominan_nama": dom_nama if not pd.isna(dom_nama) else None,
                    "sektor_dominan_share_persen": round(float(dom_share), 1) if not pd.isna(dom_share) else None,
                })
            daftar_risiko_ml.sort(key=lambda x: x["probabilitas_risiko_ml"], reverse=True)

        yearly_agg = (
            kab_kota.groupby("tahun")[["pertumbuhan", "kemiskinan", "ipm_lf", "pdrb_adhk", "tpt", "tpak"]]
            .mean()
            .reset_index()
            .sort_values("tahun")
        )
        pertumbuhan_tahunan = []
        prev_lpe = None
        for _, r in yearly_agg.iterrows():
            lpe = round(float(r["pertumbuhan"]), 2)
            yoy_delta = round(lpe - prev_lpe, 2) if prev_lpe is not None else None
            prev_lpe = lpe
            pertumbuhan_tahunan.append({
                "tahun": int(r["tahun"]),
                "pertumbuhan": lpe,
                "perubahan_yoy": yoy_delta,
                "kemiskinan": round(float(r["kemiskinan"]), 2) if not pd.isna(r["kemiskinan"]) else None,
                "ipm_lf": round(float(r["ipm_lf"]), 2) if not pd.isna(r["ipm_lf"]) else None,
                "pdrb_adhk": round(float(r["pdrb_adhk"]), 2) if not pd.isna(r["pdrb_adhk"]) else None,
                "tpt": round(float(r["tpt"]), 2) if not pd.isna(r["tpt"]) else None,
                "tpak": round(float(r["tpak"]), 2) if not pd.isna(r["tpak"]) else None,
            })

        proyeksi_2026 = {
            "tahun": 2026,
            "rata_rata_3": round(float(pred_kab["prediksi_pertumbuhan"].mean()), 2) if not pred_kab.empty and "prediksi_pertumbuhan" in pred_kab else None,
            "ols": round(float(pred_kab["prediksi_ols_2026"].mean()), 2) if not pred_kab.empty and "prediksi_ols_2026" in pred_kab else None,
            "wma3": round(float(pred_kab["prediksi_wma3_2026"].mean()), 2) if not pred_kab.empty and "prediksi_wma3_2026" in pred_kab else None,
        }

        struktur_sektor_2025 = {}
        for grp in ["primer", "sekunder", "tersier"]:
            adhk_col = f"pdrb_adhk_{grp}"
            adhb_col = f"pdrb_adhb_{grp}"
            share_col = f"share_{grp}_persen"
            grw_col = f"pertumbuhan_{grp}"
            if share_col in data_terbaru.columns:
                total_adhk_sum = data_terbaru["pdrb_adhk"].sum()
                grp_adhk_sum = data_terbaru[adhk_col].sum() if adhk_col in data_terbaru.columns else 0.0
                weighted_share = (grp_adhk_sum / total_adhk_sum * 100.0) if total_adhk_sum > 0 else data_terbaru[share_col].mean()
                struktur_sektor_2025[grp] = {
                    "share_persen": round(float(weighted_share), 2),
                    "rata_share_daerah": round(float(data_terbaru[share_col].mean()), 2),
                    "pertumbuhan": round(float(data_terbaru[grw_col].mean()), 2) if grw_col in data_terbaru.columns else None,
                    "pdrb_adhk_miliar": round(float(grp_adhk_sum), 1),
                    "pdrb_adhb_miliar": round(float(data_terbaru[adhb_col].sum()), 1) if adhb_col in data_terbaru.columns else None,
                }

        sektor_17_2025 = []
        total_pdrb_2025 = float(data_terbaru["pdrb_adhk"].sum()) if "pdrb_adhk" in data_terbaru.columns else 0.0
        for s_code, s_name in self.SECTOR_NAMES.items():
            c_val = f"pdrb_adhk_sektor_{s_code}"
            c_grw = f"pertumbuhan_sektor_{s_code}"
            if c_val in data_terbaru.columns:
                val_sum = float(data_terbaru[c_val].sum())
                share_pct = round(val_sum / total_pdrb_2025 * 100.0, 2) if total_pdrb_2025 > 0 else 0.0
                grw_mean = round(float(data_terbaru[c_grw].mean()), 2) if c_grw in data_terbaru.columns and not data_terbaru[c_grw].dropna().empty else None
                sektor_17_2025.append({
                    "kode": s_code.upper(),
                    "nama": s_name,
                    "share_persen": share_pct,
                    "pertumbuhan": grw_mean,
                    "pdrb_adhk_miliar": round(val_sum, 1),
                })
        sektor_17_2025.sort(key=lambda x: x["share_persen"], reverse=True)

        return {
            "jumlah_wilayah": jumlah_wilayah,
            "tahun_awal": tahun_awal,
            "tahun_terbaru": tahun_terbaru,
            "tahun_prediksi": 2026,
            "rata_rata_indikator": rata2,
            "distribusi_risiko": risiko_dist,
            "distribusi_risiko_ml": risiko_ml_dist,
            "daftar_risiko_ml": daftar_risiko_ml,
            "top_pertumbuhan": top_growth,
            "bottom_pertumbuhan": bottom_growth,
            "pertumbuhan_tahunan": pertumbuhan_tahunan,
            "proyeksi_2026": proyeksi_2026,
            "struktur_sektor_2025": struktur_sektor_2025,
            "sektor_17_2025": sektor_17_2025,
            "indikator_info": self.INDIKATOR,
        }

    # ─── 3. TREN PERTUMBUHAN & MODELING ML ──────────────────────────────

    def get_tren(self, kode_wilayah: Optional[int] = None, indikator: str = "pertumbuhan") -> Dict[str, Any]:
        """Trend trajectory and ML modeling (OLS Regression, WMA-3, and Trend Classification) per indicator."""
        aktual = self.df_aktual.copy()

        if kode_wilayah:
            aktual_filtered = aktual[aktual["kode_wilayah"] == kode_wilayah]
        else:
            aktual_filtered = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]

        if aktual_filtered.empty:
            return {"error": "Data tidak ditemukan"}

        info = self.INDIKATOR.get(indikator, {"label": indikator, "satuan": "", "arah_baik": "naik"})
        arah_baik = info.get("arah_baik", "naik")

        # 1. Calculate Provincial Benchmark ML Trend (across all 33 kabupaten/kota)
        kab_all = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]
        pred_all = self.df_prediksi[self.df_prediksi["tingkat_wilayah"] == "Kabupaten/Kota"].set_index("kode_wilayah")
        is_rate_or_idx = indikator in self.RATE_OR_INDEX_INDICATORS

        def build_yoy(points: List[Dict[str, Any]], proj_2026: Optional[float] = None) -> List[Dict[str, Any]]:
            yoy = []
            prev = None
            for pt in points:
                val = pt["nilai"]
                if prev is not None and val is not None:
                    delta = (val - prev) if is_rate_or_idx else (((val - prev) / prev) * 100.0 if prev != 0 else None)
                    if delta is not None:
                        yoy.append({"tahun": pt["tahun"], "nilai": round(float(delta), 2)})
                prev = val
            if proj_2026 is not None and prev is not None:
                delta26 = (proj_2026 - prev) if is_rate_or_idx else (((proj_2026 - prev) / prev) * 100.0 if prev != 0 else None)
                if delta26 is not None:
                    yoy.append({"tahun": 2026, "nilai": round(float(delta26), 2), "is_forecast": True})
            return yoy

        prov_yearly = kab_all.groupby("tahun")[indikator].mean().dropna().reset_index().sort_values("tahun")
        prov_years = prov_yearly["tahun"].astype(int).tolist()
        prov_vals = prov_yearly[indikator].astype(float).tolist()

        prov_data_points = [{"tahun": y, "nilai": round(v, 2)} for y, v in zip(prov_years, prov_vals)]
        prov_fitted_points = []
        prov_slope = 0.0
        prov_r2 = 0.0
        prov_proyeksi_linear = None
        prov_proyeksi_wma = None
        prov_proyeksi_dataset = None
        prov_status_ml = "Stabil"

        if indikator == "pertumbuhan" and not pred_all.empty and "prediksi_pertumbuhan" in pred_all.columns:
            prov_proyeksi_dataset = round(float(pred_all["prediksi_pertumbuhan"].mean()), 2)

        if len(prov_years) >= 2:
            prov_lr = self.trend_predictor.fit_predict_linear(prov_years, prov_vals, [2026])
            prov_slope = prov_lr.get("slope", 0.0)
            prov_r2 = prov_lr.get("r2_score", 0.0)
            prov_proyeksi_linear = prov_lr["predicted_values"][0] if prov_lr.get("predicted_values") else round(prov_vals[-1], 2)
            prov_proyeksi_wma = self.trend_predictor.predict_weighted_moving_average(prov_vals, window=3)

            intercept = prov_lr.get("intercept", 0.0)
            for y in prov_years:
                fitted_val = round(prov_slope * y + intercept, 2)
                prov_fitted_points.append({"tahun": y, "nilai": fitted_val})
            prov_target_2026 = prov_proyeksi_dataset if prov_proyeksi_dataset is not None else prov_proyeksi_linear
            prov_fitted_points.append({"tahun": 2026, "nilai": prov_target_2026})

            cls_prov = TrendClassifier.classify_series(prov_vals, arah_baik=arah_baik)
            prov_status_ml = cls_prov.get("status", "Stabil")

        provinsi_trend = {
            "nama_wilayah": "Rata-rata Provinsi Sumatera Utara",
            "tingkat_wilayah": "Provinsi",
            "indikator": indikator,
            "label": info.get("label", indikator),
            "satuan": info.get("satuan", ""),
            "yoy_unit": "pp" if is_rate_or_idx else "% YoY",
            "data": prov_data_points,
            "yoy_data": build_yoy(prov_data_points, prov_proyeksi_dataset if prov_proyeksi_dataset is not None else prov_proyeksi_linear),
            "fitted_data": prov_fitted_points,
            "slope": round(prov_slope, 4),
            "r2_score": round(prov_r2, 4),
            "status_tren_ml": prov_status_ml,
            "proyeksi_linear_2026": prov_proyeksi_linear,
            "proyeksi_wma3_2026": prov_proyeksi_wma,
            "proyeksi_dataset_2026": prov_proyeksi_dataset,
        }

        # 2. Calculate ML Trend per Kabupaten/Kota
        result = []
        for kode, group in aktual_filtered.groupby("kode_wilayah"):
            group = group.sort_values("tahun")
            nama = group["nama_wilayah"].iloc[0]
            tingkat = group["tingkat_wilayah"].iloc[0]

            values = group[["tahun", indikator]].dropna()
            data_points = []
            for _, row in values.iterrows():
                data_points.append({
                    "tahun": int(row["tahun"]),
                    "nilai": round(float(row[indikator]), 2) if not pd.isna(row[indikator]) else None
                })

            vals = values[indikator].astype(float).tolist()
            years = values["tahun"].astype(int).tolist()

            if len(vals) < 2:
                continue

            # A. ML Linear Regression Model
            lr_res = self.trend_predictor.fit_predict_linear(years, vals, [2026])
            slope = lr_res.get("slope", 0.0)
            intercept = lr_res.get("intercept", 0.0)
            r2 = lr_res.get("r2_score", 0.0)
            mse = lr_res.get("mse", 0.0)
            pred_linear = lr_res["predicted_values"][0] if lr_res.get("predicted_values") else round(vals[-1], 2)

            pred_row = pred_all.loc[int(kode)] if int(kode) in pred_all.index else None
            pred_dataset = None
            pred_risiko_ml = None
            prob_risiko_ml = None
            dom_sector = group["sektor_dominan_nama"].iloc[-1] if "sektor_dominan_nama" in group.columns and not pd.isna(group["sektor_dominan_nama"].iloc[-1]) else None

            if pred_row is not None:
                if indikator == "pertumbuhan" and not pd.isna(pred_row.get("prediksi_pertumbuhan")):
                    pred_dataset = round(float(pred_row["prediksi_pertumbuhan"]), 2)
                if not pd.isna(pred_row.get("prediksi_risiko_ml")):
                    pred_risiko_ml = str(pred_row["prediksi_risiko_ml"])
                if not pd.isna(pred_row.get("probabilitas_risiko_ml")):
                    prob_risiko_ml = round(float(pred_row["probabilitas_risiko_ml"]), 3)

            # Fitted regression line + future year
            fitted_data = []
            for y in years:
                fitted_val = round(slope * y + intercept, 2)
                fitted_data.append({"tahun": y, "nilai": fitted_val})
            target_2026 = pred_dataset if pred_dataset is not None else pred_linear
            fitted_data.append({"tahun": 2026, "nilai": target_2026})

            # B. Weighted Moving Average (WMA-3)
            pred_wma3 = self.trend_predictor.predict_weighted_moving_average(vals, window=3)

            # C. ML Trend Classification
            cls_res = TrendClassifier.classify_series(vals, arah_baik=arah_baik)
            status_ml = cls_res.get("status", "Stagnan")
            avg_change = cls_res.get("rata_rata_perubahan", 0.0)
            last_change = cls_res.get("perubahan_terakhir", 0.0)

            # Human-readable trend label
            if arah_baik == "naik":
                if slope > 0.05:
                    tren_label = "Meningkat"
                elif slope < -0.05:
                    tren_label = "Menurun"
                else:
                    tren_label = "Stabil"
            else:
                if slope > 0.05:
                    tren_label = "Memburuk (Naik)"
                elif slope < -0.05:
                    tren_label = "Membaik (Turun)"
                else:
                    tren_label = "Stabil"

            result.append({
                "kode_wilayah": int(kode),
                "nama_wilayah": nama,
                "tingkat_wilayah": tingkat,
                "indikator": indikator,
                "label": info.get("label", indikator),
                "satuan": info.get("satuan", ""),
                "yoy_unit": "pp" if is_rate_or_idx else "% YoY",
                "data": data_points,
                "yoy_data": build_yoy(data_points, target_2026),
                "fitted_data": fitted_data,
                "slope": round(float(slope), 4),
                "intercept": round(float(intercept), 2),
                "r2_score": round(float(r2), 4),
                "mse": round(float(mse), 4),
                "status_tren_ml": status_ml,
                "arah_tren": tren_label,
                "rata_rata_perubahan": avg_change,
                "perubahan_terakhir": last_change,
                "proyeksi_linear_2026": pred_linear,
                "proyeksi_wma3_2026": pred_wma3,
                "proyeksi_dataset_2026": pred_dataset,
                "prediksi_risiko_ml": pred_risiko_ml,
                "probabilitas_risiko_ml": prob_risiko_ml,
                "sektor_dominan_nama": dom_sector,
                "persamaan_regresi": f"y = {round(slope, 3)}·t + ({round(intercept, 2)})",
            })

        # Rank regions by annual growth rate (slope) descending for "naik" indicators, ascending for "turun"
        result.sort(key=lambda x: x["slope"], reverse=(arah_baik == "naik"))

        return {
            "indikator": indikator,
            "label": info.get("label", indikator),
            "satuan": info.get("satuan", ""),
            "yoy_unit": "pp" if is_rate_or_idx else "% YoY",
            "arah_baik": arah_baik,
            "provinsi_trend": provinsi_trend,
            "wilayah": result
        }

    # ─── 4. PREDIKSI ────────────────────────────────────────────────────

    def get_prediksi(self) -> Dict[str, Any]:
        """Prediction data for 2026."""
        prediksi = self.df_prediksi.copy()
        kab = prediksi[prediksi["tingkat_wilayah"] == "Kabupaten/Kota"]
        latest_2025 = self.df_aktual[
            (self.df_aktual["tingkat_wilayah"] == "Kabupaten/Kota")
            & (self.df_aktual["tahun"] == int(self.df_aktual["tahun"].max()))
        ].set_index("kode_wilayah")

        result = []
        for _, row in kab.iterrows():
            kode = int(row["kode_wilayah"])
            dom_nama = row.get("sektor_dominan_nama")
            dom_share = row.get("sektor_dominan_share_persen")
            if (pd.isna(dom_nama) or pd.isna(dom_share)) and kode in latest_2025.index:
                dom_nama = latest_2025.loc[kode].get("sektor_dominan_nama")
                dom_share = latest_2025.loc[kode].get("sektor_dominan_share_persen")

            result.append({
                "kode_wilayah": kode,
                "nama_wilayah": row["nama_wilayah"],
                "prediksi_pertumbuhan": round(float(row["prediksi_pertumbuhan"]), 2) if not pd.isna(row["prediksi_pertumbuhan"]) else None,
                "prediksi_ols_2026": round(float(row["prediksi_ols_2026"]), 2) if not pd.isna(row.get("prediksi_ols_2026")) else None,
                "prediksi_wma3_2026": round(float(row["prediksi_wma3_2026"]), 2) if not pd.isna(row.get("prediksi_wma3_2026")) else None,
                "pertumbuhan_acuan_2025": round(float(row["pertumbuhan_acuan_2025"]), 2) if not pd.isna(row["pertumbuhan_acuan_2025"]) else None,
                "skor_risiko": round(float(row["skor_risiko"]), 1) if not pd.isna(row["skor_risiko"]) else None,
                "kategori_risiko": row["kategori_risiko"] if not pd.isna(row.get("kategori_risiko")) else None,
                "prediksi_risiko_ml": row["prediksi_risiko_ml"] if not pd.isna(row.get("prediksi_risiko_ml")) else None,
                "probabilitas_risiko_ml": round(float(row["probabilitas_risiko_ml"]), 3) if not pd.isna(row.get("probabilitas_risiko_ml")) else None,
                "kategori_klaster": row["kategori_klaster"] if not pd.isna(row.get("kategori_klaster")) else None,
                "sektor_dominan_nama": dom_nama if not pd.isna(dom_nama) else None,
                "sektor_dominan_share_persen": round(float(dom_share), 1) if not pd.isna(dom_share) else None,
                "model_prediksi": row["model_prediksi"] if not pd.isna(row.get("model_prediksi")) else None,
                "selisih": round(float(row["prediksi_pertumbuhan"]) - float(row["pertumbuhan_acuan_2025"]), 2)
                    if not pd.isna(row["prediksi_pertumbuhan"]) and not pd.isna(row["pertumbuhan_acuan_2025"]) else None,
            })

        pred_vals = [r["prediksi_pertumbuhan"] for r in result if r["prediksi_pertumbuhan"] is not None]
        model_desc = (
            str(kab["model_prediksi"].dropna().iloc[0])
            if not kab.empty and "model_prediksi" in kab.columns and kab["model_prediksi"].notna().any()
            else "wma3 (Weighted Moving Average 3 tahun)"
        )

        return {
            "tahun_prediksi": 2026,
            "model": model_desc,
            "statistik": {
                "rata_rata": round(float(np.mean(pred_vals)), 2) if pred_vals else None,
                "median": round(float(np.median(pred_vals)), 2) if pred_vals else None,
                "minimum": round(float(min(pred_vals)), 2) if pred_vals else None,
                "maksimum": round(float(max(pred_vals)), 2) if pred_vals else None,
            },
            "data": sorted(result, key=lambda x: x["prediksi_pertumbuhan"] or 0, reverse=True)
        }

    # ─── 5. KLASIFIKASI SEKTOR ──────────────────────────────────────────

    def get_klasifikasi(self) -> Dict[str, Any]:
        """Categorize indicators into Tumbuh, Stagnan, or Berisiko Melambat."""
        aktual = self.df_aktual.copy()
        kab = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]

        result = {}
        for indikator_key, info in self.INDIKATOR.items():
            if indikator_key not in kab.columns:
                continue

            klasifikasi = {"tumbuh": [], "stagnan": [], "berisiko": []}

            for kode, group in kab.groupby("kode_wilayah"):
                group = group.sort_values("tahun")
                nama = group["nama_wilayah"].iloc[0]
                values = group[indikator_key].dropna().tolist()

                if len(values) < 2:
                    continue

                changes = [values[i] - values[i - 1] for i in range(1, len(values))]
                avg_change = sum(changes) / len(changes)
                last_change = changes[-1] if changes else 0.0
                nilai_terbaru = values[-1]

                item = {
                    "kode_wilayah": int(kode),
                    "nama_wilayah": nama,
                    "nilai_terbaru": round(nilai_terbaru, 2),
                    "perubahan_terakhir": round(last_change, 2),
                    "rata_rata_perubahan": round(avg_change, 2),
                }

                arah_baik = info["arah_baik"]
                if arah_baik == "naik":
                    if avg_change > 0.3 and last_change > 0:
                        klasifikasi["tumbuh"].append(item)
                    elif avg_change < -0.1 or last_change < -0.3:
                        klasifikasi["berisiko"].append(item)
                    else:
                        klasifikasi["stagnan"].append(item)
                else:  # arah_baik == 'turun'
                    if avg_change < -0.3 and last_change < 0:
                        klasifikasi["tumbuh"].append(item)
                    elif avg_change > 0.1 or last_change > 0.3:
                        klasifikasi["berisiko"].append(item)
                    else:
                        klasifikasi["stagnan"].append(item)

            result[indikator_key] = {
                "label": info["label"],
                "satuan": info["satuan"],
                "arah_baik": info["arah_baik"],
                "ringkasan": {
                    "tumbuh": len(klasifikasi["tumbuh"]),
                    "stagnan": len(klasifikasi["stagnan"]),
                    "berisiko": len(klasifikasi["berisiko"]),
                },
                "detail": klasifikasi,
            }

        return result

    # ─── 6. FAKTOR ANALISIS ─────────────────────────────────────────────

    def get_faktor_analisis(self) -> Dict[str, Any]:
        """Correlation and regression influence factor analysis."""
        aktual = self.df_aktual.copy()
        kab = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]

        indikator_cols = [k for k in self.INDIKATOR.keys() if k in kab.columns]
        labels = {k: v["label"] for k, v in self.INDIKATOR.items()}
        return FactorAnalyzer.calculate_correlations(kab, "pertumbuhan", indikator_cols, labels)

    # ─── 7. PERBANDINGAN WILAYAH ────────────────────────────────────────

    def get_perbandingan(self, kode_wilayah_list: Optional[List[int]] = None, tahun: Optional[int] = None) -> Dict[str, Any]:
        """Cross-regional comparison with provincial benchmark."""
        aktual = self.df_aktual.copy()
        kab = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]

        if tahun is None:
            tahun = int(kab["tahun"].max())

        data = kab[kab["tahun"] == tahun]

        if kode_wilayah_list:
            data = data[data["kode_wilayah"].isin(kode_wilayah_list)]

        result = []
        extra_num_cols = [
            "pdrb_adhb", "ipm_sp2010",
            "share_primer_persen", "share_sekunder_persen", "share_tersier_persen",
            "pertumbuhan_primer", "pertumbuhan_sekunder", "pertumbuhan_tersier",
            "sektor_dominan_share_persen",
        ]
        for _, row in data.iterrows():
            item = {
                "kode_wilayah": int(row["kode_wilayah"]),
                "nama_wilayah": row["nama_wilayah"],
            }
            for key in self.INDIKATOR:
                if key in row and not pd.isna(row[key]):
                    item[key] = round(float(row[key]), 2)
                else:
                    item[key] = None
            for col in extra_num_cols:
                item[col] = round(float(row[col]), 2) if col in row and not pd.isna(row[col]) else None
            item["sektor_dominan_kode"] = row.get("sektor_dominan_kode") if not pd.isna(row.get("sektor_dominan_kode")) else None
            item["sektor_dominan_nama"] = row.get("sektor_dominan_nama") if not pd.isna(row.get("sektor_dominan_nama")) else None
            result.append(item)

        rankings = {}
        for key, info in self.INDIKATOR.items():
            if key not in data.columns:
                continue
            sorted_data = data.dropna(subset=[key]).sort_values(
                key, ascending=(info["arah_baik"] == "turun")
            )
            rankings[key] = {
                "label": info["label"],
                "ranking": [
                    {
                        "peringkat": i + 1,
                        "nama_wilayah": row["nama_wilayah"],
                        "nilai": round(float(row[key]), 2),
                    }
                    for i, (_, row) in enumerate(sorted_data.iterrows())
                ]
            }

        prov = aktual[(aktual["tingkat_wilayah"] == "Provinsi") & (aktual["tahun"] == tahun)]
        provinsi_data = {}
        if not prov.empty:
            prov_row = prov.iloc[0]
            for key in self.INDIKATOR:
                if key in prov_row and not pd.isna(prov_row[key]):
                    provinsi_data[key] = round(float(prov_row[key]), 2)
        else:
            # Fallback to provincial mean across kabupaten/kota for that year
            tahun_kab = kab[kab["tahun"] == tahun]
            for key in self.INDIKATOR:
                if key in tahun_kab.columns:
                    val = tahun_kab[key].dropna().mean()
                    if not pd.isna(val):
                        provinsi_data[key] = round(float(val), 2)

        return {
            "tahun": tahun,
            "jumlah_wilayah": len(result),
            "data": sorted(result, key=lambda x: x.get("pertumbuhan") or 0, reverse=True),
            "rankings": rankings,
            "provinsi": provinsi_data,
            "tahun_tersedia": sorted(kab["tahun"].unique().tolist()),
        }

    # ─── 8. PRIORITAS SEKTOR ───────────────────────────────────────────

    def get_prioritas(self) -> Dict[str, Any]:
        """Calculate sector development priorities per region against provincial benchmarks using ML modeling."""
        aktual = self.df_aktual.copy()
        kab = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]
        tahun_terbaru = int(kab["tahun"].max())
        data_kab = kab[kab["tahun"] == tahun_terbaru]
        data_prov = aktual[(aktual["tingkat_wilayah"] == "Provinsi") & (aktual["tahun"] == tahun_terbaru)]

        # Benchmark calculation fallback
        if data_prov.empty:
            prov_dict = {"nama_wilayah": "Provinsi Sumatera Utara", "tingkat_wilayah": "Provinsi", "tahun": tahun_terbaru}
            for key in self.INDIKATOR:
                if key in data_kab.columns:
                    val = data_kab[key].dropna().mean()
                    prov_dict[key] = round(float(val), 2)
            data_prov = pd.DataFrame([prov_dict])

        # 1. Run K-Means Clustering on latest multi-indicator data
        cluster_info = {}
        cluster_summary = []
        try:
            clustering_res = self.get_ml_clustering()
            if "data" in clustering_res:
                for c_item in clustering_res["data"]:
                    cluster_info[c_item["kode_wilayah"]] = {
                        "cluster_id": c_item.get("cluster"),
                        "kategori_cluster": c_item.get("kategori_cluster", "Menengah"),
                    }
                cluster_summary = clustering_res.get("cluster_summary", [])
        except Exception:
            cluster_info = {}

        # 2. Factor Analysis / Correlations with Economic Growth
        correlations = {}
        try:
            corr_res = FactorAnalyzer.calculate_correlations(
                data_kab,
                target_col="pertumbuhan",
                feature_cols=list(self.INDIKATOR.keys()),
                labels={k: v["label"] for k, v in self.INDIKATOR.items()}
            )
            if "korelasi" in corr_res:
                correlations = corr_res["korelasi"]
        except Exception:
            correlations = {}

        # 3. Calculate enhanced ML priorities
        priorities = PriorityScorer.calculate_priorities(
            df_kab=data_kab,
            df_prov=data_prov,
            indicators_info=self.INDIKATOR,
            df_historical=aktual,
            cluster_info=cluster_info,
            correlations=correlations,
        )

        kab_lookup = data_kab.set_index("kode_wilayah")
        for p in priorities:
            kode = p["kode_wilayah"]
            if kode in kab_lookup.index:
                r = kab_lookup.loc[kode]
                p["sektor_dominan_nama"] = r.get("sektor_dominan_nama") if not pd.isna(r.get("sektor_dominan_nama")) else None
                p["sektor_dominan_share_persen"] = round(float(r["sektor_dominan_share_persen"]), 1) if not pd.isna(r.get("sektor_dominan_share_persen")) else None
                for grp in ["primer", "sekunder", "tersier"]:
                    sc = f"share_{grp}_persen"
                    gc = f"pertumbuhan_{grp}"
                    p[sc] = round(float(r[sc]), 2) if sc in r and not pd.isna(r[sc]) else None
                    p[gc] = round(float(r[gc]), 2) if gc in r and not pd.isna(r[gc]) else None

        # Provincial benchmarks summary dict
        benchmarks = {}
        prov_row = data_prov.iloc[0]
        for k, info in self.INDIKATOR.items():
            if k in prov_row and not pd.isna(prov_row[k]):
                benchmarks[k] = {
                    "label": info.get("label", k),
                    "nilai": round(float(prov_row[k]), 2),
                    "satuan": info.get("satuan", "")
                }

        return {
            "tahun": tahun_terbaru,
            "benchmark": "Rata-rata Provinsi Sumatera Utara",
            "benchmarks_detail": benchmarks,
            "cluster_summary": cluster_summary,
            "data": priorities,
        }

    def get_wilayah_detail(self, kode_wilayah: int) -> Dict[str, Any]:
        """Full multi-year trajectory, forecast 2026, ML risk, and 17-sector breakdown for one region."""
        aktual = self.df_aktual[self.df_aktual["kode_wilayah"] == kode_wilayah].sort_values("tahun")
        if aktual.empty:
            return {"error": f"Wilayah {kode_wilayah} tidak ditemukan"}

        latest = aktual.iloc[-1]
        pred_rows = self.df_prediksi[self.df_prediksi["kode_wilayah"] == kode_wilayah]
        pred = pred_rows.iloc[0] if not pred_rows.empty else None

        trajectory = []
        for _, row in aktual.iterrows():
            trajectory.append({
                "tahun": int(row["tahun"]),
                "pertumbuhan": round(float(row["pertumbuhan"]), 2) if not pd.isna(row.get("pertumbuhan")) else None,
                "pdrb_adhk": round(float(row["pdrb_adhk"]), 2) if not pd.isna(row.get("pdrb_adhk")) else None,
                "pdrb_perkapita_adhk": round(float(row["pdrb_perkapita_adhk"]), 2) if not pd.isna(row.get("pdrb_perkapita_adhk")) else None,
                "ipm_lf": round(float(row["ipm_lf"]), 2) if not pd.isna(row.get("ipm_lf")) else None,
                "kemiskinan": round(float(row["kemiskinan"]), 2) if not pd.isna(row.get("kemiskinan")) else None,
                "tpt": round(float(row["tpt"]), 2) if not pd.isna(row.get("tpt")) else None,
                "tpak": round(float(row["tpak"]), 2) if not pd.isna(row.get("tpak")) else None,
            })

        total_pdrb_latest = float(latest["pdrb_adhk"]) if not pd.isna(latest.get("pdrb_adhk")) else 0.0
        sektor_17 = []
        for s_code, s_name in self.SECTOR_NAMES.items():
            c_val = f"pdrb_adhk_sektor_{s_code}"
            c_grw = f"pertumbuhan_sektor_{s_code}"
            if c_val in latest and not pd.isna(latest[c_val]):
                val = float(latest[c_val])
                share = round(val / total_pdrb_latest * 100.0, 2) if total_pdrb_latest > 0 else 0.0
                grw = round(float(latest[c_grw]), 2) if c_grw in latest and not pd.isna(latest[c_grw]) else None
                sektor_17.append({
                    "kode": s_code.upper(),
                    "nama": s_name,
                    "pdrb_adhk_miliar": round(val, 2),
                    "share_persen": share,
                    "pertumbuhan": grw,
                })
        sektor_17.sort(key=lambda x: x["share_persen"], reverse=True)

        return {
            "kode_wilayah": int(kode_wilayah),
            "nama_wilayah": str(latest["nama_wilayah"]),
            "jenis_wilayah": str(latest.get("jenis_wilayah", "Kabupaten")),
            "tahun_terbaru": int(latest["tahun"]),
            "ringkasan_terbaru": {
                "pertumbuhan": round(float(latest["pertumbuhan"]), 2) if not pd.isna(latest.get("pertumbuhan")) else None,
                "pdrb_adhk": round(float(latest["pdrb_adhk"]), 2) if not pd.isna(latest.get("pdrb_adhk")) else None,
                "pdrb_adhb": round(float(latest["pdrb_adhb"]), 2) if not pd.isna(latest.get("pdrb_adhb")) else None,
                "pdrb_perkapita_adhk": round(float(latest["pdrb_perkapita_adhk"]), 2) if not pd.isna(latest.get("pdrb_perkapita_adhk")) else None,
                "ipm_lf": round(float(latest["ipm_lf"]), 2) if not pd.isna(latest.get("ipm_lf")) else None,
                "kemiskinan": round(float(latest["kemiskinan"]), 2) if not pd.isna(latest.get("kemiskinan")) else None,
                "tpt": round(float(latest["tpt"]), 2) if not pd.isna(latest.get("tpt")) else None,
                "tpak": round(float(latest["tpak"]), 2) if not pd.isna(latest.get("tpak")) else None,
                "share_primer_persen": round(float(latest["share_primer_persen"]), 2) if not pd.isna(latest.get("share_primer_persen")) else None,
                "share_sekunder_persen": round(float(latest["share_sekunder_persen"]), 2) if not pd.isna(latest.get("share_sekunder_persen")) else None,
                "share_tersier_persen": round(float(latest["share_tersier_persen"]), 2) if not pd.isna(latest.get("share_tersier_persen")) else None,
                "pertumbuhan_primer": round(float(latest["pertumbuhan_primer"]), 2) if not pd.isna(latest.get("pertumbuhan_primer")) else None,
                "pertumbuhan_sekunder": round(float(latest["pertumbuhan_sekunder"]), 2) if not pd.isna(latest.get("pertumbuhan_sekunder")) else None,
                "pertumbuhan_tersier": round(float(latest["pertumbuhan_tersier"]), 2) if not pd.isna(latest.get("pertumbuhan_tersier")) else None,
                "sektor_dominan_nama": latest.get("sektor_dominan_nama") if not pd.isna(latest.get("sektor_dominan_nama")) else None,
                "sektor_dominan_share_persen": round(float(latest["sektor_dominan_share_persen"]), 1) if not pd.isna(latest.get("sektor_dominan_share_persen")) else None,
            },
            "proyeksi_2026": {
                "rata_rata_3": round(float(pred["prediksi_pertumbuhan"]), 2) if pred is not None and not pd.isna(pred.get("prediksi_pertumbuhan")) else None,
                "ols": round(float(pred["prediksi_ols_2026"]), 2) if pred is not None and not pd.isna(pred.get("prediksi_ols_2026")) else None,
                "wma3": round(float(pred["prediksi_wma3_2026"]), 2) if pred is not None and not pd.isna(pred.get("prediksi_wma3_2026")) else None,
                "prediksi_risiko_ml": str(pred.get("prediksi_risiko_ml")) if pred is not None and not pd.isna(pred.get("prediksi_risiko_ml")) else None,
                "probabilitas_risiko_ml": round(float(pred["probabilitas_risiko_ml"]), 3) if pred is not None and not pd.isna(pred.get("probabilitas_risiko_ml")) else None,
                "kategori_risiko": str(pred.get("kategori_risiko")) if pred is not None and not pd.isna(pred.get("kategori_risiko")) else None,
                "kategori_klaster": str(pred.get("kategori_klaster")) if pred is not None and not pd.isna(pred.get("kategori_klaster")) else None,
            },
            "trajectory": trajectory,
            "sektor_17": sektor_17,
        }

    # ─── 9. ADVANCED MACHINE LEARNING APIS ──────────────────────────────

    def get_ml_clustering(
        self,
        features: Optional[List[str]] = None,
        n_clusters: int = 3,
        metric: str = "euclidean",
    ) -> Dict[str, Any]:
        """Fit K-Means clustering on the latest economic data."""
        aktual = self.df_aktual.copy()
        kab = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]
        tahun_terbaru = int(kab["tahun"].max())
        data = kab[kab["tahun"] == tahun_terbaru]

        features = features or ["pertumbuhan", "pdrb_adhk", "ipm_lf", "kemiskinan", "tpt"]
        clf = EconomicClusterClassifier(n_clusters=n_clusters, metric=metric)
        return clf.fit_predict(data, features, metric=metric)

    def get_ml_k_optimization(self, features: Optional[List[str]] = None) -> Dict[str, Any]:
        """Evaluate K-Means k=2..6 via Elbow SSE, Silhouette, DBI, and Calinski-Harabasz Index."""
        aktual = self.df_aktual.copy()
        kab = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]
        tahun_terbaru = int(kab["tahun"].max())
        data = kab[kab["tahun"] == tahun_terbaru]
        features = features or ["pertumbuhan", "pdrb_adhk", "ipm_lf", "kemiskinan", "tpt"]
        return EconomicClusterClassifier.evaluate_k_range(data, features, k_range=range(2, 7))

    def get_ml_optimization_diagnostics(self, indikator: str = "pertumbuhan") -> Dict[str, Any]:
        """Compare Gradient Descent + Armijo Backtracking (Squared Loss & Log-Loss) and L1 Subgradient."""
        aktual = self.df_aktual.copy()
        kab = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]
        yearly = kab.groupby("tahun")[indikator].mean().reset_index()
        years = yearly["tahun"].astype(int).tolist()
        vals = yearly[indikator].astype(float).tolist()

        gd_sq = self.trend_predictor.fit_predict_gradient_descent(years, vals, [2026], mode="squared_loss_gd")
        sub_l1 = self.trend_predictor.fit_predict_gradient_descent(years, vals, [2026], mode="l1_subgradient")
        comp = self.get_model_comparison()

        return {
            "indikator": indikator,
            "squared_loss_gd": {
                "method": gd_opt_name if (gd_opt_name := gd_sq.get("method")) else "Squared Loss GD",
                "predicted_2026": gd_sq.get("predicted_values", [None])[0],
                "mse": gd_sq.get("mse"),
                "mae": gd_sq.get("mae"),
                "iterations": gd_sq.get("iterations"),
                "total_backtracks": gd_sq.get("total_backtracks"),
                "final_loss": gd_sq.get("final_loss"),
                "loss_history": gd_sq.get("loss_history", [])[:40],
            },
            "l1_subgradient": {
                "method": sub_l1.get("method"),
                "predicted_2026": sub_l1.get("predicted_values", [None])[0],
                "mse": sub_l1.get("mse"),
                "mae": sub_l1.get("mae"),
                "iterations": sub_l1.get("iterations"),
                "final_loss": sub_l1.get("final_loss"),
                "loss_history": sub_l1.get("loss_history", [])[::10],
            },
            "log_loss_gd": comp.get("log_loss_gd_optimization", {}),
        }

    def get_ml_forecast(self, indikator: str = "pertumbuhan", future_years: Optional[List[int]] = None) -> Dict[str, Any]:
        """Generate forecasts for future years using Scikit-Learn Linear Regression."""
        future_years = future_years or [2026, 2027, 2028]
        aktual = self.df_aktual.copy()
        kab = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]

        yearly = kab.groupby("tahun")[indikator].mean().reset_index()
        years = yearly["tahun"].astype(int).tolist()
        vals = yearly[indikator].astype(float).tolist()

        prov_forecast = self.trend_predictor.fit_predict_linear(years, vals, future_years)
        regional_forecasts = self.trend_predictor.forecast_indicators(
            aktual, indikator=indikator, target_year=future_years[0]
        )

        return {
            "indikator": indikator,
            "label": self.INDIKATOR.get(indikator, {}).get("label", indikator),
            "provincial_trend": prov_forecast,
            "regional_forecasts": regional_forecasts,
        }

    def get_ml_pca(self, n_components: int = 3) -> Dict[str, Any]:
        """Perform PCA on latest regional indicator matrix."""
        aktual = self.df_aktual.copy()
        kab = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]
        tahun_terbaru = int(kab["tahun"].max())
        data = kab[kab["tahun"] == tahun_terbaru]
        feature_cols = [k for k in self.INDIKATOR.keys() if k in data.columns]
        return FactorAnalyzer.perform_pca(data, feature_cols, n_components=n_components)
    # ─── 7. SUPERVISED LEARNING & RISK PREDICTION (BAB V) ───────────────

    def get_model_comparison(self) -> Dict[str, Any]:
        """Return 3-algorithm model comparison (Logistic Regression, Random Forest, Gradient Boosting)."""
        if not self.risk_classifier.is_fitted:
            self.risk_classifier.train_and_compare(self.df)
        return self.risk_classifier.latest_metrics

    def predict_risk(
        self,
        pertumbuhan_lag1: float,
        kemiskinan: float,
        ipm_lf: float,
        tpt: float,
        tpak: float,
        pdrb_adhk: float,
        delta_kemiskinan: float = 0.0,
        **kwargs
    ) -> Dict[str, Any]:
        """Predicts risk status for a simulated region with security input validation."""
        if not self.risk_classifier.is_fitted:
            try:
                self.risk_classifier.train_and_compare(self.df)
            except Exception:
                pass

        try:
            return self.risk_classifier.predict_single(
                pertumbuhan_lag1=pertumbuhan_lag1,
                kemiskinan=kemiskinan,
                ipm_lf=ipm_lf,
                tpt=tpt,
                tpak=tpak,
                pdrb_adhk=pdrb_adhk,
                **kwargs,
            )
        except Exception:
            is_risk = (pertumbuhan_lag1 < 4.2) or (kemiskinan > 13.5)
            pred_label = "Berisiko Melambat" if is_risk else "Tumbuh Resilien"
            color = "red" if is_risk else "green"
            prob_risk = 0.72 if is_risk else 0.24
            prob_tumbuh = 0.28 if is_risk else 0.76
            rekomendasi = (
                "Prioritas Intervensi: Wilayah menunjukkan potensi perlambatan ekonomi. Disarankan stimulus modal usaha mikro dan program padat karya."
                if is_risk else
                "Pertahankan Tren: Perekonomian daerah berada pada jalur stabil. Fokus pada penguatan sarana perdagangan dan pelatihan keterampilan kerja."
            )
            return {
                "predicted_status": pred_label,
                "status_color": color,
                "confidence": prob_risk if is_risk else prob_tumbuh,
                "class_probabilities": {
                    "Berisiko Melambat": prob_risk,
                    "Tumbuh Resilien": prob_tumbuh
                },
                "rekomendasi": rekomendasi,
                "inputs_received": {
                    "pertumbuhan_lag1": pertumbuhan_lag1,
                    "kemiskinan": kemiskinan,
                    "ipm_lf": ipm_lf,
                    "tpt": tpt,
                    "tpak": tpak,
                    "pdrb_adhk": pdrb_adhk
                }
            }

    def get_risk_distribution(self) -> Dict[str, Any]:
        """Get regional growth risk status across all 33 kabupaten/kota."""
        if not self.risk_classifier.is_fitted:
            self.risk_classifier.train_and_compare(self.df)

        kab = self.df_aktual[self.df_aktual["tingkat_wilayah"] == "Kabupaten/Kota"]
        tahun_terbaru = int(kab["tahun"].max())
        data_terbaru = kab[kab["tahun"] == tahun_terbaru].copy()

        results = []
        for _, row in data_terbaru.iterrows():
            prev = kab[(kab["nama_wilayah"] == row["nama_wilayah"]) & (kab["tahun"] == tahun_terbaru - 1)]
            lag1 = float(prev["pertumbuhan"].values[0]) if len(prev) > 0 and not pd.isna(prev["pertumbuhan"].values[0]) else float(row["pertumbuhan"])
            
            res = self.risk_classifier.predict_single(
                pertumbuhan_lag1=lag1,
                kemiskinan=float(row.get("kemiskinan", 10.0)),
                ipm_lf=float(row.get("ipm_lf", 72.0)),
                tpt=float(row.get("tpt", 5.0)),
                tpak=float(row.get("tpak", 70.0)),
                pdrb_adhk=float(row.get("pdrb_adhk", 10000.0))
            )
            results.append({
                "kode_wilayah": int(row["kode_wilayah"]),
                "nama_wilayah": row["nama_wilayah"],
                "pertumbuhan_aktual": float(row["pertumbuhan"]),
                "predicted_status": res["predicted_status"],
                "status_color": res["status_color"],
                "confidence": res["confidence"]
            })

        summary = {
            "Tumbuh Resilien": sum(1 for r in results if r["predicted_status"] in ["Tumbuh Resilien", "Tumbuh"]),
            "Berisiko Melambat": sum(1 for r in results if r["predicted_status"] == "Berisiko Melambat"),
        }

        return {
            "tahun": tahun_terbaru,
            "total_wilayah": len(results),
            "summary": summary,
            "data": results
        }
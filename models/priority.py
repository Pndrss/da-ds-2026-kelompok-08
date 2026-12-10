"""Priority Sector and Regional Benchmarking Model using ML & Econometrics."""
from typing import Dict, Any, List, Optional
import pandas as pd
try:
    from .classification import TrendClassifier
    from .prediction import TrendPredictor
except ImportError:
    from classification import TrendClassifier
    from prediction import TrendPredictor


class PriorityScorer:
    """Calculates development priority and strength sectors based on provincial gap analysis,

    ML cluster profiles, and multi-year trend momentum.
    """

    @staticmethod
    def calculate_priorities(
        df_kab: pd.DataFrame,
        df_prov: pd.DataFrame,
        indicators_info: Dict[str, Dict[str, str]],
        df_historical: Optional[pd.DataFrame] = None,
        cluster_info: Optional[Dict[int, Dict[str, Any]]] = None,
        correlations: Optional[Dict[str, Any]] = None,
    ) -> List[Dict[str, Any]]:
        """Calculate gap against provincial benchmarks and rank development priorities using ML modeling."""
        if df_kab.empty:
            return []

        # If df_prov is empty or missing, compute the provincial benchmark as the aggregate mean across kabupaten/kota
        if df_prov.empty:
            prov_dict = {"nama_wilayah": "Provinsi Sumatera Utara", "tingkat_wilayah": "Provinsi"}
            for key in indicators_info:
                if key in df_kab.columns:
                    val = df_kab[key].dropna().mean()
                    prov_dict[key] = val
            prov_row = pd.Series(prov_dict)
        else:
            prov_row = df_prov.iloc[0]

        results = []
        cluster_info = cluster_info or {}
        correlations = correlations or {}
        trend_predictor = TrendPredictor()

        for _, row in df_kab.iterrows():
            kode_wil = int(row["kode_wilayah"])
            nama_wil = row["nama_wilayah"]
            c_meta = cluster_info.get(kode_wil, {})
            kategori_cluster = c_meta.get("kategori_cluster", "Menengah")
            cluster_id = c_meta.get("cluster_id")

            # Historical data for this region
            region_hist = None
            if df_historical is not None and not df_historical.empty:
                region_hist = df_historical[df_historical["kode_wilayah"] == kode_wil].sort_values("tahun")

            prioritas_develop = []
            prioritas_maintain = []

            for key, info in indicators_info.items():
                if key not in row or pd.isna(row[key]):
                    continue

                nilai = float(row[key])
                if key not in prov_row or pd.isna(prov_row[key]):
                    continue

                benchmark = float(prov_row[key])
                gap = round(nilai - benchmark, 2)
                persen_gap = round((gap / benchmark) * 100, 2) if benchmark != 0 else 0.0

                # 1. ML Trend Modeling for this indicator in this region
                status_tren_ml = "Stagnan"
                laju_tahunan_slope = 0.0
                r2_fit = 0.0
                perubahan_terakhir = 0.0

                if region_hist is not None and key in region_hist.columns:
                    valid_series = region_hist[["tahun", key]].dropna()
                    if len(valid_series) >= 2:
                        y_vals = valid_series[key].astype(float).tolist()
                        x_years = valid_series["tahun"].astype(int).tolist()

                        # ML Trend Classification
                        cls_res = TrendClassifier.classify_series(y_vals, arah_baik=info.get("arah_baik", "naik"))
                        status_tren_ml = cls_res.get("status", "Stagnan")
                        perubahan_terakhir = cls_res.get("perubahan_terakhir", 0.0)

                        # ML Linear Regression Slope & Goodness of Fit
                        lr_res = trend_predictor.fit_predict_linear(x_years, y_vals, [x_years[-1] + 1])
                        laju_tahunan_slope = lr_res.get("slope", 0.0)
                        r2_fit = lr_res.get("r2_score", 0.0)

                # 2. ML Factor Analysis Correlation Weight
                corr_data = correlations.get(key, {})
                korelasi_pertumbuhan = corr_data.get("korelasi", 0.0)
                dampak_faktor = corr_data.get("kekuatan", "Sedang")

                item = {
                    "indikator": key,
                    "label": info.get("label", key),
                    "nilai": round(nilai, 2),
                    "benchmark_provinsi": round(benchmark, 2),
                    "gap": gap,
                    "persen_gap": persen_gap,
                    "satuan": info.get("satuan", ""),
                    "status_tren_ml": status_tren_ml,
                    "laju_tahunan_slope": laju_tahunan_slope,
                    "r2_fit": r2_fit,
                    "perubahan_terakhir": perubahan_terakhir,
                    "dampak_faktor": dampak_faktor,
                    "korelasi_pertumbuhan": korelasi_pertumbuhan,
                }

                arah_baik = info.get("arah_baik", "naik")
                if arah_baik == "naik":
                    if gap < 0:
                        item["status"] = "Di bawah rata-rata provinsi"
                        item["tipe"] = "perlu_dikembangkan"
                        # Dynamic ML Urgency
                        if status_tren_ml == "Berisiko Melambat":
                            item["urgensi"] = "Kritis"
                            item["urgensi_score"] = 3
                            item["rekomendasi"] = (
                                f"Prioritas intervensi utama: defisit {abs(gap)} {info.get('satuan', '')} "
                                f"dengan tren melambat (slope: {laju_tahunan_slope}). Perlu akselerasi program."
                            )
                        elif status_tren_ml == "Stagnan":
                            item["urgensi"] = "Sedang"
                            item["urgensi_score"] = 2
                            item["rekomendasi"] = (
                                f"Perlu stimulus tambahan untuk mendorong {info.get('label')} yang berada di bawah "
                                f"rata-rata provinsi dan mengalami stagnasi."
                            )
                        else:  # Tumbuh
                            item["urgensi"] = "Akselerasi"
                            item["urgensi_score"] = 1
                            item["rekomendasi"] = (
                                f"Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat "
                                f"penutupan celah terhadap provinsi."
                            )
                        prioritas_develop.append(item)
                    else:
                        item["status"] = "Di atas rata-rata provinsi"
                        item["tipe"] = "perlu_dipertahankan"
                        if status_tren_ml == "Tumbuh":
                            item["status_unggulan"] = "Unggulan Utama"
                            item["rekomendasi"] = (
                                f"Sektor unggul (+{gap} {info.get('satuan', '')} di atas provinsi) dengan tren akselerasi "
                                f"positif. Jadikan pengungkit ekonomi wilayah."
                            )
                        elif status_tren_ml == "Stagnan":
                            item["status_unggulan"] = "Stabil Terjaga"
                            item["rekomendasi"] = (
                                f"Kinerja di atas rata-rata provinsi dengan tren stabil. Jaga kontinuitas program pendukung."
                            )
                        else:  # Berisiko Melambat
                            item["status_unggulan"] = "Waspada Perlambatan"
                            item["rekomendasi"] = (
                                f"Saat ini melampaui provinsi namun momentum tren melemah (slope: {laju_tahunan_slope}). "
                                f"Antisipasi risiko penurunan."
                            )
                        prioritas_maintain.append(item)

                else:  # arah_baik == 'turun' (kemiskinan, pengangguran)
                    if gap > 0:
                        item["status"] = "Di atas rata-rata provinsi (perlu perbaikan)"
                        item["tipe"] = "perlu_dikembangkan"
                        if status_tren_ml == "Berisiko Memburuk":
                            item["urgensi"] = "Kritis"
                            item["urgensi_score"] = 3
                            item["rekomendasi"] = (
                                f"Intervensi darurat: tingkat {info.get('label')} lebih tinggi {gap} {info.get('satuan', '')} "
                                f"dari provinsi dan tren memburuk. Perlu penanganan segera."
                            )
                        elif status_tren_ml == "Stagnan":
                            item["urgensi"] = "Sedang"
                            item["urgensi_score"] = 2
                            item["rekomendasi"] = (
                                f"Angka {info.get('label')} belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
                            )
                        else:  # Membaik
                            item["urgensi"] = "Akselerasi"
                            item["urgensi_score"] = 1
                            item["rekomendasi"] = (
                                f"Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
                            )
                        prioritas_develop.append(item)
                    else:
                        item["status"] = "Di bawah rata-rata provinsi (baik)"
                        item["tipe"] = "perlu_dipertahankan"
                        if status_tren_ml == "Membaik":
                            item["status_unggulan"] = "Unggulan Utama"
                            item["rekomendasi"] = (
                                f"Kinerja istimewa: tingkat {info.get('label')} berhasil ditekan ({gap} {info.get('satuan', '')}) "
                                f"dan tren perbaikan terus berlanjut."
                            )
                        elif status_tren_ml == "Stagnan":
                            item["status_unggulan"] = "Stabil Terjaga"
                            item["rekomendasi"] = (
                                f"Angka {info.get('label')} terjaga rendah di bawah rata-rata provinsi secara stabil."
                            )
                        else:  # Berisiko Memburuk
                            item["status_unggulan"] = "Waspada Kenaikan"
                            item["rekomendasi"] = (
                                f"Saat ini masih di bawah benchmark provinsi, namun terdapat sinyal kenaikan tren. Perlu langkah preventif."
                            )
                        prioritas_maintain.append(item)

            # Sort sectors needing development: first by ML urgency score (Kritis > Sedang > Akselerasi), then by abs gap
            prioritas_develop.sort(
                key=lambda x: (x.get("urgensi_score", 0), abs(x["gap"])),
                reverse=True
            )
            # Sort sectors to maintain: first by Unggulan Utama, then by gap
            prioritas_maintain.sort(
                key=lambda x: (1 if x.get("status_unggulan") == "Unggulan Utama" else 0, abs(x["gap"])),
                reverse=True
            )

            kritis_count = sum(1 for s in prioritas_develop if s.get("urgensi") == "Kritis")
            urgensi_total_score = (len(prioritas_develop) * 2) + (kritis_count * 3)

            results.append({
                "kode_wilayah": kode_wil,
                "nama_wilayah": nama_wil,
                "cluster_id": cluster_id,
                "kategori_cluster": kategori_cluster,
                "jumlah_perlu_perbaikan": len(prioritas_develop),
                "jumlah_kritis": kritis_count,
                "jumlah_sudah_baik": len(prioritas_maintain),
                "skor_urgensi_wilayah": urgensi_total_score,
                "sektor_prioritas": prioritas_develop,
                "sektor_baik": prioritas_maintain,
            })

        # Rank regions: highest need for development and critical sectors first
        results.sort(key=lambda x: (x["skor_urgensi_wilayah"], x["jumlah_perlu_perbaikan"]), reverse=True)
        return results
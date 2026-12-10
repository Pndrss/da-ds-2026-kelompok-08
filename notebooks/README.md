# Interactive Jupyter Notebooks - DASI-DALIS

Seluruh alur ETL, Data Cleaning, Transform, Processing, Analisis Statistik, & Machine Learning telah dipadatkan ke dalam **5 berkas notebook berurutan (`01` s.d. `05`)**:

| Notebook | Topik Perkuliahan | Isi Kode & Alur Lengkap | Input Utama | Output Kunci |
|---|---|---|---|---|
| [`01_data_extraction_and_etl.ipynb`](./01_data_extraction_and_etl.ipynb) | **Week 2**: Data Collection | Kode normalisasi konservatif ETL (`bps_transform`: `clean`, `norm`, `classify`, `parse_bps_number`) serta audit cakupan `34` wilayah & `8` indikator mentah. | BPS WebAPI / `data/raw/data_bps_sumut_2016_2025_long.csv` | Verifikasi schema mentah (`25.117 x 15`) |
| [`02_ipynb_cleaning_and_EDA.ipynb`](./02_ipynb_cleaning_and_EDA.ipynb) | **Week 4, 5**: Complete Data Cleaning & Outlier Audit | Kode cleaning lengkap (`W4S01` & `W5S01`): sanitasi teks, validasi geografi `1:1`, koreksi satuan & skala (`Tahun->Persen`, `Juta->Miliar`), pemetaan `17` sektor, pemisahan seri IPM & PDRB/kapita, nol struktural Sektor `E`, deduplikasi prioritas sumber, pemisahan 3 CSV, rekonsiliasi sektor, & flagging outlier **Tukey IQR + MAD**. | `data/raw/data_bps_sumut_2016_2025_long.csv` | `data/cleaned/provinsi_sumut.csv`, `kabupaten_kota.csv`, `sektor_lapangan_usaha.csv` |
| [`03_data_processing.ipynb`](./03_data_processing.ipynb) | **Week 4, 5, 11**: Data Transform, Processing & Forecast-as-Columns | Kode lengkap transform & processing: integrasi `34` wilayah (`2016-2025`), imputasi rasio (`0` null), pivot `17` sektor & agregat `Primer/Sekunder/Tersier`, `log1p`, `Z-Score`, `Min-Max`, diskritisasi, backtest `OLS` vs `WMA-3` vs `Rata-rata 3`, `K-Means`, & klasifikasi risiko ML dengan **prediksi sebagai KOLOM**. | `data/cleaned/*.csv` | **1 CSV Final**: `data/processed/dataset_ekonomi_sumut_final.csv` (`340 x 129`) |
| [`04_statistical_analytics_and_pca.ipynb`](./04_statistical_analytics_and_pca.ipynb) | **Week 6**: Statistical Analytics & PCA | Matriks korelasi Pearson, uji signifikansi Student's $t$-test ($p$-value), heatmap korelasi, serta Principal Component Analysis (Scree plot & Biplot 2D). | `data/processed/dataset_ekonomi_sumut_final.csv` | Matriks Korelasi, Heatmap & Biplot PCA |
| [`05_ml_clustering_and_forecasting.ipynb`](./05_ml_clustering_and_forecasting.ipynb) | **Week 6, 12**: ML Clustering, OLS & Supervised Classification | Klasterisasi K-Means ($K=3$) + Silhouette Score, lintasan regresi OLS, komparasi 4 algoritma klasifikasi risiko (Random Forest, HistGB, Logistic Regression, Soft Voting Ensemble), serta Feature Importance. | `data/processed/dataset_ekonomi_sumut_final.csv` | Model Klaster, Proyeksi & Evaluasi ML |

---

## Urutan Eksekusi
1. Jalankan notebook berurutan mulai dari `01` hingga `05` di folder `notebooks/`.
2. Notebook `02` menghasilkan 3 CSV bersih di `data/cleaned/`, dan notebook `03` menggabungkannya menjadi **1 CSV final** `data/processed/dataset_ekonomi_sumut_final.csv` untuk langsung dipakai di notebook `04`, `05`, maupun `app/ml`.
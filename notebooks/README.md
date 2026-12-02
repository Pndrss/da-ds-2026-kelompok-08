# Interactive Jupyter Notebooks - DASI-DALIS

Kumpulan berkas *interactive Jupyter Notebooks* yang mendokumentasikan siklus analitik data secara bertahap dan terintegrasi dengan teori perkuliahan Data Analytics & Data Science:

| Notebook | Topik Perkuliahan | Deskripsi | Input Utama | Output Kunci |
|---|---|---|---|---|
| [`01_data_extraction_and_etl.ipynb`](./01_data_extraction_and_etl.ipynb) | **Week 2**: Data Collection | Ekstraksi 7 indikator makroekonomi BPS, WebAPI harvesting (34 domain), scraping publikasi PDF resmi, dan penyusunan struktur schema mentah. | BPS WebAPI & Publikasi BPS | `data_bps_sumut.csv` |
| [`02_data_processing_and_eda.ipynb`](./02_data_processing_and_eda.ipynb) | **Week 3, 4**: Preprocessing & Outlier Audit | Audit missing values, deteksi duplikasi kunci, analisis distribusi leptokurtik (heavy-tailed), serta deteksi outlier spasial IQR & Z-Score. | `data_bps_sumut.csv` | Profil Kualitas & Rekomendasi Pembersihan |
| [`03_ipynb_cleaning_and_EDA.ipynb`](./03_ipynb_cleaning_and_EDA.ipynb) | **Week 5, 11**: Data Cleaning, Time-Series & Storytelling | Pembersihan deterministik, rekonstruksi panel wide (33 wilayah × 5 tahun), validasi silang pertumbuhan PDRB ADHK, backtest peramalan Naive vs MA-3, skor risiko perlambatan (0–3), dan 5 visualisasi EDA komparatif. | `data_bps_sumut.csv` | `dataset_ekonomi_sumut_final.csv` (198 baris) & Gambar 2.1–2.5 |
| [`04_statistical_analytics_and_pca.ipynb`](./04_statistical_analytics_and_pca.ipynb) | **Week 6**: Multivariate Correlation & PCA | Matriks korelasi Pearson $7 \times 7$, uji signifikansi Student's $t$-test ($p < 0.05$), serta reduksi dimensi Principal Component Analysis (PCA Scree plot & Biplot 2D; 84.4% variansi). | `dataset_ekonomi_sumut_final.csv` | Matriks Korelasi, Heatmap & Biplot PCA |
| [`05_ml_clustering_and_forecasting.ipynb`](./05_ml_clustering_and_forecasting.ipynb) | **Week 6, 12**: ML Modeling & Risk Classification | Klasterisasi K-Means ($K=3$) dievaluasi dengan Silhouette Score, lintasan regresi linier OLS, serta klasifikasi risiko terarah (Random Forest vs Logistic Regression vs Decision Tree; target Recall $\ge 70\%$). | `dataset_ekonomi_sumut_final.csv` | Model Klaster, Proyeksi OLS & Model Prediksi Risiko |

---

## Urutan Eksekusi
1. Pastikan file `data_bps_sumut.csv` tersedia di folder ini atau di `../data/raw/`.
2. Jalankan notebook secara berurutan mulai dari `01` hingga `05`.
3. Notebook `03_ipynb_cleaning_and_EDA.ipynb` akan menghasilkan file final `dataset_ekonomi_sumut_final.csv` yang digunakan sebagai sumber data tunggal oleh modul `04`, `05`, FastAPI (`app/ml`), Go Gateway (`app/backend`), dan React (`app/frontend`).

## Menjalankan Notebook
```bash
jupyter notebook
```
Buka salah satu berkas `.ipynb` melalui antarmuka Jupyter.
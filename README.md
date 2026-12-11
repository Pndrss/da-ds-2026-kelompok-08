# DASI-DALIS: Dashboard Analisis dan Sinkronisasi Indikator Sektor Ekonomi Sumatera Utara

[![Python Version](https://img.shields.io/badge/Python-3.12+-3776AB?style=flat&logo=python)](https://python.org)
[![Go Version](https://img.shields.io/badge/Go-1.22+-00ADD8?style=flat&logo=go)](https://golang.org)
[![React Version](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)](https://react.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?style=flat&logo=fastapi)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat&logo=docker)](https://docker.com)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Kelompok 08 — Semester 5**  
**Mata Kuliah:** Data Analytics & Data Science  
**Institusi:** Institut Teknologi Del, Laguboti  
**Dosen Pengampu:** Oppir Hutapea, S.Tr.Kom., M.Kom

### Anggota Kelompok & Peran
- **Markus Y.S. Saragi** (NIM 41424044) — *Project Manager & ML Engineer*
- **Chantique A.S. Nababan** (NIM 41424018) — *Data Engineer*
- **Rahel H. Pardede** (NIM 41424065) — *Data Analyst*
- **Tristan P. Pasaribu** (NIM 41424014) — *App / Deployment Engineer*

---

## 1. Pendahuluan Proyek

**DASI-DALIS** adalah platform analitik regional untuk pembersihan data BPS, pemodelan statistik & *Machine Learning* tanpa *target leakage*, gudang data dimensional (*Star Schema*), serta aplikasi web pemantau indikator makroekonomi dan struktur **17 sektor lapangan usaha** bagi **33 Kabupaten/Kota di Provinsi Sumatera Utara** (**2016–2025 Aktual** + **Proyeksi 2026**).

Platform ini membantu memetakan disparitas antarwilayah (Koridor Pantai Timur, Dataran Tinggi, Pantai Barat, dan Kepulauan Nias) melalui:
- Filter deret waktu & proyeksi **Line Chart**: rentang `Max (2016–2026)`, `3Yrs (2023–2026)`, dan `Pilih Periode (Dari–Sampai)`.
- **Inspektor 33 Wilayah**: rincian PDRB ADHK/ADHB, struktur Primer/Sekunder/Tersier, **17 Sektor (`A–RSTU`)**, status ML 2026, serta ekspor **CSV** melalui klik baris wilayah.
- **Model Risiko & Simulator What-If**: klasifikasi *Berisiko Melambat* vs *Tumbuh Resilien* pada 16 fitur (makro + *lag* sektor) dengan evaluasi *Time-Based Split*.

---

## 2. Struktur Repositori Terpadu

```text
da-ds-2026-kelompok-08-finalissimo/
├── app/                        # Aplikasi Web Terpadu (Frontend, Backend, ML)
│   ├── frontend/               # React 19 + Vite + Chart.js (IBM Plex Editorial UI)
│   ├── backend/                # API Gateway & Reverse Proxy (Go 1.22+)
│   ├── ml/                     # FastAPI Microservice, EkonomiService & Unit Tests
│   └── docker-compose.yml      # Orkestrasi multi-container
├── data/
│   ├── raw/                    # Data mentah long BPS (data_bps_sumut_2016_2025_long.csv: 25.117 x 15)
│   ├── cleaned/                # 3 CSV bersih hasil pemisahan (provinsi_sumut, kabupaten_kota, sektor_lapangan_usaha)
│   └── processed/              # 1 CSV final: dataset_ekonomi_sumut_final.csv (340 x 129)
├── docs/                       # API, ARCHITECTURE, DEVELOPMENT, ML_MODELING
├── etl/                        # Pipeline ETL & validasi integritas data BPS
├── models/                     # Pemodelan mandiri + supervised_classification.py & metrics_summary.json
├── notebooks/                  # Pipeline Notebook End-to-End Berurutan (01..05)
│   ├── 01_data_extraction_and_etl.ipynb        # Modul 1: Normalisasi konservatif & audit 25.117 baris mentah
│   ├── 02_ipynb_cleaning_and_EDA.ipynb         # Modul 2: Cleaning 11 tahap, pemisahan 3 CSV & audit outlier IQR/MAD
│   ├── 03_data_processing.ipynb                # Modul 3: Transformasi, processing, 129 fitur & prediksi sbg kolom (340 x 129)
│   ├── 04_statistical_analytics_and_pca.ipynb  # Modul 4: Korelasi Pearson, p-value & dekomposisi PCA (91.04%)
│   └── 05_ml_clustering_and_forecasting.ipynb  # Modul 5: K-Means (K=3), OLS/WMA-3 & benchmark ML tanpa leakage
├── paper/                      # Naskah paper akademik (IMRaD)
├── reports/weekly/             # Laporan kemajuan mingguan
├── warehouse/                  # Star Schema SQLite & SQL DDL
└── README.md
```

---

## 3. Keselarasan Metodologi & Fitur Sistem

| Modul | Metodologi | Implementasi di DASI-DALIS |
|---|---|---|
| **Pembersihan & ETL** | `etl/` & Notebook `01`–`03` | Konsolidasi `25.117` baris sumber BPS menjadi 3 CSV bersih (`data/cleaned/`) lalu panel final `340 baris × 129 kolom` (`34 Wilayah × 2016–2025 Aktual`, proyeksi 2026 sebagai kolom), menjaga pemisahan seri IPM LF SP2020 (2020–2025) & SP2010 (2016–2019). |
| **Dimensional Warehouse** | Kimball Star Schema (OLAP) | `DataWarehouseExplorer`: `fact_ekonomi_wilayah` (`340 baris`, `129 atribut`), `dim_wilayah` (`34`), `dim_waktu` (`10` tahun `2016–2025`), dan `dim_indikator` (`7`). |
| **Descriptive & Spatial EDA** | Pemusatan, Dispersi & IQR | `DescriptiveSpatial` & `DataStorytelling`: mempertahankan outlier struktural Kepulauan Nias (e.g. Nias Barat kemiskinan `22.68%` pada 2025) sebagai prioritas kebijakan nyata. |
| **Supervised ML (Zero Leakage)** | Time-Based Split & Regularisasi | `MachineLearningStudio` & `supervised_classification.py`: membandingkan **Random Forest**, **HistGradientBoosting**, **Logistic Regression**, dan **Soft Voting Ensemble** (`RISK_THRESHOLD = 0.43`) pada 16 fitur tanpa *target leakage* (`prov_lpe_lag1`). |
| **Benchmarking & Prioritas** | Multi-Indicator & 17 Sektor | `Perbandingan`, `PrioritasSektor`, & `RegionQuickModal` (`Ctrl+K`): gap terhadap benchmark provinsi, komposisi Primer/Sekunder/Tersier, rincian 17 sektor `A–RSTU`, serta ekspor CSV. |

---

## 4. Ringkasan Performa Model & Dataset Terbaru

Berdasarkan evaluasi pada panel [dataset_ekonomi_sumut_final.csv](data/processed/dataset_ekonomi_sumut_final.csv) (`340 × 129`) serta [metrics_summary.json](models/metrics_summary.json):

- **Forecasting 2026**: Backtest Walk-Forward (2019–2025, `n=231`) memilih **`WMA-3`** (MAE `1.5184 pp`, proyeksi kab/kota 2026 rata-rata `4.36%`, provinsi `4.78%`) vs **Rata-rata 3 Tahun** (`1.6242 pp`) dan **OLS Linear Regression** (`2.2184 pp`; proyeksi provinsi `3.53%`, slope `-0.104%/tahun`).
- **K-Means Clustering (K=3, 2025, 5 Fitur)**: *Silhouette Score* **`0.4557`**, *DBI* `0.7246`, *Inertia* `70.42` (`Tinggi`: `2` wilayah, `Menengah`: `26` wilayah, `Rendah / Berisiko`: `5` wilayah).
- **PCA (Principal Component Analysis)**: `3` komponen utama menjelaskan **`91.04%`** total variansi (`PC1 56.75%`, `PC2 21.48%`, `PC3 12.81%`).
- **Klasifikasi Risiko Perlambatan (`Time-Based Split`: Train 2017–2023 `n=264` / Test 2024–2025 `n=66`, `total=330` sampel, 16 Fitur Bebas Leakage)**:
  - **Random Forest (Regularized)**: Train `84.5%` · **Test `78.8%`** · Gap `+5.7 pp` · 5-Fold CV `78.2%` · Recall Berisiko **`73.1%`** · Macro-F1 **`0.7779`**
  - **HistGradientBoosting (Regularized)**: Train `85.2%` · **Test `75.8%`** · Gap `+9.5 pp` · 5-Fold CV `76.1%` · Recall `69.2%` · Macro-F1 `0.7462`
  - **Soft Voting Ensemble (RF+HGB+LR)**: Train `82.2%` · **Test `69.7%`** · Gap `+12.5 pp` · 5-Fold CV `77.3%` · Recall Berisiko **`88.5%`** · Macro-F1 `0.6970`
  - **Logistic Regression (Baseline)**: Train `78.4%` · **Test `59.1%`** · Gap `+19.3 pp` · 5-Fold CV `76.1%` · Recall **`96.2%`** · Macro-F1 `0.5792`
- **Proyeksi Risiko 2026 (Random Forest)**: `16` Kabupaten/Kota **Tumbuh Resilien** dan `17` Kabupaten/Kota **Berisiko Melambat**.

---

## 5. Cara Menjalankan Sistem

### A. Menggunakan Docker Compose
```bash
docker compose -f app/docker-compose.yml up --build
```
Layanan yang aktif:
- **Frontend Web (React + Vite/Nginx)**: [http://localhost:3000](http://localhost:3000)
- **Backend API Gateway (Go 1.22)**: [http://localhost:8080](http://localhost:8080)
- **ML Microservice Docs (Swagger UI)**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **PostgreSQL 16**: `localhost:5432` (db: `dasi_dalis`)

### B. Menjalankan Komponen Secara Lokal (Manual)
1. **Latih & Evaluasi Model ML**:
   ```bash
   python models/train_and_evaluate.py
   python -m pytest app/ml/tests/test_models.py -v
   ```
2. **ML Service (FastAPI)**:
   ```bash
   cd app/ml
   pip install -r requirements.txt
   uvicorn src.main:app --port 8000 --reload
   ```
3. **Backend Go Gateway**:
   ```bash
   cd app/backend
   go run cmd/server/main.go
   ```
4. **Frontend React**:
   ```bash
   cd app/frontend
   npm install
   npm run dev
   ```

---

## 6. Anggota Kelompok & Kontribusi Teknis

| Nama Mahasiswa | NIM | Peran Utama | Tanggung Jawab Teknis |
|---|---|---|---|
| **Markus Y.S. Saragi** | 41424044 | **Project Manager & ML Engineer** | Koordinasi proyek, pemodelan OLS/WMA-3, K-Means, PCA, serta penyusunan klasifikasi risiko teregularisasi tanpa *target leakage*. |
| **Chantique A.S. Nababan** | 41424018 | **Data Engineer** | Akuisisi & pembersihan data BPS (`etl/clean_dataset.py` & notebook `01`–`03`), rekayasa `129` atribut & `17` sektor (`340 × 129`), serta desain skema *Data Warehouse*. |
| **Rahel H. Pardede** | 41424065 | **Data Analyst** | *Exploratory Data Analysis*, korelasi Pearson, analisis disparitas spasial Kepulauan Nias, serta perumusan rekomendasi kebijakan OPD. |
| **Tristan P. Pasaribu** | 41424014 | **App / Deployment Engineer** | Antarmuka web React 19 (`Dashboard`, filter periode grafik, `RegionQuickModal`), API Gateway Go & FastAPI, Docker, dan verifikasi sistem. |
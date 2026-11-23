# DASI-DALIS: Dashboard Analisis dan Sinkronisasi Indikator - Sektor Ekonomi Sumatera Utara

[![Python Version](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat&logo=python)](https://python.org)
[![Go Version](https://img.shields.io/badge/Go-1.22+-00ADD8?style=flat&logo=go)](https://golang.org)
[![React Version](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)](https://react.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?style=flat&logo=fastapi)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat&logo=docker)](https://docker.com)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Kelompok 08 — Semester 5**  
**Mata Kuliah:** Data Analytics & Data Science  
**Institusi:** Institut Teknologi Del, Laguboti  
**Dosen Pengampu:** Oppir Hutapea, M.Kom  

### Anggota Kelompok & Peran
- **Markus Y.S. Saragi** (NIM 41424044) — *Project Manager & ML Engineer*
- **Chantique A.S. Nababan** (NIM 41424018) — *Data Engineer*
- **Rahel H. Pardede** (NIM 41424065) — *Data Analyst*
- **Tristan P. Pasaribu** (NIM 41424014) — *App / Deployment Engineer*  

---
## 1. Deskripsi Proyek

**DASI-DALIS** adalah platform analitik terintegrasi untuk ekstraksi data, pemodelan statistik & *Machine Learning*, penyimpanan gudang data dimensional (*Data Warehouse*), serta visualisasi interaktif indikator makroekonomi bagi **33 Kabupaten/Kota di Provinsi Sumatera Utara**.

Platform ini dirancang untuk menjawab tantangan disparitas ekonomi antarwilayah (Pantai Timur, Dataran Tinggi, dan Kepulauan Nias) dengan menyediakan instrumen identifikasi **Sektor Prioritas Pembangunan (Intervensi vs Pemeliharaan)** dan **Analisis Tren Pertumbuhan Ekonomi** berbasis bukti (*evidence-based decision making*).

---
## 2. Struktur Repositori
```
da-ds-2026-kelompok-08/
├── app/                        # Lapisan Aplikasi (Frontend, Backend, ML)
│   ├── frontend/               # Dashboard Antarmuka (React 19 + Vite + Chart.js)
│   ├── backend/                # API Gateway & Reverse Proxy (Golang Go 1.22+)
│   ├── ml/                     # ML Microservice & Analytics API (Python FastAPI)
│   ├── docker-compose.yml      # Orkestrasi multi-container 1x perintah
│   └── README.md
├── data/                       # Penyimpanan Dataset
│   ├── processed/              # Dataset bersih final (dataset_ekonomi_sumut_final.csv)
│   ├── raw/                    # Berkas sumber data mentah
│   └── README.md               # Kamus data, definisi indikator, & metadata BPS
├── docs/                       # Dokumentasi Teknis Sistem
│   ├── API.md                  # Spesifikasi endpoint RESTful API Gateway & ML
│   ├── ARCHITECTURE.md         # Arsitektur sistem 3-tier, jaringan, dan alur data
│   ├── DEVELOPMENT.md          # Panduan instalasi dan pengembangan lokal
│   └── ML_MODELING.md          # Formulasi matematis & metodologi Machine Learning
├── etl/                        # Pipeline Ekstraksi Data BPS (Scraping & Ingestion)
│   ├── bps_client.py           # Klien HTTP ekstraktor BPS
│   ├── bps_transform.py        # Pembersihan data dan transformasi format
│   ├── bps_fallback.py         # Generator data cadangan tahan-gagal
│   ├── pipeline.py             # Orkestrator pipeline ETL terotomasi
│   ├── validate_dataset.py     # Pengujian integritas dan validasi data
│   └── README.md
├── models/                     # Modul Pemodelan Machine Learning Mandiri
│   ├── prediction.py           # Regresi Linier OLS & Weighted Moving Average (WMA-3)
│   ├── classification.py       # K-Means Clustering (K=3) & Trend Trajectory Classifier
│   ├── factor_analysis.py      # Principal Component Analysis (PCA) & Korelasi Pearson
│   ├── priority.py             # Model Penilaian Prioritas Kesenjangan Regional
│   ├── train_and_evaluate.py   # Skrip pelatihan & evaluasi performa model mandiri
│   └── README.md
├── notebooks/                  # Interactive Jupyter Notebooks (Eksperimen Data Science)
│   ├── 01_data_extraction_and_etl.ipynb       # Ekstraksi BPS & Pembentukan Dataset
│   ├── 02_data_processing_and_eda.ipynb       # Pembersihan, Imputasi & Outlier EDA
│   ├── 03_statistical_analytics_and_pca.ipynb # Korelasi Statistik, Uji Signifikansi & PCA
│   ├── 04_ml_clustering_and_forecasting.ipynb # K-Means, Regresi OLS & Prioritas Sektor
│   └── README.md
├── paper/                      # Naskah Artikel Ilmiah / Laporan Akademik
│   └── DASI-DALIS_Research_Paper.md # Naskah paper akademik lengkap (Format IMRaD)
├── refference/                 # Berkas Referensi Asli & Teori Perkuliahan
│   ├── DASI-DALIS/             # Repositori referensi kode awal
│   └── theories/               # Modul materi perkuliahan W1 s.d. W6 (PDF)
├── reports/                    # Laporan Kemajuan Proyek Mingguan
│   └── weekly/                 # Laporan mingguan lengkap (minggu-01.md s.d. minggu-14.md)
├── warehouse/                  # Gudang Data Relasional (Star Schema OLAP)
│   ├── schema.sql              # DDL Skema Bintang (Fact & Dimension Tables)
│   ├── build_warehouse.py      # ETL Loader otomatis membangun SQLite Warehouse
│   ├── warehouse.sqlite        # Basis data analitik siap pakai
│   └── README.md               # Dokumentasi Star Schema & Kueri OLAP
└── README.md                   # Dokumentasi Utama Repositori
```
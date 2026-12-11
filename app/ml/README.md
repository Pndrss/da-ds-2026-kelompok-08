# Machine Learning Modeling Service (FastAPI)

Layanan microservice Machine Learning dan pemrosesan data analitik ekonomi untuk proyek **DASI-DALIS**. Layanan ini dibangun dengan Python 3.11, FastAPI, Scikit-Learn, SciPy, dan Pandas.

---
## Fitur Utama

1. **Prediksi Tren (Forecasting)**:
   - Model **Scikit-Learn Linear Regression** untuk memproyeksikan laju pertumbuhan ekonomi riil dan indikator ke tahun-tahun mendatang (2026+).
   - Model **Weighted Moving Average (3 Tahun)** sesuai standar metodologi acuan BPS.
   - Perhitungan metrik evaluasi model: R2 score dan Mean Squared Error (MSE).

2. **Klasterisasi Wilayah (Clustering & Profiling)**:
   - Algoritma **K-Means Clustering** multi-dimensi (PDRB ADHK, IPM, Kemiskinan, TPT, TPAK).
   - Standardisasi otomatis dengan `StandardScaler`.
   - Klasifikasi profil wilayah: *Tinggi*, *Menengah*, dan *Rendah/Berisiko*.
   - Evaluasi kualitas klaster dengan **Silhouette Score** dan **Inertia**.

3. **Analisis Faktor (Dimensionality Reduction & Correlation)**:
   - **Principal Component Analysis (PCA)** untuk mengidentifikasi komponen variansi utama makroekonomi.
   - Matriks korelasi Pearson dan uji signifikansi statistik (*p-value* dua arah via `scipy.stats.pearsonr`).

4. **Penilaian Prioritas Sektor**:
   - Analisis kesenjangan (*gap analysis*) terhadap tolok ukur rata-rata Provinsi Sumatera Utara.
   - Klasifikasi sektor: *Perlu Ditingkatkan* vs *Pertahankan*.

5. **Engine Pembersihan Data Interaktif**:
   - Manajemen sesi pembersihan data (hapus duplikat, tangani missing values, hapus/ganti nama kolom, ubah tipe data).
   - Ekspor hasil pembersihan ke CSV atau Excel.

---
## Struktur Direktori

```
ml/
├── Dockerfile                  # Container definition (Python 3.11-slim)
├── requirements.txt            # Python dependencies
├── README.md                   # Dokumentasi service
├── src/
│   ├── __init__.py
│   ├── main.py                 # FastAPI application & lifecycle
│   ├── config.py               # Konfigurasi & dataset locator
│   ├── models/                 # Algoritma & model ML
│   │   ├── __init__.py
│   │   ├── prediction.py       # Linear regression & moving average
│   │   ├── classification.py   # KMeans & trajectory classifier
│   │   ├── factor_analysis.py  # PCA & Pearson correlation
│   │   └── priority.py         # Priority gap scoring
│   ├── services/
│   │   ├── __init__.py
│   │   ├── ekonomi_service.py  # Service analitik ekonomi
│   │   └── data_cleaner.py     # Engine cleaning data
│   └── routes/
│       ├── __init__.py
│       ├── ekonomi.py          # Endpoint analisis ekonomi
│       ├── ml_routes.py        # Endpoint khusus model ML
│       └── cleaning.py         # Endpoint manipulasi & cleaning file
└── tests/
    └── test_models.py          # Unit test model
```

---
## Menjalankan Service

### Menggunakan Docker (Direkomendasikan)
Service ini berjalan otomatis bersama Backend Go dan Frontend React melalui Docker Compose:
```bash
docker compose up ml
```

### Menjalankan Secara Lokal (Development)
```bash
cd ml
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
uvicorn src.main:app --reload --port 8000
```

Dokumentasi OpenAPI / Swagger UI interaktif dapat diakses di:
`http://localhost:8000/docs`
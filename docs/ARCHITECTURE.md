# Architecture Documentation - DASI-DALIS

Dokumentasi arsitektur sistem **DASI-DALIS** (*Dashboard Analisis Data Lintas Sektor* Provinsi Sumatera Utara). Dokumen ini merinci rancangan microservice, topologi kontainer, alur data, dan keputusan desain teknis.

---
## 1. Ikhtisar Arsitektur Microservice

DASI-DALIS menggunakan pola **Microservices Architecture** yang memisahkan tanggung jawab visualisasi (*Presentation Layer*), orkestrasi & gateway (*API Gateway Layer*), komputasi model analitik (*Machine Learning Layer*), serta ekstraksi data (*Data Pipeline Layer*).

```mermaid
flowchart TD
    User["Pengguna (Browser / Client)"]

    subgraph DockerEnv["Docker Compose Environment"]
        subgraph FE_Layer["Presentation Layer (Port 3000)"]
            Nginx["Nginx Reverse Proxy & Static Server"]
            ReactApp["React 19 SPA (Vite)"]
            Nginx --- ReactApp
        end

        subgraph BE_Layer["API Gateway Layer (Port 8080)"]
            GoBackend["Go 1.22+ API Gateway"]
            Middleware["CORS, Logger, Recovery"]
            GoBackend --- Middleware
            FileUploads["Native Uploads Storage (/app/uploads)"]
            GoBackend --- FileUploads
        end

        subgraph ML_Layer["Analytics & ML Layer (Port 8000)"]
            FastAPI["FastAPI Python 3.11"]
            ScikitLearn["Scikit-Learn Models (Regression, KMeans, PCA)"]
            DataCleaner["Pandas Data Cleaner Engine"]
            FastAPI --- ScikitLearn
            FastAPI --- DataCleaner
        end

        subgraph Storage_Layer["Data & Shared Volumes"]
            DataVol["data/ (dataset_ekonomi_sumut_final.csv)"]
        end

        subgraph Tool_Layer["Data Scraper Layer (On-Demand)"]
            Scrapper["BPS Scrapper Pipeline"]
        end
    end

    User -->|HTTP GET :3000| Nginx
    Nginx -->|Proxy /api/* to :8080| GoBackend
    GoBackend -->|Proxy /api/ekonomi/*, /api/ml/*, /api/data/* to :8000| FastAPI
    FastAPI -->|Read| DataVol
    Scrapper -->|Extract & Export| DataVol
```

---
## 2. Komponen Sistem

### 2.1. Presentation Layer (`frontend/`)
- **Teknologi**: React 19, Vite 6, Chart.js 4, React-Chartjs-2.
- **Server Produksi**: Nginx 1.27 Alpine.
- **Tanggung Jawab**:
  - Menyajikan antarmuka pengguna interaktif (7 menu analitik).
  - Menyimpan preferensi tema (*Dark / Light Mode*) pada `localStorage`.
  - Melakukan panggilan HTTP via Axios ke endpoint `/api/*`.
  - Nginx menangani *Single Page Application fallback* (`try_files $uri $uri/ /index.html;`) dan meneruskan request API ke backend secara internal.

### 2.2. API Gateway Layer (`backend/`)
- **Teknologi**: Golang 1.22+ (menggunakan pustaka standar `net/http` dan `httputil.ReverseProxy`).
- **Tanggung Jawab**:
  - Berperan sebagai pintu gerbang (*single point of entry*) untuk seluruh panggilan API.
  - *Smart Reverse Proxy* ke layanan Python ML dengan preservasi header (`X-Forwarded-For`, `X-Forwarded-Host`).
  - Penanganan file upload langsung (*multipart/form-data*) dengan pembatasan ukuran 50MB dan validasi ekstensi (`.csv`, `.xlsx`).
  - Middleware performa tinggi: CORS, pencatatan log latensi request terstruktur, dan *panic recovery*.
  - *Graceful shutdown* saat menerima sinyal sistem `SIGINT` / `SIGTERM`.

### 2.3. Analytics & Machine Learning Layer (`ml/`)
- **Teknologi**: Python 3.11, FastAPI, Uvicorn, Scikit-Learn, SciPy, Pandas, NumPy.
- **Tanggung Jawab**:
  - Komputasi statistik deskriptif dan analitik makroekonomi Kabupaten/Kota.
  - Proyeksi tren ekonomi multi-tahun dengan **Linear Regression** dan **Weighted Moving Average**.
  - Klasterisasi profil ekonomi wilayah menggunakan **K-Means Clustering** ($K=3$) dan penghitungan *Silhouette Score*.
  - Ekstraksi faktor variansi menggunakan **Principal Component Analysis (PCA)**.
  - Analisis korelasi Pearson beserta uji signifikansi nilai $p$ (*p-value* dua arah).
  - Penilaian prioritas pembangunan wilayah melalui *benchmark gap analysis* terhadap capaian Provinsi.
  - *Interactive Data Cleaning Engine* untuk pra-pemrosesan dataset eksternal.

### 2.4. Data Storage & Persistence Layer (`data/`)
- **Penyimpanan**:
  - `data/raw/`: Arsip data mentah hasil unduhan/scraping.
  - `data/processed/`: Dataset final terverifikasi (`dataset_ekonomi_sumut_final.csv`).
- Dimount ke kontainer `ml` sebagai volume *read-only* demi menjaga integritas data acuan.

### 2.5. Scraper Pipeline (`scrapping/`)
- **Teknologi**: Python 3.11, Requests, OpenPyXL.
- Pipeline ETL khusus untuk mengekstrak data indikator statistik resmi dari WebAPI BPS Sumut dan publikasi digital (PDF/SIMDASI) tanpa interpolasi data.

---
## 3. Alur Komunikasi Request (Lifecycle)

```mermaid
sequenceDiagram
    autonumber
    actor User as Pengguna (Browser)
    participant Nginx as Frontend (Nginx:3000)
    participant Go as Backend Gateway (Go:8080)
    participant ML as ML Service (FastAPI:8000)
    participant Data as Dataset CSV / Models

    User->>Nginx: Buka http://localhost:3000
    Nginx-->>User: Mengirimkan aset HTML/JS/CSS (React App)
    User->>Nginx: GET /api/ekonomi/overview
    Nginx->>Go: Proxy pass http://backend:8080/api/ekonomi/overview
    Go->>Go: Middleware (Logger, CORS, Recovery)
    Go->>ML: Reverse Proxy http://ml:8000/api/ekonomi/overview
    ML->>Data: Membaca cache data & model
    Data-->>ML: Data indikator ekonomi 33 Kab/Kota
    ML-->>Go: 200 OK (JSON Payload)
    Go-->>Nginx: 200 OK (JSON Payload)
    Nginx-->>User: Render visualisasi Chart & Kartu Statistik
```

---
## 4. Keamanan & Keandalan (Reliability)

1. **Isolasi Jaringan**: Kontainer berkomunikasi di dalam bridge network internal Docker (`dasi-network`). Port `8000` (ML) dan `8080` (Go) tetap diekspos untuk kemudahan debugging lokal, namun akses produksi utama cukup melalui port `3000` (Frontend).
2. **Healthcheck Bertingkat**:
   - Kontainer `backend` hanya akan aktif setelah kontainer `ml` dinyatakan healthy.
   - Kontainer `frontend` hanya akan aktif setelah kontainer `backend` dinyatakan healthy.
3. **Resilience & Fault Tolerance**:
   - Jika layanan ML sedang memuat dataset, Go Reverse Proxy mengembalikan respon `502 Bad Gateway` terformat JSON yang informatif tanpa menyebabkan server crash.
   - Panic pada runtime Go ditangkap oleh recovery middleware dan menghasilkan respon `500 Internal Server Error`.
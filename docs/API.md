# API Reference - DASI-DALIS

Dokumentasi lengkap REST API **DASI-DALIS**. Seluruh endpoint dapat diakses melalui Backend Go Gateway di port `8080` (atau melalui proxy Frontend di port `3000`). Dokumentasi interaktif Swagger UI juga tersedia di `http://localhost:8000/docs`.

---
## 1. Health & Gateway Endpoints

### 1.1. Health Check
- **URL**: `/health` atau `/api/health`
- **Method**: `GET`
- **Deskripsi**: Memeriksa status kesehatan gateway Go dan konektivitas upstream ke Python ML service.
- **Respon Sukses (200 OK)**:
```json
{
  "status": "healthy",
  "service": "backend-go",
  "version": "2.0.0",
  "uptime": "15m24s",
  "ml_service_url": "http://ml:8000",
  "ml_service_healthy": true
}
```

---
## 2. Ekonomi Endpoints (/api/ekonomi/*)

### 2.1. Daftar Wilayah
- **URL**: `/api/ekonomi/wilayah`
- **Method**: `GET`
- **Deskripsi**: Mengambil seluruh daftar kode dan nama wilayah (33 Kabupaten/Kota + 1 Provinsi).
- **Contoh Respon**:
```json
[
  {
    "kode_wilayah": 1201,
    "nama_wilayah": "Nias",
    "tingkat_wilayah": "Kabupaten/Kota"
  },
  {
    "kode_wilayah": 1271,
    "nama_wilayah": "Medan",
    "tingkat_wilayah": "Kabupaten/Kota"
  }
]
```

### 2.2. Overview Dashboard
- **URL**: `/api/ekonomi/overview`
- **Method**: `GET`
- **Deskripsi**: Ringkasan indikator agregat makroekonomi untuk dashboard utama.
- **Contoh Respon**:
```json
{
  "jumlah_wilayah": 33,
  "tahun_terbaru": 2024,
  "tahun_prediksi": 2026,
  "rata_rata_indikator": {
    "pertumbuhan": 4.56,
    "pdrb_adhk": 18240.5,
    "pdrb_perkapita_adhk": 42100.8,
    "ipm_lf": 72.85,
    "kemiskinan": 9.12,
    "tpt": 4.88,
    "tpak": 68.45
  },
  "distribusi_risiko": {
    "Rendah": 18,
    "Sedang": 11,
    "Tinggi": 4
  },
  "top_pertumbuhan": [
    { "nama_wilayah": "Deli Serdang", "pertumbuhan": 5.82 }
  ],
  "bottom_pertumbuhan": [
    { "nama_wilayah": "Nias Barat", "pertumbuhan": 3.12 }
  ],
  "pertumbuhan_tahunan": [
    { "tahun": 2021, "pertumbuhan": 2.61 },
    { "tahun": 2024, "pertumbuhan": 4.56 }
  ]
}
```

### 2.3. Analisis Tren
- **URL**: `/api/ekonomi/tren`
- **Method**: `GET`
- **Query Params**:
  - `indikator` *(string, default: `pertumbuhan`)*: Pilihan: `pertumbuhan`, `pdrb_adhk`, `pdrb_perkapita_adhk`, `ipm_lf`, `kemiskinan`, `tpt`, `tpak`.
  - `kode_wilayah` *(int, opsional)*: Filter berdasarkan kode wilayah tertentu.
- **Contoh Respon**:
```json
{
  "indikator": "pertumbuhan",
  "label": "Pertumbuhan Ekonomi",
  "wilayah": [
    {
      "kode_wilayah": 1201,
      "nama_wilayah": "Nias",
      "tingkat_wilayah": "Kabupaten/Kota",
      "rata_rata_perubahan": 0.56,
      "arah_tren": "Meningkat",
      "data": [
        { "tahun": 2021, "nilai": 2.21 },
        { "tahun": 2022, "nilai": 3.06 },
        { "tahun": 2023, "nilai": 3.82 },
        { "tahun": 2024, "nilai": 3.89 }
      ]
    }
  ]
}
```

### 2.4. Prediksi 2026
- **URL**: `/api/ekonomi/prediksi`
- **Method**: `GET`
- **Deskripsi**: Proyeksi pertumbuhan ekonomi 2026 dengan estimasi risiko.
- **Contoh Respon**:
```json
{
  "tahun_prediksi": 2026,
  "model": "wma3 (Walk-Forward MAE 1.518 pp)",
  "statistik": {
    "rata_rata": 4.36,
    "median": 4.59,
    "minimum": 3.03,
    "maksimum": 5.26
  },
  "data": [
    {
      "kode_wilayah": 1216,
      "nama_wilayah": "Pakpak Bharat",
      "prediksi_pertumbuhan": 5.26,
      "pertumbuhan_acuan_2025": 5.47,
      "skor_risiko": 11.8,
      "kategori_risiko": "Rendah",
      "selisih": -0.21
    }
  ]
}
```

### 2.5. Klasifikasi Sektor
- **URL**: `/api/ekonomi/klasifikasi`
- **Method**: `GET`
- **Deskripsi**: Klasifikasi arah indikator per wilayah menjadi *Tumbuh*, *Stagnan*, atau *Berisiko Melambat*.

### 2.6. Faktor Pengaruh
- **URL**: `/api/ekonomi/faktor`
- **Method**: `GET`
- **Deskripsi**: Korelasi Pearson antara pertumbuhan ekonomi terhadap indikator lain beserta nilai p (*p-value*).

### 2.7. Perbandingan Wilayah
- **URL**: `/api/ekonomi/perbandingan`
- **Method**: `GET`
- **Query Params**:
  - `tahun` *(int, opsional)*: Tahun data (contoh: `2024`).
  - `wilayah` *(string, opsional)*: Daftar kode wilayah dipisah koma (contoh: `1201,1271`).

### 2.8. Sektor Prioritas
- **URL**: `/api/ekonomi/prioritas`
- **Method**: `GET`
- **Deskripsi**: Evaluasi kesenjangan indikator wilayah terhadap rata-rata Provinsi Sumatera Utara.

---
## 3. Dedicated Machine Learning Endpoints (/api/ml/*)

### 3.1. K-Means Clustering Wilayah
- **URL**: `/api/ml/cluster`
- **Method**: `POST`
- **Request Body**:
```json
{
  "features": ["pertumbuhan", "pdrb_adhk", "ipm_lf", "kemiskinan", "tpt"],
  "n_clusters": 3
}
```
- **Contoh Respon**:
```json
{
  "n_clusters": 3,
  "silhouette_score": 0.4281,
  "inertia": 45.62,
  "features_used": ["pertumbuhan", "pdrb_adhk", "ipm_lf", "kemiskinan", "tpt"],
  "cluster_summary": [
    {
      "cluster_id": 0,
      "kategori": "Tinggi",
      "jumlah_wilayah": 8,
      "rata_rata": { "pertumbuhan": 5.41, "ipm_lf": 76.5 }
    }
  ],
  "data": [...]
}
```

### 3.2. Proyeksi Runtun Waktu Scikit-Learn
- **URL**: `/api/ml/predict`
- **Method**: `POST`
- **Request Body**:
```json
{
  "indikator": "pertumbuhan",
  "future_years": [2026, 2027, 2028]
}
```
- **Contoh Respon**:
```json
{
  "indikator": "pertumbuhan",
  "label": "Pertumbuhan Ekonomi",
  "provincial_trend": {
    "future_years": [2026, 2027, 2028],
    "predicted_values": [4.82, 4.95, 5.08],
    "r2_score": 0.8842,
    "mse": 0.0412
  },
  "regional_forecasts": [...]
}
```

### 3.3. Principal Component Analysis (PCA)
- **URL**: `/api/ml/pca?n_components=3`
- **Method**: `GET`
- **Deskripsi**: Menghasilkan komponen utama variansi data sosial ekonomi.

### 3.4. Retrain Models
- **URL**: `/api/ml/train`
- **Method**: `POST`
- **Deskripsi**: Memuat ulang dataset terbaru dan melatih ulang model internal.

---
## 4. File Management & Cleaning Endpoints (/api/data/* & /api/files/*)

### 4.1. Upload File Native Gateway
- **URL**: `/api/files/upload`
- **Method**: `POST`
- **Body**: `multipart/form-data` dengan key `file`.
- **Maksimal Ukuran**: 50MB (`.csv`, `.xlsx`).

### 4.2. Upload & Inisialisasi Sesi Cleaning
- **URL**: `/api/data/upload`
- **Method**: `POST`
- **Body**: `multipart/form-data` dengan key `file`.
- **Respon**: Mengembalikan `session_id`, informasi kolom, missing values, dan preview 10 baris pertama.

### 4.3. Operasi Data Cleaning
- `POST /api/data/{session_id}/clean/duplicates`: Menghapus baris duplikat.
- `POST /api/data/{session_id}/clean/missing`: Menangani nilai kosong (`strategy`: `drop` | `mean` | `median` | `mode` | `fill`).
- `POST /api/data/{session_id}/clean/remove-columns`: Menghapus daftar kolom.
- `POST /api/data/{session_id}/clean/rename-columns`: Mengubah nama kolom.
- `GET /api/data/{session_id}/download?format=csv`: Mengunduh hasil pembersihan dalam format CSV atau Excel.
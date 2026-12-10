# Draf Bagian 2: Metodologi Data, Cleaning 11 Tahap & Arsitektur Sistem (Milestone M06–M08 / CP3)

## 3. Metodologi Penelitian dan Arsitektur Sistem

### 3.1. Sumber Data dan Pipeline Pembersihan 11 Tahap (`etl/clean_dataset.py`)
Data penelitian bersumber dari portal resmi dan publikasi elektronik BPS Provinsi Sumatera Utara (*Sumatera Utara Dalam Angka* dan *Statistik Daerah*) rentang **2016–2025** [1]. Berkas mentah `data/raw/data_bps_sumut_2016_2025_long.csv` berisi **25.117 baris × 15 kolom** dengan format memanjang (*long format*). Modul `etl/clean_dataset.py` menerapkan 11 tahap pembersihan terverifikasi:
1. **Sanitasi Teks & Entitas HTML**: Membersihkan *whitespace* ganda, karakter kontrol, dan entitas HTML (*unquoted labels*).
2. **Validasi Pemetaan Geografi 1:1**: Memetakan tepat **34 entitas wilayah** (`1200` Provinsi Sumatera Utara serta `1201–1278` untuk 33 kabupaten/kota) dan menolak baris anomali di luar cakupan.
3. **Koreksi Satuan & Skala**: Menyeragamkan satuan (misalnya koreksi label `Tahun` pada persentase kemiskinan/TPT menjadi `Persen`, dan menyamakan konversi `Juta` menjadi `Miliar` Rupiah pada seluruh seri PDRB).
4. **Pemetaan `466` Variasi Kategori menjadi 17 Sektor KBLI (`A–RSTU`)**: Menyatukan variasi penulisan label sektor BPS ke kode standar 17 lapangan usaha beserta pembagian makro **Primer (`A, B`)**, **Sekunder (`C, D, E, F`)**, dan **Tersier (`G` s.d. `RSTU`)**.
5. **Pemisahan Seri Metodologi Dual-IPM & PDRB/Kapita**: Memisahkan secara eksplisit `IPM_SP2010` (2016–2019) vs `IPM_LF_SP2020` (2020–2025) serta mendeteksi seri `pdrb_perkapita_adhk` agar tidak tertimpa nilai salah satuan.
6. **Penanganan Nol Struktural Sektor `E`**: Nilai kosong pada Sektor `E` (Pengadaan Air, Pengelolaan Sampah) di kabupaten tertentu tanpa entitas usaha terkait ditetapkan sebagai nol struktural (`0,0`) berbasis logika domain, bukan diimputasi sembarangan.
7. **Deduplikasi Berbasis Prioritas Sumber**: Jika terdapat entri ganda untuk `(kode_wilayah, tahun, indikator)`, sistem memilih baris dengan prioritas metode resmi tertinggi (*API Dinamis/Statis terverifikasi > PDF*).
8. **Pemisahan 3 Tabel Bersih (`data/cleaned/`)**: Menghasilkan `provinsi_sumut.csv` (**10 × 26**), `kabupaten_kota.csv` (**330 × 22**), dan `sektor_lapangan_usaha.csv` (**5.780 × 15**).
9. **Rekonsiliasi Penjumlahan 17 Sektor**: Memastikan $\sum_{s=A}^{RSTU} \text{PDRB}_s \approx \text{PDRB Total}$ dengan selisih absolut minimal.
10. **Flagging Pencilan Dual-Method**: Menambahkan indikator `flag_outlier_iqr` dan `flag_outlier_mad` tanpa menghapus data riil Kepulauan Nias.
11. **Verifikasi Pengujian Unit Otomatis**: Dikawal oleh `etl/tests/test_clean_dataset.py`.

### 3.2. Processing, Feature Engineering, dan Forecast-as-Columns (`etl/process_dataset.py`)
Tahap pemrosesan menggabungkan ketiga CSV bersih dari `data/cleaned/` menjadi tepat satu dataset panel akhir `data/processed/dataset_ekonomi_sumut_final.csv` (identik checksum SHA-256 dengan salinannya di `app/ml/data/`). Berbeda dengan rancangan lama yang menambahkan tahun 2026 sebagai baris baru (menyebabkan tercampurnya data aktual dan prediksi saat agregasi), skema final menggunakan paradigma **Forecast-as-Columns** sehingga total baris murni **340 baris aktual** (34 wilayah × 10 tahun) dengan **129 kolom** dan **`0` nilai kosong (`null`)**.

| Tahap Pipeline | Berkas Input / Modul | Dimensi Keluaran | Keterangan Teknis Utama |
|---|---|---|---|
| Data Mentah BPS | `data_bps_sumut_2016_2025_long.csv` | `25.117 × 15` | Format *long* gabungan 8 indikator & variasi nama sektor. |
| Data Cleaning (`11` tahap) | `etl/clean_dataset.py` | 3 CSV (`10×26`, `330×22`, `5.780×15`) | Pemisahan Provinsi, Kab/Kota, & 17 Sektor + *flagging* IQR/MAD. |
| Data Processing | `etl/process_dataset.py` | **1 CSV (`340 × 129`)** | Imputasi rasio terkontrol (`0 null`), pivot 17 sektor, `log1p`, `Z-Score`, & 17 kolom prediksi. |
| Warehouse Loader | `warehouse/build_warehouse.py` | `warehouse.sqlite` (340 *fact rows*) | Star Schema: `dim_wilayah` (34), `dim_waktu` (10), `dim_indikator` (7), `fact_ekonomi_wilayah`. |

### 3.3. Arsitektur Microservices 3-Tier & Star Schema
Platform **DASI-DALIS** dirancang modular dalam kontainer terisolasi (`docker-compose.yml`) dengan alur data berikut [15]:

```
[BPS Long CSV] ─► [etl/clean + process] ─► [340 x 129 CSV + SQLite/PostgreSQL Star Schema]
                                                        │
                                                        ▼
[React 19 Dashboard :3000] ◄──(HTTP/JSON)──► [Go 1.22+ Gateway :8080] ◄──► [FastAPI ML Service :8000]
```

- **Presentation Tier (`app/frontend/`)**: React 19 + Vite + Chart.js (`PASOGIT Playful Bento UI`) dilengkapi filter rentang waktu (`Max 2016–2026`, `3Yrs`, rentang kustom), `DataWarehouseExplorer`, `MachineLearningStudio` (simulator *what-if* 16 fitur), `RegionQuickModal`, dan cadangan empiris offline (`fallbackData.js`) yang disinkronkan langsung dari `EkonomiService`.
- **Gateway Tier (`app/backend/`)**: Go 1.22+ yang melayani *reverse proxy*, unggah berkas, CORS/recovery middleware, dan pengecekan kesehatan layanan.
- **Analytics/ML Tier (`app/ml/` & `models/`)**: Python 3.12 FastAPI berisi `EkonomiService` dan seluruh modul pemodelan (`prediction.py`, `factor_analysis.py`, `classification.py`, `supervised_classification.py`, `optimization.py`, `priority.py`).

### 3.4. Protokol Evaluasi dan Reproduksibilitas Model
Untuk menjamin ketahanan terhadap kebocoran masa depan (*zero target leakage*) [2], [14]:
1. **Peramalan Pertumbuhan (`WMA-3` vs `OLS` vs `MA-3`)**: Dievaluasi dengan *Walk-Forward Causal Backtest* pada rentang 2019–2025 ($n = 33 \times 7 = 231$ prediksi kabupaten/kota). Memprediksi tahun $t+1$ hanya diizinkan memakai data aktual $\le t$.
2. **Klasifikasi Risiko (`EconomicRiskClassifier`)**: Memakai **Time-Based Split** murni: seluruh observasi **2017–2023 ($n=264$)** sebagai data latih (*training*) + validasi silang 5-lipat (*5-Fold CV*), dan seluruh observasi **2024–2025 ($n=66$)** sebagai data uji (*out-of-time test*). Fitur berjumlah **16 prediktor bebas *leakage*** setelah menghapus variabel bocor (`prov_lpe_lag1`). Ambang keputusan probabilitas disetel pada `RISK_THRESHOLD = 0,43` dengan target minimum operasional *Recall Berisiko Melambat* $\ge 70\%$.
3. **Hyperparameter Model Terpilih**:
   - **Random Forest (Regularized)**: `n_estimators=180`, `max_depth=3`, `min_samples_leaf=10`, `min_samples_split=14`, `max_features='sqrt'`, `class_weight='balanced'`, `random_state=42`.
   - **HistGradientBoosting (Regularized)**: `max_iter=35`, `max_depth=2`, `learning_rate=0,05`, `l2_regularization=5,0`.
   - **Logistic Regression**: `C=0,25`, `class_weight='balanced'`, didahului `StandardScaler`.
   - **Soft Voting Ensemble**: Kombinasi bobot probabilitas rata-rata dari ketiganya.

---

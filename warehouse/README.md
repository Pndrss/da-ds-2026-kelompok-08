# Data Warehouse Architecture - DASI-DALIS

Folder ini memuat pemodelan dimensional (*Dimensional Modeling*) dan skema **Star Schema** untuk analisis OLAP (*Online Analytical Processing*) indikator makroekonomi Provinsi Sumatera Utara pada **PostgreSQL 14/15/16/17/18+ (pgAdmin 4)** dan **SQLite**.

---

## 1. Arsitektur Skema (Star Schema)

Gudang data DASI-DALIS dirancang dengan arsitektur Star Schema yang berpusat pada tabel fakta `fact_ekonomi_wilayah` dan dikelilingi oleh tabel-tabel dimensi:

```mermaid
erDiagram
    dim_wilayah ||--o{ fact_ekonomi_wilayah : "kode_wilayah"
    dim_waktu ||--o{ fact_ekonomi_wilayah : "tahun"
    dim_wilayah ||--o{ fact_klaster_prioritas : "kode_wilayah"
    dim_waktu ||--o{ fact_klaster_prioritas : "tahun"

    dim_wilayah {
        int kode_wilayah PK
        varchar nama_wilayah
        varchar tingkat_wilayah
        varchar zona_wilayah
    }

    dim_waktu {
        int tahun PK
        varchar periode_label
        varchar fase_pemulihan
    }

    dim_indikator {
        varchar kode_indikator PK
        varchar nama_indikator
        varchar satuan
        varchar arah_baik
        varchar kategori_pilar
    }

    fact_ekonomi_wilayah {
        int id_fact PK
        int kode_wilayah FK
        int tahun FK
        varchar jenis_data
        float pertumbuhan
        float pdrb_adhk
        float pdrb_perkapita_adhk
        float ipm_lf
        float kemiskinan
        float tpt
        float tpak
        varchar arah_pertumbuhan
    }

    fact_klaster_prioritas {
        int id_klaster PK
        int kode_wilayah FK
        int tahun FK
        int cluster_id
        varchar kategori_cluster
        int jumlah_perlu_perbaikan
        int jumlah_kritis
        int jumlah_sudah_baik
        float skor_urgensi
    }
```

---

## 2. Cara Impor ke PostgreSQL & Menampilkan di pgAdmin 4

Tersedia 3 metode mudah untuk memasukkan seluruh 198 baris data ke PostgreSQL:

### Metode 1: Double Click `load_to_postgres.bat` (Paling Cepat & Otomatis)
1. Buka folder proyek di Windows Explorer.
2. Double click file `load_to_postgres.bat`.
3. Masukkan password PostgreSQL Anda (password yang dimasukkan saat membuka pgAdmin 4).
4. Skrip otomatis membuat database `dasi_dalis`, mengimpor 198 baris data panel lengkap ke `dasi_dalis` dan `postgres`, memvalidasi jumlah baris, serta menyinkronkan `.env` backend Go.

### Metode 2: Melalui Query Tool pgAdmin 4 (Langsung di GUI)
1. Buka **pgAdmin 4** (seperti pada tampilan aktif Anda).
2. Di panel kiri, klik kanan database **`postgres`** (atau buat database baru `dasi_dalis`) -> pilih **Query Tool**.
3. Buka file [`warehouse/postgres_init_all.sql`](./postgres_init_all.sql) di text editor / drag ke Query Tool.
4. Klik tombol **Execute (F5)** atau icon Play segitiga di toolbar pgAdmin 4.
5. Klik kanan **Tables** di panel kiri -> pilih **Refresh**. Seluruh 7 tabel data warehouse dan backend akan langsung muncul lengkap dengan 198 baris data.

### Metode 3: Menggunakan Python
```bash
python warehouse/load_to_postgres.py --password <password_anda>
```

---

## 3. Struktur Tabel yang Dihasilkan di PostgreSQL

| Nama Tabel | Tipe | Jumlah Baris | Deskripsi |
| :--- | :--- | :---: | :--- |
| `dim_wilayah` | Dimensi | 34 | 33 kabupaten/kota Sumatera Utara + 1 agregat provinsi |
| `dim_waktu` | Dimensi | 6 | Deret waktu tahun 2021 hingga 2026 |
| `dim_indikator` | Dimensi | 7 | Metadata 7 indikator makroekonomi utama |
| `fact_ekonomi_wilayah` | Fakta Star Schema | 198 | 165 baris aktual (2021-2025) + 33 proyeksi (2026) |
| `fact_klaster_prioritas`| Fakta Star Schema | 33 | Hasil segmentasi K-Means ($K=3$) & profil urgensi |
| `economic_records` | Operasional Backend| 198 | Digunakan langsung oleh REST API Gateway Go (`/api/v1/records`) |
| `files` | Operasional Backend| - | Metadata file upload CSV/Excel |
| `audit_logs` | Operasional Backend| - | Pencatatan audit trail akses API |

### Analytical Views untuk pgAdmin 4:
* `v_ringkasan_per_zona`: Rollup agregasi LPE, kemiskinan, IPM, dan total PDRB per koridor wilayah.
* `v_proyeksi_risiko_2026`: Deteksi dini kabupaten/kota berisiko melambat untuk penetapan prioritas intervensi.

---

## 4. Membangun Basis Data SQLite Lokal

Untuk pengujian tanpa PostgreSQL:
```bash
python warehouse/build_warehouse.py
```
Menghasilkan basis data relasional SQLite analitik di `warehouse/warehouse.sqlite`.
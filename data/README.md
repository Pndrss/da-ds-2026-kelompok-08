# Data Directory - DASI-DALIS

Direktori ini menyimpan seluruh dataset indikator sosial-ekonomi Kabupaten/Kota di Provinsi Sumatera Utara.

## Struktur Direktori

```
data/
├── raw/                                # Data mentah hasil scraping atau unduhan langsung BPS
│   └── .gitkeep
├── processed/                          # Data yang telah dibersihkan, dinormalisasi, dan divalidasi
│   └── dataset_ekonomi_sumut_final.csv
├── dataset_ekonomi_sumut_final.csv     # Salinan dataset utama untuk kompatibilitas
└── README.md                           # Dokumentasi kamus data
```

---
## Kamus Data (dataset_ekonomi_sumut_final.csv)

Dataset berisi indikator makroekonomi untuk 33 Kabupaten/Kota dan 1 Provinsi Sumatera Utara dari tahun 2021 hingga 2025 (data historis aktual) serta proyeksi tahun 2026.

| Nama Kolom | Tipe Data | Keterangan | Contoh Nilai |
|---|---|---|---|
| `kode_wilayah` | Integer | Kode wilayah BPS | `1201`, `1271`, `1200` |
| `nama_wilayah` | String | Nama Kabupaten / Kota / Provinsi | `Nias`, `Medan`, `Sumatera Utara` |
| `tahun` | Integer | Tahun observasi atau proyeksi | `2021`, `2024`, `2026` |
| `jenis_data` | String | Jenis data: `Aktual` atau `Prediksi` | `Aktual`, `Prediksi` |
| `tingkat_wilayah` | String | Kategori: `Kabupaten/Kota` atau `Provinsi` | `Kabupaten/Kota` |
| `pertumbuhan` | Float | Pertumbuhan Ekonomi (%) | `3.89`, `5.04` |
| `prediksi_pertumbuhan` | Float | Nilai proyeksi pertumbuhan ekonomi (%) | `4.12` |
| `pertumbuhan_acuan_2025` | Float | Nilai pertumbuhan dasar 2025 (%) | `4.05` |
| `skor_risiko` | Float | Skor risiko pelambatan ekonomi (0 - 100) | `35.2` |
| `kategori_risiko` | String | Kategori risiko: `Rendah`, `Sedang`, `Tinggi` | `Rendah`, `Sedang` |
| `model_prediksi` | String | Nama metode ML / algoritma estimasi | `rata_rata_3`, `linear_regression` |
| `pdrb_adhk` | Float | PDRB Atas Dasar Harga Konstan 2010 (Miliar Rupiah) | `2964.34` |
| `pdrb_perkapita_adhk` | Float | PDRB per Kapita ADHK (Ribu Rupiah) | `19047.48` |
| `ipm_lf` | Float | Indeks Pembangunan Manusia berbasis Long Form SP2020 | `66.13` |
| `kemiskinan` | Float | Persentase penduduk miskin (%) | `14.89` |
| `tpt` | Float | Tingkat Pengangguran Terbuka (%) | `2.10` |
| `tpak` | Float | Tingkat Partisipasi Angkatan Kerja (%) | `82.45` |
| `perubahan_pp` | Float | Perubahan persentase poin dibanding tahun sebelumnya | `0.07` |
| `arah_pertumbuhan` | String | Arah perubahan: `Meningkat`, `Menurun`, `Relatif stabil` | `Meningkat` |

---
## 7 Indikator Utama

1. **Pertumbuhan Ekonomi (`pertumbuhan`)**: Laju pertumbuhan PDRB riil (ADHK) tahunan (%). Arah optimal: Naik.
2. **PDRB ADHK (`pdrb_adhk`)**: Total output riil dalam Miliar Rupiah atas dasar harga konstan 2010. Arah optimal: Naik.
3. **PDRB per Kapita ADHK (`pdrb_perkapita_adhk`)**: Rata-rata pendapatan riil per jiwa dalam Ribu Rupiah. Arah optimal: Naik.
4. **Indeks Pembangunan Manusia (`ipm_lf`)**: Ukuran capaian pembangunan kualitas hidup manusia (skala 0-100). Arah optimal: Naik.
5. **Kemiskinan (`kemiskinan`)**: Persentase penduduk dengan pengeluaran per kapita di bawah garis kemiskinan (%). Arah optimal: Turun.
6. **Tingkat Pengangguran Terbuka (`tpt`)**: Persentase angkatan kerja yang belum bekerja (%). Arah optimal: Turun.
7. **Tingkat Partisipasi Angkatan Kerja (`tpak`)**: Persentase penduduk usia kerja yang aktif secara ekonomi (%). Arah optimal: Naik.

---
## Sumber Data

- **Badan Pusat Statistik (BPS) Provinsi Sumatera Utara**:
  - WebAPI BPS Sumut (https://webapi.bps.go.id/v1)
  - SIMDASI (Sistem Informasi Manajemen Data Statistik Terintegrasi)
  - Publikasi Resmi BPS Sumut (IPM LF SP2020, PDRB Kabupaten/Kota)
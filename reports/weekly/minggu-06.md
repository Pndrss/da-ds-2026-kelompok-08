# Laporan Mingguan - Kelompok 08 - Minggu ke-06
Periode : 09/03 - 13/03/2026
Status : Hijau

## 1. Target vs capaian
| Target minggu ini | Status (selesai/sebagian/belum) | Bukti |
|---|---|---|
| Pengembangan antarmuka Dashboard v1 (wireframe interaktif dan navigasi) | selesai | #32, PR #33 |
| Feature engineering: pembuatan fitur lag LPE, delta kemiskinan, dan standardisasi fitur | selesai | #30, PR #34 |
| Pemisahan dataset latih (2011-2020) dan uji (2021-2023) berbasis time-series split | selesai | #30 |
| Penulisan naskah jurnal Bagian Metode (Sub-bagian Prapemrosesan & Feature Engineering) | selesai | PR #35 |

## 2. Kontribusi anggota
| Nama | Tugas | Tautan commit/PR/issue | Jam kerja |
|---|---|---|---|
| Markus Y.S. Saragi | Membangun modul feature engineering di Python (delta kemiskinan, lag LPE) dan validasi split data panel | PR #34, #30 | 16 jam |
| Chantique A.S. Nababan | Membuat stored view SQL dan query agregasi multi-dimensi untuk percepatan konsumsi data analitik | PR #33, #31 | 14 jam |
| Rahel H. Pardede | Menganalisis statistik deskriptif data panel hasil transformasi (mean, median, interquartile range) | PR #33, #29 | 14 jam |
| Tristan P. Pasaribu | Mengembangkan antarmuka Dashboard v1 (Navbar, Sidebar, Kartu Ringkasan KPI, Grid Layout Responsif) | PR #33, #32 | 15 jam |

## 3. Metrik minggu ini
- Commit: 25 PR di-merge: 4 Issue ditutup: 5
- Metrik model terbaru (bila ada): Matriks fitur final: 6 variabel independen, 343 baris train (80%), 86 baris test (20%)

## 4. Progres jurnal
| Bagian naskah | Penanggung jawab | % selesai |
|---|---|---|
| Metode (Sub-bagian Sumber Data & Ekstraksi) | Chantique A.S. Nababan | 100% |
| Metode (Sub-bagian Prapemrosesan & Feature Engineering) | Markus Y.S. Saragi | 60% |

## 5. Kendala dan bantuan yang dibutuhkan
- Perlu penanganan khusus agar tidak terjadi data leakage saat pembuatan fitur lag pada data panel antar-wilayah.

## 6. Rencana minggu depan
| Nama | Rencana tugas | Issue |
|---|---|---|
| Markus Y.S. Saragi | Pelatihan model baseline: Ordinary Least Squares (OLS), WMA-3, dan Logistic Regression | #37 |
| Chantique A.S. Nababan | Pembuatan skrip data loader otomatis untuk menyajikan data series ke lapisan aplikasi | #38 |
| Rahel H. Pardede | Perancangan analisis komparatif spasial dan penafsiran slope tren ekonomi per kawasan | #36 |
| Tristan P. Pasaribu | Implementasi visualisasi grafik tren interaktif dengan dukungan multi-pilihan kabupaten/kota | #39 |
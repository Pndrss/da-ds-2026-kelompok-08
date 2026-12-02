# Laporan Mingguan - Kelompok 08 - Minggu ke-04
Periode : 23/02 - 27/02/2026
Status : Hijau

## 1. Target vs capaian
| Target minggu ini | Status (selesai/sebagian/belum) | Bukti |
|---|---|---|
| Pembersihan dataset panel dan standardisasi nomenklatur 33 kabupaten/kota | selesai | #18, PR #20 |
| Pelaksanaan Exploratory Data Analysis (EDA) dan deteksi pencilan di notebooks/eda/ | selesai | #17, PR #21 |
| Penyusunan dokumen Laporan Kualitas Data di docs/laporan_kualitas_data.md | selesai | #16 |
| Penulisan draf Tinjauan Pustaka pada naskah jurnal ilmiah di paper/ | selesai | PR #22 |

## 2. Kontribusi anggota
| Nama | Tugas | Tautan commit/PR/issue | Jam kerja |
|---|---|---|---|
| Markus Y.S. Saragi | Analisis kelayakan fitur model prediktif, evaluasi multikolinieritas, dan perancangan skema target | PR #21, #17 | 15 jam |
| Chantique A.S. Nababan | Membuat skrip pembersih data tabular, penghapusan spasi ganda, dan normalisasi kode wilayah BPS | PR #20, #18 | 15 jam |
| Rahel H. Pardede | Mengembangkan notebook EDA: analisis distribusi skewness, korelasi Pearson, outlier Nias, laporan kualitas data | PR #22, #16 | 16 jam |
| Tristan P. Pasaribu | Membuat prototipe antarmuka sebaran outlier dan matriks visual korelasi antar-indikator berbasis Chart.js | Commit 88b13cd, #19 | 13 jam |

## 3. Metrik minggu ini
- Commit: 22 PR di-merge: 4 Issue ditutup: 5
- Metrik model terbaru (bila ada): Korelasi Pearson kemiskinan terhadap pertumbuhan ekonomi teridentifikasi r = -0.738 (p < 0.05)

## 4. Progres jurnal
| Bagian naskah | Penanggung jawab | % selesai |
|---|---|---|
| Pendahuluan (Latar Belakang & Identifikasi Disparitas Regional) | Markus Y.S. Saragi | 70% |
| Tinjauan Pustaka (Ekonometrika, Machine Learning, & Disparitas Spasial) | Rahel H. Pardede | 65% |

## 5. Kendala dan bantuan yang dibutuhkan
- Nilai PDRB Kota Medan jauh melampaui kabupaten lain (outlier alami), sehingga memerlukan standardisasi Z-score pada algoritma clustering.

## 6. Rencana minggu depan
| Nama | Rencana tugas | Issue |
|---|---|---|
| Markus Y.S. Saragi | Formulasi kandidat fitur untuk klasifikasi risiko perlambatan ekonomi dan deliverable Checkpoint 2 | #24 |
| Chantique A.S. Nababan | Perancangan DDL Star Schema PostgreSQL dan pembuatan skrip ETL pipeline di etl/ | #25 |
| Rahel H. Pardede | Analisis statistik deskriptif mean/median/IQR dan finalisasi draf Pendahuluan jurnal | #23 |
| Tristan P. Pasaribu | Pembuatan diagram relasi Star Schema dan antarmuka modul explorer data warehouse | #26 |
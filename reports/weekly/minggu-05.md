# Laporan Mingguan - Kelompok 08 - Minggu ke-05
Periode : 02/03 - 06/03/2026
Status : Hijau

## 1. Target vs capaian
| Target minggu ini | Status (selesai/sebagian/belum) | Bukti |
|---|---|---|
| Perancangan DDL Star Schema dan eksekusi pembentukan tabel di PostgreSQL 18 | selesai | #25, PR #27 |
| Implementasi skrip ETL terotomasi dari CSV BPS ke gudang data di etl/load_warehouse.py | selesai | #25, PR #27 |
| Penyelesaian draf Pendahuluan artikel ilmiah di paper/ | selesai | #23, PR #28 |
| Rilis Checkpoint 2 (Kesiapan Data & Model Awal) dengan tag v0.2-cp2 | selesai | v0.2-cp2 |

## 2. Kontribusi anggota
| Nama | Tugas | Tautan commit/PR/issue | Jam kerja |
|---|---|---|---|
| Markus Y.S. Saragi | Menentukan 6 fitur kandidat (PDRB, Pertumbuhan, IPM, Kemiskinan, TPT, TPAK), label risiko, rilis tag v0.2-cp2 | PR #27, #24 | 15 jam |
| Chantique A.S. Nababan | Menulis DDL warehouse (dim_wilayah, dim_waktu, dim_indikator, fact_sosio_ekonomi) & skrip ETL PostgreSQL | PR #27, #25 | 16 jam |
| Rahel H. Pardede | Validasi agregasi data gudang data terhadap data resmi BPS, penulisan final Pendahuluan jurnal | PR #28, #23 | 15 jam |
| Tristan P. Pasaribu | Menggambar diagram arsitektur gudang data dan implementasi komponen navigasi explorer data di antarmuka | PR #27, #26 | 14 jam |

## 3. Metrik minggu ini
- Commit: 24 PR di-merge: 3 Issue ditutup: 4
- Metrik model terbaru (bila ada): Data warehouse terisi 429 baris fakta historis lengkap tanpa duplikasi atau nilai nol anomalus

## 4. Progres jurnal
| Bagian naskah | Penanggung jawab | % selesai |
|---|---|---|
| Pendahuluan Lengkap | Rahel H. Pardede | 100% |
| Metode (Sub-bagian Data dan Sumber Dataset BPS) | Chantique A.S. Nababan | 50% |

## 5. Kendala dan bantuan yang dibutuhkan
- Penyesuaian konfigurasi koneksi PostgreSQL lokal agar kompatibel dengan lingkungan Windows dan Docker container tim.

## 6. Rencana minggu depan
| Nama | Rencana tugas | Issue |
|---|---|---|
| Markus Y.S. Saragi | Feature engineering: pembuatan fitur lag, selisih delta, dan skema train-test split time-series | #30 |
| Chantique A.S. Nababan | Optimasi query SQL Star Schema menggunakan index dan agregasi view untuk konsumsi antarmuka | #31 |
| Rahel H. Pardede | Perumusan skenario analitik dan integrasi KPI ringkasan eksekutif makroekonomi | #29 |
| Tristan P. Pasaribu | Pengembangan komponen antarmuka Dashboard v1 menggunakan React 19 dan Tailwind CSS | #32 |
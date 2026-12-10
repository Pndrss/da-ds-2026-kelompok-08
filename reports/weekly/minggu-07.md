# Laporan Mingguan - Kelompok 08 - Minggu ke-07
Periode : 16/03 - 20/03/2026
Status : Hijau

## 1. Target vs capaian
| Target minggu ini | Status (selesai/sebagian/belum) | Bukti |
|---|---|---|
| Pelatihan model baseline: Regresi Linier OLS, WMA-3, dan Klasifikasi Logistic Regression | selesai | #37, PR #40 |
| Dokumentasi evaluasi metrik baseline (MSE, R2, Akurasi, Recall) di notebooks/baseline/ | selesai | #37 |
| Implementasi grafik tren multi-wilayah interaktif dengan filter dinamis di antarmuka | selesai | #39, PR #41 |
| Penulisan naskah jurnal Bagian Metode (Sub-bagian Formulasi Model Baseline) | selesai | PR #42 |

## 2. Kontribusi anggota
| Nama | Tugas | Tautan commit/PR/issue | Jam kerja |
|---|---|---|---|
| Markus Y.S. Saragi | Melatih model baseline OLS, WMA-3, dan Logistic Regression serta mengevaluasi metrik akurasi & recall | PR #40, #37 | 16 jam |
| Chantique A.S. Nababan | Menyusun skrip sinkronisasi data tren historis dari PostgreSQL ke format serialisasi JSON analitik | PR #41, #38 | 14 jam |
| Rahel H. Pardede | Menganalisis koefisien slope regresi OLS untuk 33 kabupaten/kota dan memetakan laju pertumbuhan tahunan | PR #42, #36 | 15 jam |
| Tristan P. Pasaribu | Mengembangkan grafik tren interaktif berbasis Chart.js dengan filter multi-pilihan daerah di antarmuka | PR #41, #39 | 15 jam |

## 3. Metrik minggu ini
- Commit: 26 PR di-merge: 3 Issue ditutup: 4
- Metrik model terbaru (bila ada): Regresi OLS rata-rata R2 = 0.582, MSE = 0.481; Logistic Regression Akurasi = 71.4%, Recall Berisiko = 58.3%

## 4. Progres jurnal
| Bagian naskah | Penanggung jawab | % selesai |
|---|---|---|
| Metode (Sub-bagian Formulasi Model Regresi & Time Series) | Markus Y.S. Saragi | 100% |
| Metode (Sub-bagian Metrik Evaluasi & Validasi Model) | Rahel H. Pardede | 75% |

## 5. Kendala dan bantuan yang dibutuhkan
- Model baseline Logistic Regression memiliki recall rendah untuk kelas minoritas Berisiko Melambat akibat ketidakseimbangan kelas (class imbalance).

## 6. Rencana minggu depan
| Nama | Rencana tugas | Issue |
|---|---|---|
| Markus Y.S. Saragi | Penyusunan laporan evaluasi baseline model, persiapan presentasi demo UTS, koordinasi CP3 | #43 |
| Chantique A.S. Nababan | Integrasi menyeluruh Dashboard v1 dengan warehouse PostgreSQL 18 dan verifikasi kueri | #45 |
| Rahel H. Pardede | Validasi agregasi analitik komparatif daerah dan penulisan naskah draf 1 jurnal lengkap | #44 |
| Tristan P. Pasaribu | Penyempurnaan navigasi dashboard, badge status wilayah, dan persiapan demonstrasi UTS | #46 |
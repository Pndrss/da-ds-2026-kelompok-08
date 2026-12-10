# Laporan Mingguan - Kelompok 08 - Minggu ke-11
Periode : 20/04 - 24/04/2026
Status : Hijau

## 1. Target vs capaian
| Target minggu ini | Status (selesai/sebagian/belum) | Bukti |
|---|---|---|
| Integrasi prototipe lengkap: antarmuka terhubung model ML (FastAPI & fallback client) | selesai | #65, #66, PR #67 |
| Penyelesaian draf Bagian Hasil dan Pembahasan naskah artikel ilmiah secara menyeluruh | selesai | #64, PR #68 |
| Pelaksanaan presentasi dan demonstrasi Checkpoint 4 (CP4) di hadapan dosen pengampu | selesai | #63, PR #68 |
| Rilis Checkpoint 4 (Prototipe Terintegrasi) dengan penandaan tag v0.4-cp4 | selesai | v0.4-cp4 |

## 2. Kontribusi anggota
| Nama | Tugas | Tautan commit/PR/issue | Jam kerja |
|---|---|---|---|
| Markus Y.S. Saragi | Memimpin demonstrasi CP4, memvalidasi inferensi model ML, penulisan draf Hasil jurnal, rilis v0.4-cp4 | PR #68, #63 | 16 jam |
| Chantique A.S. Nababan | Menyempurnakan backend data sinkronisasi, validasi skema data warehouse, dan koneksi API data | PR #67, #65 | 15 jam |
| Rahel H. Pardede | Memvalidasi konsistensi angka hasil prediksi dashboard terhadap laporan riset, draf Pembahasan jurnal | PR #68, #64 | 15 jam |
| Tristan P. Pasaribu | Mengembangkan UI Studio Machine Learning (slider input, badge estimasi risiko, panel inspektur) | PR #67, #66 | 16 jam |

## 3. Metrik minggu ini
- Commit: 32 PR di-merge: 4 Issue ditutup: 5
- Metrik model terbaru (bila ada): Latensi inferensi API rata-rata 38 ms; Random Forest (Regularized) stabil pada Akurasi Test 78.8%, Recall 73.1%, Macro-F1 0.778

## 4. Progres jurnal
| Bagian naskah | Penanggung jawab | % selesai |
|---|---|---|
| Hasil (Penulisan Lengkap Analisis Model & Dashboard) | Markus Y.S. Saragi | 100% |
| Pembahasan (Diskusi Komparatif Temuan & Implikasi Kebijakan) | Rahel H. Pardede | 75% |

## 5. Kendala dan bantuan yang dibutuhkan
- Perlu penambahan skenario preset input wilayah riil (Nias & Medan) agar pengguna dapat melakukan komparasi simulasi secara instan.

## 6. Rencana minggu depan
| Nama | Rencana tugas | Issue |
|---|---|---|
| Markus Y.S. Saragi | Implementasi preset simulasi skenario kebijakan baru (Nias Rentan vs Medan Maju) di Studio ML | #70 |
| Chantique A.S. Nababan | Penyusunan berkas database dump schema.sql dan panduan inisialisasi warehouse PostgreSQL | #71 |
| Rahel H. Pardede | Penyusunan instrumen kuesioner System Usability Scale (SUS) untuk pengujian kepuasan pengguna | #69 |
| Tristan P. Pasaribu | Pelaksanaan Usability Testing SUS bersama 5 responden pengguna dan orkestrasi Docker Compose | #72 |
# Laporan Mingguan - Kelompok 08 - Minggu ke-09
Periode : 06/04 - 10/04/2026
Status : Hijau

## 1. Target vs capaian
| Target minggu ini | Status (selesai/sebagian/belum) | Bukti |
|---|---|---|
| Implementasi model klasifikasi Random Forest Cost-Sensitive dengan optimasi hyperparameter | selesai | #50, PR #53 |
| Implementasi model K-Means Clustering (K=3) dan Principal Component Analysis (PCA) | selesai | #50, PR #53 |
| Pengembangan komponen visualisasi tingkat lanjut (drill-down spasial dan cross-filter) | selesai | #52, PR #54 |
| Penyusunan tabel desain eksperimen model lanjutan pada naskah artikel ilmiah | selesai | PR #55 |

## 2. Kontribusi anggota
| Nama | Tugas | Tautan commit/PR/issue | Jam kerja |
|---|---|---|---|
| Markus Y.S. Saragi | Pelatihan Random Forest (class_weight='balanced'), tuning K-Means, reduksi dimensi PCA, desain eksperimen | PR #53, #50 | 16 jam |
| Chantique A.S. Nababan | Menyusun skrip otomatis pipeline ekstraksi data klaster dan koordinat 2D PCA ke database gudang data | PR #54, #51 | 14 jam |
| Rahel H. Pardede | Menganalisis signifikansi ekonomi klaster wilayah (Maju, Berkembang, Tertinggal) dan interpretasi PCA | PR #55, #49 | 15 jam |
| Tristan P. Pasaribu | Membangun visualisasi interaktif sebaran klaster K-Means dan diagram variansi kumulatif PCA di antarmuka | PR #54, #52 | 15 jam |

## 3. Metrik minggu ini
- Commit: 30 PR di-merge: 3 Issue ditutup: 4
- Metrik model terbaru (bila ada): Random Forest (Regularized) Akurasi = 78.8%, Recall Berisiko = 73.1%, Macro-F1 = 0.778; K-Means Silhouette = 0.4557; PCA = 91.04% variansi

## 4. Progres jurnal
| Bagian naskah | Penanggung jawab | % selesai |
|---|---|---|
| Hasil (Sub-bagian Pelatihan Model ML Lanjutan & Hyperparameter Tuning) | Markus Y.S. Saragi | 70% |
| Tabel Desain Eksperimen & Perbandingan Kinerja Algoritma | Rahel H. Pardede | 80% |

## 5. Kendala dan bantuan yang dibutuhkan
- Penentuan jumlah klaster optimal K memerlukan validasi komparatif antara Elbow Method dan Silhouette Coefficient agar teruji secara ilmiah.

## 6. Rencana minggu depan
| Nama | Rencana tugas | Issue |
|---|---|---|
| Markus Y.S. Saragi | Pelaksanaan error analysis mendalam, feature importance, dan penyusunan Model Card di models/ | #57 |
| Chantique A.S. Nababan | Pengembangan skrip warehouse batch update untuk sinkronisasi hasil prediksi dengan database | #58 |
| Rahel H. Pardede | Penyusunan kerangka narasi data storytelling kebijakan pembangunan daerah Sumatera Utara | #56 |
| Tristan P. Pasaribu | Pengembangan halaman Data Storytelling naratif dan integrasi visualisasi rekomendasi kebijakan | #59 |
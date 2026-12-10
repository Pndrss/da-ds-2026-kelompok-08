# Laporan Mingguan - Kelompok 08 - Minggu ke-08
Periode : 23/03 - 27/03/2026
Status : Hijau

## 1. Target vs capaian
| Target minggu ini | Status (selesai/sebagian/belum) | Bukti |
|---|---|---|
| Integrasi penuh Dashboard v1 dengan data warehouse PostgreSQL 18 | selesai | #45, PR #47 |
| Penyelesaian Laporan Kemajuan Tengah Semester dan pelaksanaan presentasi demo CP3 | selesai | #43, PR #48 |
| Penyelesaian Draf 1 Naskah Jurnal Lengkap (Abstrak, Pendahuluan, Landasan Teori, Metode) | selesai | #44, PR #48 |
| Rilis Checkpoint 3 (Kemajuan Tengah Semester / UTS) dengan tag v0.3-cp3 | selesai | v0.3-cp3 |

## 2. Kontribusi anggota
| Nama | Tugas | Tautan commit/PR/issue | Jam kerja |
|---|---|---|---|
| Markus Y.S. Saragi | Memimpin presentasi demo CP3 di hadapan dosen, menyajikan evaluasi model baseline, rilis tag v0.3-cp3 | PR #48, #43 | 16 jam |
| Chantique A.S. Nababan | Memastikan stabilitas koneksi PostgreSQL, manajemen pool koneksi, dan monitoring transaksi di pgAdmin | PR #47, #45 | 16 jam |
| Rahel H. Pardede | Memvalidasi hasil dashboard vs publikasi resmi BPS dan merampungkan draf 1 naskah artikel ilmiah | PR #48, #44 | 15 jam |
| Tristan P. Pasaribu | Penyempurnaan visual Dashboard v1, integrasi badge status wilayah, dan penataan layout demo UTS | PR #47, #46 | 15 jam |

## 3. Metrik minggu ini
- Commit: 28 PR di-merge: 4 Issue ditutup: 5
- Metrik model terbaru (bila ada): Dashboard v1 live terhubung PostgreSQL; baseline model terintegrasi dengan response time < 150 ms

## 4. Progres jurnal
| Bagian naskah | Penanggung jawab | % selesai |
|---|---|---|
| Abstrak dan Kata Kunci | Markus Y.S. Saragi | 100% |
| Draf 1 Naskah Jurnal (Pendahuluan, Landasan Teori, Metode Lengkap) | Tim Kelompok 08 | 100% |

## 5. Kendala dan bantuan yang dibutuhkan
- Saran dosen pada CP3: Tambahkan pemodelan unsupervised learning (klasterisasi) dan reduksi dimensi (PCA) untuk memperkaya analisis.

## 6. Rencana minggu depan
| Nama | Rencana tugas | Issue |
|---|---|---|
| Markus Y.S. Saragi | Eksperimen model lanjutan: Random Forest Cost-Sensitive, K-Means Clustering, dan PCA | #50 |
| Chantique A.S. Nababan | Perluasan skema gudang data untuk menyimpan label klaster dan koordinat proyeksi PCA | #51 |
| Rahel H. Pardede | Perancangan analisis klaster kewilayahan dan interpretasi komponen utama makroekonomi | #49 |
| Tristan P. Pasaribu | Perancangan komponen visualisasi tingkat lanjut (drill-down spasial, biplot PCA, cross-filter) | #52 |
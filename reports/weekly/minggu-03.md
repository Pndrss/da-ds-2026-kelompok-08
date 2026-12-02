# Laporan Mingguan - Kelompok 08 - Minggu ke-03
Periode : 16/02 - 20/02/2026
Status : Hijau

## 1. Target vs capaian
| Target minggu ini | Status (selesai/sebagian/belum) | Bukti |
|---|---|---|
| Akuisisi dan verifikasi berkas data BPS 2011-2023 dengan checksum SHA-256 di data/ | selesai | #12, PR #14 |
| Penyusunan kamus data terstruktur di docs/data_dictionary.md | selesai | #12 |
| Pengisian Lembar Jurnal Target di paper/jurnal-target.md sesuai Lampiran B | selesai | #10, PR #15 |
| Pengumpulan 22 artikel jurnal/prosiding acuan bereputasi (Zotero/Mendeley) | selesai | #11 |

## 2. Kontribusi anggota
| Nama | Tugas | Tautan commit/PR/issue | Jam kerja |
|---|---|---|---|
| Markus Y.S. Saragi | Menyusun paper/jurnal-target.md rujukan SINTA 2 (Jurnal RESTI) dan mengkaji model klasifikasi risiko | PR #15, #10 | 15 jam |
| Chantique A.S. Nababan | Mengunduh 6 dataset indikator makro BPS Sumut, menghitung hash SHA-256, dan menyusun data dictionary | PR #14, #12 | 15 jam |
| Rahel H. Pardede | Mengkaji metodologi penelitian disparitas regional dari jurnal rujukan serta mengorganisir 22 sitasi ilmiah | Commit d981c20, #11 | 14 jam |
| Tristan P. Pasaribu | Merancang wireframe interaktif multi-halaman dan mengonfigurasi proyek frontend React 19 + Tailwind CSS | Commit f47a112, #13 | 14 jam |

## 3. Metrik minggu ini
- Commit: 20 PR di-merge: 3 Issue ditutup: 4
- Metrik model terbaru (bila ada): Dataset mentah terverifikasi: 429 observasi data panel (33 kabupaten/kota x 13 tahun, 2011-2023)

## 4. Progres jurnal
| Bagian naskah | Penanggung jawab | % selesai |
|---|---|---|
| Lembar Jurnal Target (paper/jurnal-target.md) | Markus Y.S. Saragi | 100% |
| Tinjauan pustaka dan sintesis penelitian terdahulu | Rahel H. Pardede | 35% |

## 5. Kendala dan bantuan yang dibutuhkan
- Adanya perbedaan acuan tahun dasar PDRB (ADHK 2000 vs ADHK 2010) pada data lama yang memerlukan proses splicing data oleh BPS.

## 6. Rencana minggu depan
| Nama | Rencana tugas | Issue |
|---|---|---|
| Markus Y.S. Saragi | Analisis kelayakan fitur (feature feasibility) dan formulasi kandidat variabel model machine learning | #17 |
| Chantique A.S. Nababan | Pembersihan dataset, standardisasi kode/nama 33 wilayah, dan skrip imputasi nilai kosong | #18 |
| Rahel H. Pardede | Eksplorasi data analisis (EDA), deteksi anomali/outlier wilayah ekstrem Nias, penyusunan laporan kualitas | #16 |
| Tristan P. Pasaribu | Implementasi komponen visualisasi distribusi data awal dan pemetaan warna wilayah pada antarmuka | #19 |
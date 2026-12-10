# Draf Bagian 3: Hasil Eksperimen, Analisis Komparatif & Pembahasan Kebijakan (Milestone M09–M12 / CP4)

## 4. Hasil dan Pembahasan

### 4.1. Audit Kualitas Data, Outlier Struktural & Analisis Korelasi Makroekonomi
Proses integrasi menghasilkan dataset panel **340 × 129** tanpa nilai hilang (`0 null`). Audit pencilan menandai wilayah Kepulauan Nias (seperti Nias Barat dengan kemiskinan `22,47%`) sebagai outlier ekstrem pada indikator sosial; angka tersebut dipertahankan sebagai sinyal prioritas intervensi. Uji korelasi Pearson pada data *cross-section* 33 kabupaten/kota tahun **2025** ($n=33$) membuktikan hubungan antar-indikator yang signifikan secara statistik:
- **Kemiskinan vs Pertumbuhan Ekonomi**: Berkorelasi negatif kuat dan sangat signifikan (**$r = -0,7379$, $p = 9,58 \times 10^{-7}$**), mengindikasikan daerah dengan kantong kemiskinan tinggi mengalami hambatan akselerasi pertumbuhan riil.
- **IPM vs Pertumbuhan Ekonomi**: Berkorelasi positif moderat signifikan (**$r = +0,5177$, $p < 0,05$**), menegaskan peran modal manusia sebagai motor produktivitas daerah.
- **PDRB ADHK vs Pertumbuhan Ekonomi**: Berkorelasi positif signifikan (**$r = +0,3511$, $p < 0,05$**), mencerminkan efek skala aglomerasi ekonomi.
- **Korelasi Panel Jangka Panjang ($n=330$, 2016–2025)**: Hubungan antara IPM dan persentase kemiskinan bertahan konsisten sangat kuat negatif (**$r = -0,748$, $p = 2,38 \times 10^{-60}$**).

### 4.2. Reduksi Dimensi PCA dan Validasi Multi-Metrik K-Means Clustering
Penerapan **PCA** pada lima fitur terstandardisasi (`pertumbuhan`, `pdrb_adhk`, `ipm_lf`, `kemiskinan`, `tpt`) untuk tahun 2025 menghasilkan **91,04%** variansi kumulatif pada tiga komponen pertama ($PC_1 = 56,75\%$, $PC_2 = 21,48\%$, $PC_3 = 12,81\%$), sedangkan pada seluruh panel 10 tahun sebesar **84,47%**. Reduksi ini memampatkan lima indikator berkorelasi tinggi menjadi koordinat bidang 2D/3D yang mudah dipantau secara visual.

Selanjutnya, pengujian empat indeks validitas untuk menentukan $K$ optimal pada rentang $K \in \{2..6\}$ dirangkum pada **Tabel 2**:

| Jumlah Klaster ($K$) | Inertia (SSE) | Silhouette Score $\uparrow$ | Davies-Bouldin Index (DBI) $\downarrow$ | Calinski-Harabasz Index (CH) $\uparrow$ | Status Evaluasi |
|---|---|---|---|---|---|
| $K = 2$ | 104,25 | 0,4466 | 0,7369 | 18,07 | Terpisah baik, namun terlalu kasar |
| **$K = 3$** | **70,42** | **0,4557** | **0,7246** | 20,14 | **Optimal (Silhouette Tertinggi & DBI Terendah)** |
| $K = 4$ | 49,47 | 0,2984 | 0,9524 | 22,58 | Pemecahan menurunkan kepadatan |
| $K = 5$ | 37,09 | 0,3073 | 0,8113 | **24,14** | Terfragmentasi |
| $K = 6$ | 32,12 | 0,2612 | 0,9484 | 22,34 | *Over-segmentation* |

Penting dicatat bahwa penggunaan skala asli `pdrb_adhk` + *StandardScaler* jauh lebih efektif memisahkan ketimpangan output raksasa (`Silhouette = 0,4557`) dibandingkan skala `log1p(pdrb_adhk)` yang meratakan kontras ekonomi kota besar sehingga menurunkan Silhouette menjadi `0,2713`. Profil lengkap tiga klaster tahun 2025 tersaji pada **Tabel 3**:

| Klaster Wilayah (2025) | Jumlah Daerah | Rerata LPE (%) | Rerata PDRB ADHK (Miliar Rp) | Rerata IPM | Rerata Kemiskinan (%) | Rerata TPT (%) | Wilayah Representatif |
|---|---|---|---|---|---|---|---|
| **Klaster 1: Aglomerasi Industri & Output Tinggi** | 2 | **4,82** | **139.611,92** | **81,02** | **5,18** | 7,84 | Kota Medan, Kab. Deli Serdang |
| **Klaster 2: Ekonomi Penyangga & Menengah** | 26 | 4,25 | 14.385,46 | 76,37 | 7,75 | 4,19 | Simalungun, Langkat, Karo, Binjai, Pakpak Bharat, dll. |
| **Klaster 3: Rentan Struktural & Perlu Akselerasi** | 5 | 3,15 | 3.258,80 | 68,17 | **17,56** | **2,34** | Nias, Nias Selatan, Nias Utara, Nias Barat, Gunungsitoli |

Temuan unik muncul pada **TPT (Tingkat Pengangguran Terbuka)**: Klaster 1 justru mencatat TPT lebih tinggi (`7,84%`) dibanding Klaster 3 (`2,34%`) karena struktur pasar kerja formal perkotaan memiliki pencari kerja terbuka, sedangkan daerah agraris Kepulauan Nias mengalami *underemployment* terselubung di sektor pertanian informal dengan kemiskinan `17,56%`.

### 4.3. Evaluasi Ekonometrika: Walk-Forward Backtest Proyeksi 2026
Hasil perbandingan akurasi kausal peramalan pada 231 titik uji (`2019–2025`) dan proyeksi 2026 disajikan pada **Tabel 4**:

| Model Peramalan | Walk-Forward MAE (2019–2025, $n=231$) | Proyeksi 2026 Provinsi Sumut (%) | Rata-rata Proyeksi 2026 33 Kab/Kota (%) | Karakteristik & Kesesuaian |
|---|---|---|---|---|
| **WMA-3 (`0,2 / 0,3 / 0,5`) [Utama]** | **1,5184 pp** | **4,78** *(ringkasan 4,37)* | **4,36** | Paling responsif menangkap tren pemulihan pasca-2020. |
| Rata-rata 3 Tahun (`MA-3` sama bobot) | 1,6242 pp | 4,76 | 4,36 | Lebih lambat merespons perubahan momentum terakhir. |
| **OLS Linear Regression (2016–2025)** | 2,2184 pp | **3,53** *(kolom panel 3,98)* | **3,52** | Tertarik turun oleh guncangan COVID-19 2020 (*slope* $-0,104\%$/thn, $R^2=0,0353$). |

Hasil **Tabel 4** menjelaskan secara empiris mengapa **WMA-3** ditetapkan sebagai proyeksi operasional utama sementara **OLS** dipakai sebagai diagnostik kemiringan (*slope*) jangka panjang. Kontraksi global tahun 2020 (`-0,13%` di tingkat Provinsi) menyebabkan garis tren linear OLS tertekan ke bawah hampir 1 poin persentase dibandingkan laju pertumbuhan aktual 2025 (`4,53%`), sehingga proyeksi OLS terlalu pesimistis untuk perencanaan anggaran 2026.

### 4.4. Evaluasi Supervised Classification & Optimisasi Numerik
Hasil pengujian ketat *Time-Based Split* (Latih 2017–2023 $n=264$, Uji 2024–2025 $n=66$, dukungan kelas uji: `26 Berisiko Melambat`, `40 Tumbuh Resilien`) serta hasil optimisasi gradien white-box disajikan pada **Tabel 5**:

| Algoritma Klasifikasi Risiko | Akurasi Latih | Akurasi Uji (2024–2025) | Gap (Latih–Uji) | CV 5-Fold | Recall Berisiko | Macro-F1 | Keputusan Seleksi |
|---|---|---|---|---|---|---|---|
| **Random Forest (Regularized) [UTAMA]** | 84,47% | **78,79%** | **+5,68 pp** | **78,18%** | **73,08%** | **0,7779** | **Terpilih** (Generalisasi terbaik, F1 tertinggi, lulus Recall $\ge 70\%$) |
| Log-Loss GD (Armijo Backtracking) | 75,38% | 77,27% | -1,89 pp | — | 76,92% | 0,7662 | Bukti konvergensi optimisasi numerik (140 iterasi, $L=0,5179$) |
| HistGradientBoosting (Regularized) | 85,23% | 75,76% | +9,47 pp | 76,06% | 69,23% | 0,7462 | Ditolak: Recall $< 70\%$ dan gap lebih lebar |
| Soft Voting Ensemble (RF+HGB+LR) | 82,20% | 69,70% | +12,50 pp | 77,27% | 88,46% | 0,6970 | Ditolak: akurasi uji turun akibat false alarm |
| Logistic Regression (Baseline) | 78,41% | 59,09% | +19,32 pp | 76,06% | 96,15% | 0,5792 | Ditolak: batas linier memicu 26 false positive |

*Confusion Matrix* untuk model utama **Random Forest (Regularized)** pada data uji 2024–2025 ($n=66$) mencatat **19 *True Positive*** (daerah benar diprediksi *Berisiko Melambat*), **7 *False Negative***, **33 *True Negative*** (daerah benar diprediksi *Tumbuh Resilien*), dan **7 *False Positive***—keseimbangan presisi-sensitivitas terbaik di antara seluruh kandidat. Sebagai perbandingan tambahan regresi berbasis subgradien pada fungsi biaya konveks non-diferensiabel, *Subgradient Descent ($L_1$/MAE)* menghasilkan MSE `2,8093` dan MAE `0,8309` pada lintasan provinsi (proyeksi `3,99%` dalam 400 iterasi), melengkapi `Squared Loss GD` (MSE `2,4361`, `3,53%`, 2 iterasi).

Peringkat **Feature Importance** dari Random Forest (**Tabel 6**) mengonfirmasi peran krusial lag ekonomi makro dan struktur sektoral:

| Peringkat | Nama Fitur (Bebas *Leakage*) | Importance (%) | Kategori Fitur |
|---|---|---|---|
| 1 | `pertumbuhan_lag1` | **25,92%** | Dinamika Laju Ekonomi Tahun Lalu ($t-1$) |
| 2 | `pertumbuhan_tersier_lag1` | **21,73%** | Momentum Sektor Tersier / Jasa ($t-1$) |
| 3 | `pertumbuhan_primer_lag1` | **16,87%** | Momentum Sektor Primer / Pertanian ($t-1$) |
| 4 | `rel_lpe` (rasio LPE terhadap median/prov) | **7,81%** | Posisi Relatif Regional |
| 5 | `ipm_lf` (Indeks Pembangunan Manusia) | **6,55%** | Kualitas Modal Manusia |
| 6–10 | `kemiskinan` (4,28%), `rel_pov` (3,31%), `ipm_kemiskinan_ratio` (2,69%), `tpt` (2,37%), `rel_ipm` (2,28%) | 14,93% | Struktur Sosial-Ketenagakerjaan |
| 11–16 | `pdrb_perkapita_log` (2,09%), `tpak` (1,46%), `share_primer_persen` (1,02%), `pdrb_log` (0,88%), `share_tersier_persen` (0,74%), `high_poverty_zone` (0,00%) | 6,19% | Kapasitas Skala & Komposisi Ekonomi |

Secara keseluruhan, tiga prediktor teratas (`pertumbuhan_lag1`, `pertumbuhan_tersier_lag1`, `pertumbuhan_primer_lag1`) menyumbang **64,52%** kekuatan keputusan model, membuktikan bahwa perlambatan di Sumatera Utara sangat dipengaruhi oleh inersia pertumbuhan tahun sebelumnya serta ketahanan dua mesin utama ekonomi daerah (jasa perdagangan dan agrikultur).

### 4.5. Skor Risiko Komposit, PriorityScorer, dan Kasus Nyata Daerah
Mengubah keluaran model menjadi prioritas kebijakan dilakukan lewat **Skor Risiko Komposit (0–100)** (`skor_risiko = clip((5,2 - LPE_2026)*14, 0, 45) + clip(-(LPE_2026 - LPE_2025)*10, 0, 20) + clip(Kemiskinan_2025*1,3, 0, 20) + clip(TPT_2025*1,5, 0, 15)`) dan **PriorityScorer** (*Gap vs Benchmark Provinsi* + *TrendClassifier*). Hasil proyeksi 2026 dari 33 kabupaten/kota memetakan **16 daerah berstatus *Tumbuh Resilien*** dan **17 daerah berstatus *Berisiko Melambat***. Sampel kontras regional disajikan pada **Tabel 7**:

| Wilayah | LPE 2025 (%) | WMA-3 2026 (%) | Skor Risiko (Kategori) | Status ML & Probabilitas | Klaster 2025 | Sektor Dominan (% Pangsa) | Rekomendasi Kebijakan (*PriorityScorer*) |
|---|---|---|---|---|---|---|---|
| **Nias Barat** | 2,23 | 3,03 | **51,8** (`Sedang`) | Berisiko (`0,8620`) | Klaster 3 | Sektor A — Pertanian (57,16%) | **Urgensi Kritis**: hilirisasi pertanian, infrastruktur dasar & bansos terpadu |
| **Sibolga** | 3,03 | 3,52 | **46,5** (`Sedang`) | Berisiko (`0,6523`) | Klaster 2 | Sektor G — Perdagangan (28,78%) | Penguatan logistik pelabuhan/perikanan & diversifikasi jasa pesisir |
| **Nias** | 3,63 | 3,75 | **42,3** (`Sedang`) | Berisiko (`0,4642`) | Klaster 3 | Sektor A — Pertanian (50,62%) | Akselerasi produktivitas pangan & pengentasan kemiskinan struktural |
| **Deli Serdang** | 4,55 | 4,95 | 19,1 (`Rendah`) | Berisiko (`0,4395`) | Klaster 1 | Sektor C — Industri (28,47%) | **Waspada Perlambatan Sektor Industri**: jaga daya saing manufaktur |
| **Medan** | 5,10 | 5,08 | 23,3 (`Rendah`) | Resilien (`0,3867`) | Klaster 1 | Sektor G — Perdagangan (26,54%) | **Unggulan Utama**: pertahankan ekosistem jasa & turunkan TPT terbuka |
| **Pakpak Bharat** | **5,47** | **5,26** | **11,8** (`Rendah`) | Resilien (`0,3236`) | Klaster 2 | Sektor A — Pertanian (58,50%) | **Stabil Terjaga**: pertahankan momentum pertanian & konektivitas jalan |

### 4.6. Perbandingan dengan Penelitian Terdahulu dan Implikasi Kebijakan
Dibandingkan penelitian klasterisasi kabupaten/kota [6], [7], [8] maupun kajian kemiskinan Sumatera Utara berbasis regresi komponen utama [11] yang berfokus pada analisis statis satu dimensi, **DASI-DALIS** membawa tiga peningkatan metodologis terukur. Pertama, pemisahan seri SP2010 vs LF SP2020 pada data panel 10 tahun menghilangkan bias patahan indikator IPM yang kerap diabaikan pada studi agregat sebelumnya. Kedua, berbeda dengan penelitian prediksi rumah tangga [2] atau teks [1], [3] yang memvalidasi *Random Forest* melalui pengacakan (*k-fold/stratified split*), protokol *Time-Based Split* pada data makro regional menjamin estimasi akurasi **78,79%** (*Macro-F1* **0,7779**) benar-benar merefleksikan kemampuan generalisasi antar-tahun. Ketiga, temuan kasus **Deli Serdang** (*Skor Risiko* rendah `19,1` tetapi *Status ML* `Berisiko Melambat` `0,4395`) menunjukkan nilai tambah model prediktif dibanding indeks statis: meskipun level output saat ini besar, dinamika *lag* sektoralnya memicu peringatan dini agar pemerintah provinsi menjaga kinerja sektor industri pengolahan sebelum perlambatan terjadi.

Secara kebijakan, pemerintah Provinsi Sumatera Utara dapat membagi intervensi APBD ke dalam strategi tiga jalur sesuai profil klaster dan *PriorityScorer*: (1) program afirmatif terpadu pengentasan kemiskinan dan pengungkit infrastruktur bagi 5 kabupaten/kota Klaster 3 di Kepulauan Nias, (2) diversifikasi rantai nilai agroindustri dan pariwisata pada 26 daerah Klaster 2 agar wilayah penyangga yang masuk daftar *Berisiko Melambat* tidak tergelincir di bawah `4,20%`, serta (3) menjaga iklim investasi manufaktur, logistik, dan penciptaan lapangan kerja formal di Klaster 1 (Medan dan Deli Serdang).

---

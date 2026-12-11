# DASI-DALIS: Sistem Analisis Makroekonomi Terpadu Berbasis Machine Learning dan Ekonometrika untuk Pemetaan Ketimpangan dan Prioritas Pembangunan Daerah di Sumatera Utara

**Markus Yogo Septian Saragi¹, Chantique Amorelia S. Nababan¹, Rahel Hasian Pardede¹, Tristan Pandris Pasaribu¹, Oppir Hutapea²**  
*¹Program Studi Sarjana Terapan Teknologi Rekayasa Perangkat Lunak, Institut Teknologi Del, Laguboti, Toba, Sumatera Utara*  
*²Dosen Pengampu, Fakultas Informatika dan Teknik Elektro, Institut Teknologi Del, Laguboti, Toba, Sumatera Utara*

---

## Abstrak

Ketimpangan pembangunan sosio-ekonomi antardaerah masih menjadi tantangan mendasar di Provinsi Sumatera Utara, terutama antara koridor metropolitan Pantai Timur yang bertumpu pada industri dan perdagangan, kawasan Dataran Tinggi dan Pantai Barat yang bercorak agraris, serta Kepulauan Nias yang menghadapi kerentanan struktural kemiskinan dan keterbatasan infrastruktur. Kelemahan utama perencanaan pembangunan daerah selama ini terletak pada terpecahnya data Badan Pusat Statistik (BPS) dalam berbagai seri metodologi serta absennya sistem prediksi terpadu yang terbebas dari kebocoran data (*data leakage*). Penelitian ini merancang dan mengimplementasikan **DASI-DALIS** (*Dashboard Analisis dan Sinkronisasi Indikator Sektor Ekonomi Sumatera Utara*), sebuah platform analitik terpadu berbasis arsitektur *microservices* (*React 19*, *Go 1.22+ API Gateway*, *Python FastAPI ML*, dan *Data Warehouse Star Schema*). Alur *Extract-Transform-Load* (`etl/clean_dataset.py` dan `etl/process_dataset.py`) memproses 25.117 baris data mentah BPS (2016–2025) menjadi tiga berkas terpisah yang bersih (`data/cleaned/`) lalu mengintegrasikannya menjadi tepat satu panel final berukuran **340 baris × 129 kolom** (34 wilayah × 10 tahun aktual 2016–2025 dengan `0` nilai kosong), dilengkapi 17 sektor lapangan usaha (`A–RSTU`) serta kolom proyeksi 2026 (*forecast-as-columns*). Pemodelan ekonometrika *Walk-Forward Causal Backtest* (2019–2025, $n=231$) membuktikan **Weighted Moving Average (WMA-3)** memperoleh kesalahan paling rendah (**MAE = 1,5184 poin persentase**) dibanding rata-rata bergerak sederhana (1,6242 pp) dan regresi OLS (2,2184 pp) akibat distorsi pandemi COVID-19 tahun 2020. Klasterisasi **K-Means ($K=3$)** pada lima fitur makro skala asli menghasilkan *Silhouette Score* **0,4557** dan *Davies-Bouldin Index* **0,7246**, memetakan 2 pusat aglomerasi, 26 daerah penyangga, dan 5 daerah rentan struktural, sementara **Principal Component Analysis (PCA)** tiga komponen mempertahankan **91,04%** variansi total pada 2025. Untuk klasifikasi risiko perlambatan (*LPE < 4,20%*) dengan *Time-Based Split* (Latih 2017–2023 $n=264$, Uji 2024–2025 $n=66$) pada 16 fitur bebas *target leakage*, **Random Forest (Regularized)** meraih performa terbaik dengan akurasi uji **78,79%**, *Recall Berisiko Melambat* **73,08%**, dan *Macro-F1* **0,7779** (selisih latih-uji **+5,68 pp**), sekaligus mengonfirmasi korelasi negatif kuat kemiskinan terhadap pertumbuhan ($r = -0,7379, p = 9,58\times 10^{-7}$). Hasil akhir memetakan 16 kabupaten/kota berstatus *Tumbuh Resilien* dan 17 kabupaten/kota *Berisiko Melambat* beserta skor prioritas intervensi daerah untuk tahun 2026.

**Kata Kunci:** *Data Analytics, Ekonometrika, K-Means Clustering, Machine Learning, PCA, Random Forest, Star Schema, Sumatera Utara, WMA-3.*

## Abstract

*Socio-economic development disparities remain a structural challenge in North Sumatra Province, particularly across the industrial East Coast corridor, the agrarian Highlands and West Coast zones, and the lagging Nias Archipelago. Regional policy formulation has historically been constrained by fragmented official statistics from Statistics Indonesia (BPS), inconsistent methodology series, and the lack of an integrated forecasting platform free from data leakage. This study designs and implements **DASI-DALIS**, an integrated regional macroeconomic analytics platform built on a containerized 3-tier microservices architecture (React 19, Go 1.22+ API Gateway, Python FastAPI ML Service, and a Star Schema Data Warehouse). A deterministic ETL and multi-stage cleaning pipeline processes 25,117 raw BPS records (2016–2025) into three clean domain tables before unifying them into a final panel of **340 rows × 129 columns** (34 regions × 10 actual years, zero missing values), encompassing 17 industrial sectors (A–RSTU) and 2026 projections stored as columns. Walk-forward causal backtesting (2019–2025, n=231) demonstrates that **Weighted Moving Average (WMA-3)** achieves the lowest forecasting error (**MAE = 1.5184 pp**) compared to simple 3-year moving average (1.6242 pp) and Ordinary Least Squares regression (2.2184 pp), which is distorted by the 2020 COVID-19 contraction. Spatial segmentation using **K-Means (K=3)** across five unlogged standardized macroeconomic indicators attains a **Silhouette Score of 0.4557** and **DBI of 0.7246**, separating 2 industrial agglomerations, 26 intermediate buffer districts, and 5 structurally vulnerable regions, while three-component **PCA** retains **91.04%** of total variance in 2025. Under strict **Time-Based Split** risk classification (Train 2017–2023 n=264; Test 2024–2025 n=66) using 16 leakage-free features, **Regularized Random Forest** outperforms HistGradientBoosting, Soft Voting Ensemble, Logistic Regression, and Armijo Log-Loss Gradient Descent with **78.79%** test accuracy, **73.08%** at-risk recall, and **0.7779** Macro-F1 (+5.68 pp train-test gap). Empirical correlation confirms a strong negative association between poverty and economic growth ($r = -0.7379, p < 0.001$), classifying 16 districts as Resilient Growth and 17 as Slowdown Risk for 2026 policy prioritization.*

**Keywords:** *Data Analytics, Econometrics, K-Means Clustering, Machine Learning, North Sumatra, PCA, Random Forest, Star Schema, WMA-3.*

---

## 1. Pendahuluan

Provinsi Sumatera Utara merupakan kontributor perekonomian terbesar di Pulau Sumatera yang menaungi 33 kabupaten/kota dengan keragaman struktur geografis, demografis, dan kapasitas fiskal yang sangat lebar [1]. Berdasarkan data terbaru Produk Domestik Regional Bruto Atas Dasar Harga Konstan (PDRB ADHK) tahun 2025, laju pertumbuhan ekonomi Provinsi Sumatera Utara tercatat sebesar **4,53%**, namun rata-rata pertumbuhan antar-33 kabupaten/kota berada pada angka **4,12%** dengan disparitas antardaerah yang mencolok. Koridor perkotaan dan industri di Pantai Timur seperti Kota Medan (LPE **5,10%**, sektor dominan perdagangan 26,54%) dan Kabupaten Deli Serdang (LPE **4,55%**, sektor dominan industri pengolahan 28,47%) menumpuk konsentrasi output dan Indeks Pembangunan Manusia (IPM) tinggi di atas 80 poin. Sebaliknya, kawasan kepulauan seperti Kabupaten Nias Barat (LPE **2,23%**, kemiskinan 22,47%, pangsa pertanian 57,16%) dan Kabupaten Nias Selatan masih menghadapi ketertinggalan struktural berulang.

Dalam praktik perumusan kebijakan pembangunan oleh Badan Perencanaan Pembangunan Daerah (Bappeda) maupun Organisasi Perangkat Daerah (OPD), pengambilan keputusan berbasis bukti (*evidence-based decision making*) kerap terhambat oleh tiga masalah utama. Pertama, data resmi BPS sering tersebar dalam tabel terpisah, memiliki variasi satuan antar-indikator (juta vs miliar rupiah, tahun vs persen), serta mengalami pergeseran metodologi penghitungan IPM dari basis Sensus Penduduk 2010 (SP2010, periode 2016–2019) ke *Long Form* SP2020 (LF SP2020, periode 2020–2025) [1]. Penggabungan seri berbeda tanpa pemisahan metodologi menyebabkan lonjakan artifisial yang menyesatkan analisis tren. Kedua, studi pemetaan ketimpangan daerah terdahulu umumnya hanya menerapkan analisis klaster statis satu tahun atau regresi lintas-seksi [6], [7], [8], [9], [10], [11], belum menggabungkannya dengan sistem peramalan kausal (*walk-forward*) dan deteksi dini risiko perlambatan berbasis pembelajaran mesin. Ketiga, model klasifikasi sosial-ekonomi yang tidak disiplin dalam pemisahan waktu rentan terhadap *target leakage*—misalnya membocorkan indikator agregat tahun berjalan atau menggunakan *random split* pada data panel—sehingga akurasi saat pengujian terlihat tinggi secara semu namun gagal saat diterapkan pada tahun proyeksi nyata [2], [14].

Penelitian terdahulu telah menunjukkan potensi penerapan algoritma pembelajaran mesin pada data sosio-ekonomi Indonesia. Studi klasterisasi kabupaten/kota nasional dengan *K-Means* dan indikator PDRB menyoroti pentingnya standardisasi fitur sebelum pemetaan spasial [6], sementara perbandingan *K-Means* dan *K-Medoids* pada data kemiskinan menegaskan sensitivitas pusat klaster terhadap penciri wilayah tertinggal [7], [8]. Di Sumatera Utara sendiri, analisis faktor kemiskinan menggunakan *Principal Component Regression* mengonfirmasi adanya multikolinearitas kuat antar-variabel kemiskinan, IPM, dan pengangguran [11], sedangkan kajian nasional menghubungkan PCA dengan klastering multivariat [9], [10]. Pada ranah pemodelan prediktif *supervised*, Jurnal RESTI mendokumentasikan keunggulan keluarga metode *ensemble tree* seperti *Random Forest* pada klasifikasi ketahanan sosial-ekonomi rumah tangga [2] maupun peningkatan performa melalui seleksi fitur yang tepat [1], [3], serta penerapan arsitektur *Data Warehouse* dan *Business Intelligence* dashboard untuk integrasi informasi institusional [4], [5].

Meskipun demikian, masih terdapat **celah penelitian (*research gap*)** yang belum dijembatani secara utuh: belum adanya satu arsitektur *end-to-end* untuk tingkat kabupaten/kota Sumatera Utara yang secara bersamaan (a) menjaga kemurnian seri historis BPS dual-seri IPM dan 17 sektor lapangan usaha ke dalam skema gudang data *Star Schema* [15], (b) memilih model peramalan pertumbuhan jangka pendek berdasarkan uji *walk-forward* kausal guna mengantisipasi patahan struktural (*structural break*) COVID-19 tahun 2020 [12], (c) mengevaluasi model klasifikasi risiko perlambatan murni di atas pemisahan waktu (*Time-Based Split*) bebas *target leakage*, dan (d) menyajikannya melalui layanan *microservices* dan dashboard web interaktif siap pakai.

Berdasarkan celah tersebut, penelitian ini memberikan **empat kontribusi spesifik**:
1. **Pipeline ETL, Cleaning 11 Tahap & Panel Terpadu `340 × 129`**: Mengubah 25.117 baris data mentah BPS menjadi 3 tabel bersih per domain (`provinsi_sumut`, `kabupaten_kota`, `sektor_lapangan_usaha`) dan menyatukannya menjadi panel panel final `340 × 129` dengan **prediksi disimpan sebagai kolom** (*forecast-as-columns*), sehingga baris observasi murni 2016–2025 tidak tercampur dengan baris proyeksi 2026.
2. **Komparasi Empiris Ekonometrika & Optimisasi Numerik**: Membuktikan keunggulan *Weighted Moving Average* 3 tahun (**WMA-3**, MAE `1,5184 pp`) terhadap regresi OLS (`2,2184 pp`) melalui *walk-forward backtest*, dilengkapi implementasi numerik *Gradient Descent + Armijo Backtracking Line Search* (`Log-Loss` & `Squared Loss`) serta *Subgradient Descent L1* [25], [26].
3. **Pemetaan Ketimpangan Multi-Metrik & Klasifikasi Risiko Bebas Leakage**: Mengonfirmasi jumlah klaster optimal $K=3$ dengan empat indeks validitas (*Silhouette*, *DBI*, *Calinski-Harabasz*, *Elbow Chord Distance*) serta membandingkan empat algoritma klasifikasi di bawah *Time-Based Split* ketat (2017–2023 vs 2024–2025) dengan *Random Forest Regularized* sebagai model utama (`78,79%`).
4. **Sistem Pendukung Keputusan Terpadu (*PASOGIT / DASI-DALIS*)**: Menggabungkan *Skor Risiko Komposit* (0–100), *TrendClassifier*, dan *PriorityScorer* (*Gap & Dynamic Urgency*) dalam platform *React 19 + Go 1.22+ + FastAPI + SQLite/PostgreSQL* lengkap dengan *offline empirical fallback*.

---

## 2. Tinjauan Pustaka dan Landasan Matematis

Penelitian ini memadukan prinsip *Data Analytics Lifecycle*—mulai dari akuisisi data, pembersihan dan rekayasa fitur, analisis statistik multivariat, pemodelan prediktif dan deskriptif, hingga penyajian *Business Intelligence* [16], [17].

### 2.1. Audit Kualitas Data, Outlier Struktural, dan Transformasi Fitur
Data statistik resmi daerah sering mengandung nilai anomali akibat pencatatan atau heterogenitas geografis. Untuk mendeteksi pencilan secara objektif tanpa merusak nilai riil daerah tertinggal, penelitian ini memadukan dua metode kuantil yang kokoh: **Tukey Interquartile Range (IQR)** dengan batas $[Q_1 - 1,5\cdot \text{IQR},\; Q_3 + 1,5\cdot \text{IQR}]$ [18] dan **Modified Z-Score berbasis Median Absolute Deviation (MAD)** karena deviasi standar sangat sensitif terhadap ekor distribusi [19]. Nilai $M_i$ dihitung sebagai:

$$M_i = \frac{0,6745\,(x_i - \tilde{x})}{\text{median}(|x - \tilde{x}|)}$$

dengan observasi ditandai sebagai pencilan statistik jika $|M_i| > 3,5$. Pada data pembangunan daerah, pencilan di Kepulauan Nias **dipertahankan** (*flagged*, bukan dihapus) karena merepresentasikan kesenjangan riil kebijakan publik. Selanjutnya, fitur bernilai moneter besar (`pdrb_adhk`, `pdrb_adhb`, `pdrb_perkapita_adhk`) ditransformasi menggunakan $\log(1+x)$, sedangkan standardisasi fitur klaster dan PCA memakai *Z-Score* [17].

### 2.2. Statistika Multivariat: Korelasi Pearson dan Principal Component Analysis (PCA)
Untuk mengukur arah dan kekuatan asosiasi linear antar-indikator makroekonomi sebelum pemodelan, dihitung koefisien korelasi momen-produk Pearson $r_{xy}$ disertai pengujian signifikansi statistik dua arah menggunakan distribusi $t$-Student dengan derajat kebebasan $df = n - 2$ pada taraf $\alpha = 0,05$:

$$r_{xy} = \frac{\sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum_{i=1}^n (x_i - \bar{x})^2 \sum_{i=1}^n (y_i - \bar{y})^2}}, \qquad t = \frac{r_{xy}\sqrt{n-2}}{\sqrt{1 - r_{xy}^2}}$$

Untuk mengatasi multikolinearitas tinggi antara PDRB, IPM, kemiskinan, dan pengangguran [11], diterapkan **Principal Component Analysis (PCA)** pada matriks data terstandardisasi $\mathbf{Z}$ melalui dekomposisi eigen matriks kovariansi $\mathbf{\Sigma} = \frac{1}{n-1}\mathbf{Z}^T\mathbf{Z}$ [20]:

$$\mathbf{\Sigma} \mathbf{v}_j = \lambda_j \mathbf{v}_j, \qquad \text{EVR}_k = \frac{\sum_{j=1}^k \lambda_j}{\sum_{j=1}^p \lambda_j}$$

dengan $\mathbf{v}_j$ adalah vektor beban (*loading vector*) komponen utama ke-$j$ dan $\text{EVR}_k$ menyatakan proporsi variansi kumulatif yang berhasil dipertahankan oleh $k=3$ komponen ortogonal.

### 2.3. Ekonometrika Runtun Waktu: OLS Linear Regression dan Weighted Moving Average (WMA-3)
Dalam analisis lintasan jangka panjang, **Regresi Linier Ordinary Least Squares (OLS)** memodelkan variabel target pertumbuhan $y_t$ terhadap indeks waktu $t$ [12], [17]:

$$\hat{y}_t = \beta_0 + \beta_1 t, \qquad \beta_1 = \frac{\sum_{t}(t - \bar{t})(y_t - \bar{y})}{\sum_{t}(t - \bar{t})^2}, \qquad \beta_0 = \bar{y} - \beta_1 \bar{t}$$

Walaupun berguna untuk membaca kemiringan tren (*slope* $\beta_1$), OLS bersifat global sehingga rentan tertarik ke bawah apabila terjadi guncangan satu tahun yang ekstrem (seperti kontraksi pandemi COVID-19 pada 2020). Sebagai pembanding jangka pendek yang adaptif, **Weighted Moving Average 3 Tahun (WMA-3)** membobot tiga observasi aktual terakhir secara menanjak [12]:

$$\hat{y}_{t+1}^{\text{WMA3}} = 0,5\,y_t + 0,3\,y_{t-1} + 0,2\,y_{t-2}$$

Pembuktian akurasi dilakukan menggunakan *Walk-Forward Causal Backtest* dengan metrik **Mean Absolute Error (MAE)**: $\text{MAE} = \frac{1}{N}\sum |\hat{y}_{t+1} - y_{t+1}|$.

### 2.4. Unsupervised Clustering: K-Means dan Evaluasi Multi-Metrik
Segmentasi daerah dilakukan menggunakan **K-Means Clustering** yang meminimalkan fungsi objektif *Within-Cluster Sum of Squares* (*Inertia* / SSE) [21]:

$$J = \sum_{k=1}^{K} \sum_{\mathbf{z}_i \in C_k} \|\mathbf{z}_i - \boldsymbol{\mu}_k\|_2^2$$

Validasi jumlah klaster optimal $K \in \{2,3,4,5,6\}$ tidak dilakukan secara subjektif, melainkan diukur serentak memakai empat kriteria:
1. **Silhouette Coefficient** $s(i) = \frac{b(i) - a(i)}{\max(a(i), b(i))} \in [-1, 1]$ (semakin tinggi semakin kompak dan terpisah) [22].
2. **Davies-Bouldin Index (DBI)** yang mengukur rasio sebaran intra-klaster terhadap jarak antar-centroid (semakin kecil semakin baik) [23].
3. **Calinski-Harabasz Index (CH)** sebagai rasio dispersi antar-klaster terhadap intra-klaster (semakin tinggi semakin tajam).
4. **Elbow Chord Distance** pada kurva $\text{SSE}_k$.

### 2.5. Supervised Risk Classification & Optimisasi Numerik Berbasis Gradien
Untuk mendeteksi daerah yang terancam melambat pada tahun berikutnya, klasifikasi biner merumuskan dua kelas berbasis ambang pertumbuhan regional ($4,20\%$): *Berisiko Melambat* ($y=1$ jika $\text{LPE} < 4,20\%$) dan *Tumbuh Resilien* ($y=0$ jika $\text{LPE} \ge 4,20\%$). Model utama **Random Forest** [14] membangun ansambel $B$ pohon keputusan terdekorrelasi dari sampel *bootstrap* dengan pemilihan fitur acak di setiap simpul (*node splitting*) menggunakan kriteria pengurangan ketidakmurnian Gini, dan dibatasi kedalamannya (`max_depth=3`, `min_samples_leaf=10`) guna mencegah *overfitting* pada data panel berukuran menengah [2], [16]. Sebagai pembanding diuji **HistGradientBoosting** [24], **Logistic Regression**, **Soft Voting Ensemble**, serta implementasi optimisasi *white-box* **Gradient Descent dengan Armijo Backtracking Line Search** untuk meminimalkan *Negative Log-Likelihood (Log-Loss)* terregularisasi $L_2$:

$$L(\mathbf{w}, b) = -\frac{1}{n}\sum_{i=1}^n \left[y_i \log(\hat{p}_i) + (1-y_i)\log(1-\hat{p}_i)\right] + \frac{\lambda}{2}\|\mathbf{w}\|_2^2$$

dengan aturan *Armijo Backtracking* memperbarui ukuran langkah $\gamma \leftarrow \beta \gamma$ ($\beta = 0,5$) hingga syarat $f(\mathbf{x} - \gamma \nabla f) \le f(\mathbf{x}) - \alpha \gamma \|\nabla f\|_2^2$ ($\alpha = 0,2$) terpenuhi [25]. Selain itu, **Subgradient Descent ($L_1$/MAE)** dengan *diminishing step size* $\gamma_t = a/\sqrt{t}$ diimplementasikan sebagai estimator regresi non-diferensiabel yang tahan pencilan [26].

---

## 3. Metodologi Penelitian dan Arsitektur Sistem

### 3.1. Sumber Data dan Pipeline Pembersihan 11 Tahap (`etl/clean_dataset.py`)
Data penelitian bersumber dari portal resmi dan publikasi elektronik BPS Provinsi Sumatera Utara (*Sumatera Utara Dalam Angka* dan *Statistik Daerah*) rentang **2016–2025** [1]. Berkas mentah `data/raw/data_bps_sumut_2016_2025_long.csv` berisi **25.117 baris × 15 kolom** dengan format memanjang (*long format*). Modul `etl/clean_dataset.py` menerapkan 11 tahap pembersihan terverifikasi:
1. **Sanitasi Teks & Entitas HTML**: Membersihkan *whitespace* ganda, karakter kontrol, dan entitas HTML (*unquoted labels*).
2. **Validasi Pemetaan Geografi 1:1**: Memetakan tepat **34 entitas wilayah** (`1200` Provinsi Sumatera Utara serta `1201–1278` untuk 33 kabupaten/kota) dan menolak baris anomali di luar cakupan.
3. **Koreksi Satuan & Skala**: Menyeragamkan satuan (misalnya koreksi label `Tahun` pada persentase kemiskinan/TPT menjadi `Persen`, dan menyamakan konversi `Juta` menjadi `Miliar` Rupiah pada seluruh seri PDRB).
4. **Pemetaan `466` Variasi Kategori menjadi 17 Sektor KBLI (`A–RSTU`)**: Menyatukan variasi penulisan label sektor BPS ke kode standar 17 lapangan usaha beserta pembagian makro **Primer (`A, B`)**, **Sekunder (`C, D, E, F`)**, dan **Tersier (`G` s.d. `RSTU`)**.
5. **Pemisahan Seri Metodologi Dual-IPM & PDRB/Kapita**: Memisahkan secara eksplisit `IPM_SP2010` (2016–2019) vs `IPM_LF_SP2020` (2020–2025) serta mendeteksi seri `pdrb_perkapita_adhk` agar tidak tertimpa nilai salah satuan.
6. **Penanganan Nol Struktural Sektor `E`**: Nilai kosong pada Sektor `E` (Pengadaan Air, Pengelolaan Sampah) di kabupaten tertentu tanpa entitas usaha terkait ditetapkan sebagai nol struktural (`0,0`) berbasis logika domain, bukan diimputasi sembarangan.
7. **Deduplikasi Berbasis Prioritas Sumber**: Jika terdapat entri ganda untuk `(kode_wilayah, tahun, indikator)`, sistem memilih baris dengan prioritas metode resmi tertinggi (*API Dinamis/Statis terverifikasi > PDF*).
8. **Pemisahan 3 Tabel Bersih (`data/cleaned/`)**: Menghasilkan `provinsi_sumut.csv` (**10 × 26**), `kabupaten_kota.csv` (**330 × 22**), dan `sektor_lapangan_usaha.csv` (**5.780 × 15**).
9. **Rekonsiliasi Penjumlahan 17 Sektor**: Memastikan $\sum_{s=A}^{RSTU} \text{PDRB}_s \approx \text{PDRB Total}$ dengan selisih absolut minimal.
10. **Flagging Pencilan Dual-Method**: Menambahkan indikator `flag_outlier_iqr` dan `flag_outlier_mad` tanpa menghapus data riil Kepulauan Nias.
11. **Verifikasi Pengujian Unit Otomatis**: Dikawal oleh `etl/tests/test_clean_dataset.py`.

### 3.2. Processing, Feature Engineering, dan Forecast-as-Columns (`etl/process_dataset.py`)
Tahap pemrosesan menggabungkan ketiga CSV bersih dari `data/cleaned/` menjadi tepat satu dataset panel akhir `data/processed/dataset_ekonomi_sumut_final.csv` (identik checksum SHA-256 dengan salinannya di `app/ml/data/`). Berbeda dengan rancangan lama yang menambahkan tahun 2026 sebagai baris baru (menyebabkan tercampurnya data aktual dan prediksi saat agregasi), skema final menggunakan paradigma **Forecast-as-Columns** sehingga total baris murni **340 baris aktual** (34 wilayah × 10 tahun) dengan **129 kolom** dan **`0` nilai kosong (`null`)**.

| Tahap Pipeline | Berkas Input / Modul | Dimensi Keluaran | Keterangan Teknis Utama |
|---|---|---|---|
| Data Mentah BPS | `data_bps_sumut_2016_2025_long.csv` | `25.117 × 15` | Format *long* gabungan 8 indikator & variasi nama sektor. |
| Data Cleaning (`11` tahap) | `etl/clean_dataset.py` | 3 CSV (`10×26`, `330×22`, `5.780×15`) | Pemisahan Provinsi, Kab/Kota, & 17 Sektor + *flagging* IQR/MAD. |
| Data Processing | `etl/process_dataset.py` | **1 CSV (`340 × 129`)** | Imputasi rasio terkontrol (`0 null`), pivot 17 sektor, `log1p`, `Z-Score`, & 17 kolom prediksi. |
| Warehouse Loader | `warehouse/build_warehouse.py` | `warehouse.sqlite` (340 *fact rows*) | Star Schema: `dim_wilayah` (34), `dim_waktu` (10), `dim_indikator` (7), `fact_ekonomi_wilayah`. |

### 3.3. Arsitektur Microservices 3-Tier & Star Schema
Platform **DASI-DALIS** dirancang modular dalam kontainer terisolasi (`docker-compose.yml`) dengan alur data berikut [15]:

```
[BPS Long CSV] ─► [etl/clean + process] ─► [340 x 129 CSV + SQLite/PostgreSQL Star Schema]
                                                        │
                                                        ▼
[React 19 Dashboard :3000] ◄──(HTTP/JSON)──► [Go 1.22+ Gateway :8080] ◄──► [FastAPI ML Service :8000]
```

- **Presentation Tier (`app/frontend/`)**: React 19 + Vite + Chart.js (`PASOGIT Playful Bento UI`) dilengkapi filter rentang waktu (`Max 2016–2026`, `3Yrs`, rentang kustom), `DataWarehouseExplorer`, `MachineLearningStudio` (simulator *what-if* 16 fitur), `RegionQuickModal`, dan cadangan empiris offline (`fallbackData.js`) yang disinkronkan langsung dari `EkonomiService`.
- **Gateway Tier (`app/backend/`)**: Go 1.22+ yang melayani *reverse proxy*, unggah berkas, CORS/recovery middleware, dan pengecekan kesehatan layanan.
- **Analytics/ML Tier (`app/ml/` & `models/`)**: Python 3.12 FastAPI berisi `EkonomiService` dan seluruh modul pemodelan (`prediction.py`, `factor_analysis.py`, `classification.py`, `supervised_classification.py`, `optimization.py`, `priority.py`).

### 3.4. Protokol Evaluasi dan Reproduksibilitas Model
Untuk menjamin ketahanan terhadap kebocoran masa depan (*zero target leakage*) [2], [14]:
1. **Peramalan Pertumbuhan (`WMA-3` vs `OLS` vs `MA-3`)**: Dievaluasi dengan *Walk-Forward Causal Backtest* pada rentang 2019–2025 ($n = 33 \times 7 = 231$ prediksi kabupaten/kota). Memprediksi tahun $t+1$ hanya diizinkan memakai data aktual $\le t$.
2. **Klasifikasi Risiko (`EconomicRiskClassifier`)**: Memakai **Time-Based Split** murni: seluruh observasi **2017–2023 ($n=264$)** sebagai data latih (*training*) + validasi silang 5-lipat (*5-Fold CV*), dan seluruh observasi **2024–2025 ($n=66$)** sebagai data uji (*out-of-time test*). Fitur berjumlah **16 prediktor bebas *leakage*** setelah menghapus variabel bocor (`prov_lpe_lag1`). Ambang keputusan probabilitas disetel pada `RISK_THRESHOLD = 0,43` dengan target minimum operasional *Recall Berisiko Melambat* $\ge 70\%$.
3. **Hyperparameter Model Terpilih**:
   - **Random Forest (Regularized)**: `n_estimators=180`, `max_depth=3`, `min_samples_leaf=10`, `min_samples_split=14`, `max_features='sqrt'`, `class_weight='balanced'`, `random_state=42`.
   - **HistGradientBoosting (Regularized)**: `max_iter=35`, `max_depth=2`, `learning_rate=0,05`, `l2_regularization=5,0`.
   - **Logistic Regression**: `C=0,25`, `class_weight='balanced'`, didahului `StandardScaler`.
   - **Soft Voting Ensemble**: Kombinasi bobot probabilitas rata-rata dari ketiganya.

---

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

## 5. Kesimpulan

Penelitian ini berhasil merancang, memvalidasi, dan menerapkan **DASI-DALIS**, sistem analisis makroekonomi terpadu berbasis *Machine Learning*, ekonometrika, *Data Warehouse Star Schema*, dan arsitektur *microservices* untuk Provinsi Sumatera Utara:
1. Pipeline pembersihan 11 tahap (`etl/clean_dataset.py`) dan pemrosesan (`etl/process_dataset.py`) mengubah 25.117 baris data mentah BPS (2016–2025) menjadi tiga berkas bersih serta **1 dataset panel final `340 × 129`** (`0` nilai kosong) dengan proyeksi 2026 disimpan langsung sebagai kolom.
2. Pada uji *Walk-Forward Causal Backtest* ($n=231$), model **WMA-3** meraih galat terendah (**MAE = 1,5184 pp**) dibanding *MA-3* (`1,6242 pp`) maupun *OLS* (`2,2184 pp`) yang terdistorsi kontraksi COVID-19 2020.
3. Segmentasi **K-Means ($K=3$)** pada 5 fitur skala asli tervalidasi paling optimal dengan **Silhouette Score 0,4557** dan **DBI 0,7246**, sementara **PCA** 3 komponen menjelaskan **91,04%** variansi tahun 2025 dan korelasi Pearson membuktikan kemiskinan berkorelasi negatif kuat terhadap pertumbuhan ($r = -0,7379, p < 0,001$).
4. Pada evaluasi ketat *Time-Based Split* bebas *target leakage*, **Random Forest (Regularized)** menjadi model klasifikasi risiko terbaik dengan akurasi uji **78,79%**, *Recall* **73,08%**, dan *Macro-F1* **0,7779**, memetakan **16 daerah *Tumbuh Resilien*** dan **17 daerah *Berisiko Melambat*** untuk tahun 2026.

Untuk pengembangan lanjutan, integrasi *early-warning* ke API dinamis BPS secara berkala triwulanan, penyertaan variabel fiskal APBD (belanja modal per daerah), serta ekspansi uji kegunaan pengguna (*System Usability Scale*) secara longitudinal bersama Bappeda kabupaten/kota akan semakin memperkuat adopsi sistem di pemerintahan daerah.

---

## 6. Ketersediaan Data, Etika Penelitian, dan Pengungkapan Penggunaan AI

- **Ketersediaan Data dan Reproduksibilitas**: Seluruh kode pipeline ETL (`etl/`), data bersih (`data/cleaned/`) dan final (`data/processed/dataset_ekonomi_sumut_final.csv`), lima notebook berurutan (`notebooks/01` s.d. `05`), modul pemodelan (`models/`), skema gudang data (`warehouse/`), aplikasi web (`app/`), serta 30 pengujian otomatis (`pytest`) terdokumentasi di repositori kelompok (`da-ds-2026-kelompok-08`) sehingga seluruh angka di dalam naskah dapat direproduksi secara deterministik. Data bersumber dari publikasi resmi BPS Provinsi Sumatera Utara (2016–2025).
- **Etika Penelitian**: Penelitian memanfaatkan data makroekonomi agregat publik tingkat provinsi dan kabupaten/kota tanpa melibatkan data identitas pribadi maupun intervensi subjek manusia, sehingga memenuhi prinsip etika privasi data.
- **Pengungkapan Penggunaan AI (*AI Disclosure*)**: Perangkat bantu pemrograman (*AI coding assistant*) dimanfaatkan secara terbatas pada tahap akselerasi rekayasa perangkat lunak, pembersihan kode, penyusunan pengujian otomatis, dan penyuntingan redaksional; seluruh formulasi matematis, validasi bebas *target leakage*, verifikasi numerik terhadap dataset BPS, dan analisis kebijakan diperiksa serta dipertanggungjawabkan sepenuhnya oleh tim penulis.

---

## Daftar Pustaka

1. [1] D. Ariatmanto and A. M. Rifai, "The Impact of Feature Extraction in Random Forest Classifier for Fake News Detection," *Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)*, vol. 8, no. 6, pp. 730–736, Dec. 2024.
2. [2] Rais, A. M. Soleh, and B. Susetyo, "Rotation Double Random Forest Algorithm to Predict The Food Insecurity Status of Households," *Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)*, vol. 8, no. 1, pp. 33–41, Feb. 2024.
3. [3] M. F. Fakhrezi, A. F. Rochim, and D. M. K. Nugraheni, "Comparison of Sentiment Analysis Methods Based on Accuracy Value. Case Study: Twitter Mentions of Academic Article," *Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)*, vol. 7, no. 1, pp. 161–167, 2023.
4. [4] R. A. Putri, P. H. Putra, and R. R. Suryono, "The Integrated Information System Implementation Strategy in Korlantas Polri Based on the Zachman Framework Approach," *Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)*, vol. 7, no. 2, 2023.
5. [5] A. K. Prajapati, Y. Mishra, S. Nigam, and P. Lakhare, "Solution of the Data Load Issue in Business Intelligence Tools: QlikView Live Case Study," *Journal of Systems Engineering and Information Technology (JOSEIT)*, vol. 3, no. 2, 2024.
6. [6] "Clustering Regencies in Indonesia for Regional Mapping Using the K-Means Algorithm," *MALCOM: Indonesian Journal of Machine Learning and Computer Science*, vol. 5, no. 3, pp. 1143–1151, Jul. 2025, doi: 10.57152/malcom.v5i3.2206.
7. [7] N. T. Luchia et al., "Perbandingan K-Means dan K-Medoids Pada Pengelompokan Data Miskin di Indonesia," *MALCOM: Indonesian Journal of Machine Learning and Computer Science*, vol. 2, no. 2, pp. 35–41, Oct. 2022, doi: 10.57152/malcom.v2i2.422.
8. [8] D. Syaputri, P. H. Noprita, and S. Romelah, "Implementasi Algoritma K-Means untuk Pengelompokan Distribusi Sosial Ekonomi Masyarakat Berdasarkan Demografi Kependudukan," *MALCOM: Indonesian Journal of Machine Learning and Computer Science*, vol. 1, no. 1, pp. 1–6, Apr. 2021.
9. [9] "Analisis Tingkat Kemiskinan di Indonesia Menggunakan Pendekatan PCA dan K-Medoids Clustering Tahun 2022–2023," *Emerging Statistics and Data Science Journal*, vol. 3, no. 3, doi: 10.20885/esds.vol3.iss.3.art26.
10. [10] "Application of the PCA Method to Identify Factors Affecting Poverty Rates in West Kalimantan," *Jurnal Forum Analisis Statistik (FORMASI)*, vol. 3, no. 1, 2023, doi: 10.57059/formasi.v3i1.47.
11. [11] "Analisis Faktor Kemiskinan di Provinsi Sumatera Utara Berdasarkan Regresi Komponen Utama," *VARIANCE: Journal of Statistics and Its Applications*, vol. 6, no. 1, pp. 63–74, 2024, doi: 10.30598/variancevol6iss1page63-74.
12. [12] "Forecasting Tingkat Inflasi Year-on-Year Indonesia Dengan Metode Weighted Moving Average (WMA)," *UJMC (Unisda Journal of Mathematics and Computer Science)*, 2022.
13. [13] "Analisis Pengaruh Pertumbuhan Ekonomi Terhadap Kemiskinan di Indonesia," *HEI EMA: Jurnal Riset Hukum Ekonomi Islam, Ekonomi, Manajemen, dan Akuntansi*, vol. 3, no. 2, 2024, doi: 10.61393/heiema.v3i2.233.
14. [14] L. Breiman, "Random forests," *Machine Learning*, vol. 45, no. 1, pp. 5–32, 2001.
15. [15] R. Kimball and M. Ross, *The Data Warehouse Toolkit: The Definitive Guide to Dimensional Modeling*, 3rd ed. Indianapolis, IN, USA: Wiley, 2013.
16. [16] F. Pedregosa et al., "Scikit-learn: Machine learning in Python," *Journal of Machine Learning Research*, vol. 12, pp. 2825–2830, 2011.
17. [17] G. James, D. Witten, T. Hastie, and R. Tibshirani, *An Introduction to Statistical Learning: With Applications in R*, 2nd ed. New York, NY, USA: Springer, 2021.
18. [18] J. W. Tukey, *Exploratory Data Analysis*. Reading, MA, USA: Addison-Wesley, 1977.
19. [19] C. Leys, C. Ley, O. Klein, P. Bernard, and L. Licata, "Detecting outliers: Do not use standard deviation around the mean, use absolute deviation around the median," *Journal of Experimental Social Psychology*, vol. 49, no. 4, pp. 764–766, 2013.
20. [20] I. T. Jolliffe and J. Cadima, "Principal component analysis: A review and recent developments," *Philosophical Transactions of the Royal Society A*, vol. 374, no. 2065, 2016.
21. [21] J. MacQueen, "Some methods for classification and analysis of multivariate observations," in *Proc. 5th Berkeley Symp. Math. Statist. Probab.*, vol. 1, pp. 281–297, 1967.
22. [22] P. J. Rousseeuw, "Silhouettes: A graphical aid to the interpretation and validation of cluster analysis," *Journal of Computational and Applied Mathematics*, vol. 20, pp. 53–65, 1987.
23. [23] D. L. Davies and D. W. Bouldin, "A cluster separation measure," *IEEE Transactions on Pattern Analysis and Machine Intelligence*, vol. PAMI-1, no. 2, pp. 224–227, 1979.
24. [24] J. H. Friedman, "Greedy function approximation: A gradient boosting machine," *The Annals of Statistics*, vol. 29, no. 5, pp. 1189–1232, 2001.
25. [25] L. Armijo, "Minimization of functions having Lipschitz continuous first partial derivatives," *Pacific Journal of Mathematics*, vol. 16, no. 1, pp. 1–3, 1966.
26. [26] S. Boyd and L. Vandenberghe, *Convex Optimization*. Cambridge, U.K.: Cambridge University Press, 2004.
27. [27] Badan Pusat Statistik Provinsi Sumatera Utara, *Provinsi Sumatera Utara Dalam Angka 2021–2025*. Medan: BPS Provinsi Sumatera Utara, 2025.

# Draf Bagian 1: Pendahuluan & Tinjauan Pustaka (Milestone M04–M05 / CP2)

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

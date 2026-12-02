# Machine Learning & Econometric Modeling - DASI-DALIS

Dokumentasi ini menjelaskan metodologi matematis, algoritma Machine Learning, serta teknik ekonometrika yang diimplementasikan pada layanan **ML Service** DASI-DALIS.

---
## 1. Proyeksi Pertumbuhan Ekonomi (Forecasting Models)

### 1.1. Regresi Linier OLS (Ordinary Least Squares)
Model regresi linier digunakan untuk memodelkan tren historis laju pertumbuhan ekonomi dan output riil:

$$\hat{y}_t = \beta_0 + \beta_1 \cdot t$$

Di mana:
- $t$ adalah variabel waktu (tahun: $2021, 2022, \dots, 2025$).
- $\hat{y}_t$ adalah estimasi nilai indikator pada tahun $t$.
- Koefisien kemiringan (*slope*) $\beta_1$ dan intersep $\beta_0$ dihitung dengan meminimalkan jumlah kuadrat residual (*Sum of Squared Errors*):

$$\beta_1 = \frac{\sum_{i=1}^n (t_i - \bar{t})(y_i - \bar{y})}{\sum_{i=1}^n (t_i - \bar{t})^2}, \quad \beta_0 = \bar{y} - \beta_1 \bar{t}$$

### 1.2. Evaluasi Kebaikan Model ($R^2$ Score & MSE)
Kualitas model diuji menggunakan koefisien determinasi ($R^2$):

$$R^2 = 1 - \frac{\sum_{i=1}^n (y_i - \hat{y}_i)^2}{\sum_{i=1}^n (y_i - \bar{y})^2}$$

Dan *Mean Squared Error* (MSE):

$$\text{MSE} = \frac{1}{n} \sum_{i=1}^n (y_i - \hat{y}_i)^2$$

### 1.3. Weighted Moving Average (Acuan Metodologi BPS)
Selain regresi linier, digunakan proyeksi rata-rata bergerak berbobot 3 tahun terakhir:

$$\hat{y}_{t+1} = \frac{1 \cdot y_{t-2} + 2 \cdot y_{t-1} + 3 \cdot y_t}{1 + 2 + 3}$$

Model ini memberikan bobot lebih besar pada tahun-tahun terakhir untuk menangkap momentum pemulihan pascapandemi secara realistis.

---
## 2. Klasterisasi Profil Wilayah (K-Means Clustering)

### 2.1. Standardisasi Fitur
Karena indikator memiliki skala satuan yang berbeda (% vs Miliar Rupiah vs Indeks), seluruh fitur distandardisasi menggunakan Z-score:

$$z_{ij} = \frac{x_{ij} - \mu_j}{\sigma_j}$$

### 2.2. Algoritma K-Means ($K=3$)
Mengelompokkan 33 Kabupaten/Kota ke dalam 3 profil ekonomi (*Tinggi*, *Menengah*, *Rendah/Berisiko*) dengan meminimalkan *Within-Cluster Sum of Squares* (WCSS / Inertia):

$$\text{Inertia} = \sum_{k=1}^K \sum_{x \in C_k} \| x - \mu_k \|^2$$

### 2.3. Evaluasi Kualitas Klaster (Silhouette Score)
Untuk mengukur seberapa baik pemisahan antarklaster:

$$s(i) = \frac{b(i) - a(i)}{\max(a(i), b(i))}$$

Di mana:
- $a(i)$ adalah rata-rata jarak sampel $i$ ke semua sampel lain dalam klaster yang sama.
- $b(i)$ adalah rata-rata jarak terkecil sampel $i$ ke klaster tetangga terdekat.

---
## 3. Analisis Faktor & Reduksi Dimensi (PCA)

### 3.1. Principal Component Analysis
PCA digunakan untuk mereduksi 7 indikator ekonomi menjadi komponen utama independen yang tidak saling berkorelasi:

$$\mathbf{Z} = \mathbf{X} \mathbf{W}$$

Di mana $\mathbf{W}$ adalah matriks vektor eigen (*eigenvectors*) dari matriks kovariansi fitur $\mathbf{\Sigma}$. Komponen diurutkan berdasarkan nilai eigen (*eigenvalues*) $\lambda_k$, yang mencerminkan proporsi variansi data yang dijelaskan (*Explained Variance Ratio*):

$$\text{Explained Variance Ratio}_k = \frac{\lambda_k}{\sum_{j=1}^p \lambda_j}$$

---
## 4. Analisis Korelasi Pearson & Signifikansi Statistik

Korelasi antar-indikator makroekonomi dihitung menggunakan koefisien korelasi momen-produk Pearson:

$$r_{xy} = \frac{\sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum_{i=1}^n (x_i - \bar{x})^2} \sqrt{\sum_{i=1}^n (y_i - \bar{y})^2}}$$

Signifikansi statistik diuji dengan distribusi t-Student ($n - 2$ derajat kebebasan):

$$t = r \sqrt{\frac{n - 2}{1 - r^2}}$$

Korelasi dianggap signifikan secara statistik jika nilai $p < 0.05$.

---
## 5. Model Penilaian Prioritas Pembangunan (Gap Analysis)

Kesenjangan kinerja indikator $j$ pada Kabupaten/Kota $i$ dihitung relatif terhadap tolok ukur rata-rata Provinsi ($\text{Prov}_j$):

$$\text{Gap}_{ij} = \text{Nilai}_{ij} - \text{Prov}_j$$

Kategori rekomendasi intervensi:
- **Indikator dengan arah baik naik** (Pertumbuhan, PDRB, IPM, TPAK):
  - Jika $\text{Gap}_{ij} < 0 \rightarrow$ **Perlu Ditingkatkan** (peringkat prioritas berdasarkan besaran defisit).
  - Jika $\text{Gap}_{ij} \ge 0 \rightarrow$ **Pertahankan / Unggul**.
- **Indikator dengan arah baik turun** (Kemiskinan, Pengangguran/TPT):
  - Jika $\text{Gap}_{ij} > 0 \rightarrow$ **Perlu Ditingkatkan / Diturunkan**.
  - Jika $\text{Gap}_{ij} \le 0 \rightarrow$ **Pertahankan / Kondisi Baik**.
# Machine Learning & Econometric Models - DASI-DALIS

Folder ini memuat implementasi model *Machine Learning*, ekonometrika, dan reduksi dimensi yang digunakan dalam sistem DASI-DALIS untuk analisis makroekonomi 33 Kabupaten/Kota di Sumatera Utara.

Implementasi ini selaras dengan silabus perkuliahan **Data Analytics & Data Science**:
* **Week 4 & 5**: Data Preprocessing, Normalisasi Z-Score, Feature Scaling.
* **Week 6**: Statistical Analytics, Pearson Correlation, PCA, Linear Regression, and K-Means Clustering.

---

## 1. Daftar Model

| Modul | Model / Algoritma | Pustaka | Fungsi Utama |
|---|---|---|---|
| [`prediction.py`](./prediction.py) | **Regresi Linier OLS** & **WMA-3** | `scikit-learn`, `numpy` | Proyeksi pertumbuhan ekonomi jangka pendek & evaluasi $R^2$/MSE |
| [`classification.py`](./classification.py) | **K-Means Clustering** ($K=3$) | `scikit-learn` | Pengelompokan 33 Kabupaten/Kota ke profil ekonomi Tinggi, Menengah, Berisiko |
| [`classification.py`](./classification.py) | **Trend Trajectory Classifier** | `numpy` | Klasifikasi momentum deret waktu (*Tumbuh*, *Stagnan*, *Berisiko Melambat*) |
| [`factor_analysis.py`](./factor_analysis.py) | **Principal Component Analysis (PCA)** | `scikit-learn` | Reduksi multi-indikator menjadi 3 komponen utama ortogonal |
| [`factor_analysis.py`](./factor_analysis.py) | **Korelasi Pearson & Uji t-Student** | `scipy.stats` | Pengujian korelasi statistik dan signifikansi ($p < 0.05$) terhadap pertumbuhan |
| [`priority.py`](./priority.py) | **Regional Gap & Dynamic Urgency Model** | `pandas` | Penilaian prioritas intervensi vs sektor unggulan berbasis gap dan tren ML |

---

## 2. Menjalankan Evaluasi Model Mandiri

Jalankan skrip evaluasi:
```bash
python train_and_evaluate.py
```
Hasil evaluasi statistik, Silhouette Score, $R^2$, dan matriks korelasi akan dicetak di terminal dan disimpan di `metrics_summary.json`.
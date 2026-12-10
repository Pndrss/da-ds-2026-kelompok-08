/**
 * DASI-DALIS - Empirical Reference Fallback Dataset
 * Generated deterministically from:
 * - data/processed/dataset_ekonomi_sumut_final.csv (340 rows: 34 Wilayah [1 Provinsi + 33 Kab/Kota] x 2016-2025 Aktual + Prediksi 2026 sebagai kolom, 129 kolom)
 * - models/supervised_classification.py (Regularized No-Leakage RF / HGB / LR / Voting) + WMA-3 Primary Forecast
 */

export const PROVINSI_BENCHMARK = {
  "pdrb": 661204.18,
  "lpe": 4.53,
  "ipm": 76.47,
  "kemiskinan": 7.36,
  "tpt": 5.32,
  "tpak": 72.29
};

export const REGIONS_33 = [
  {
    "kode_wilayah": 1201,
    "nama_wilayah": "Nias",
    "cluster": "nias",
    "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
    "pdrb": 3072.05,
    "pdrb_adhb": 5668.82,
    "pdrb_perkapita": 19503.0,
    "lpe": 3.63,
    "lpe_2024": 3.89,
    "prediksi_2026": 3.75,
    "prediksi_ols_2026": 2.79,
    "prediksi_wma3_2026": 3.75,
    "skor_risiko": 42.3,
    "kategori_risiko": "Sedang",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.464,
    "ipm": 66.79,
    "kemiskinan": 14.51,
    "tpt": 2.08,
    "tpak": 77.37,
    "share_primer": 60.08,
    "share_sekunder": 9.96,
    "share_tersier": 29.96,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 50.62,
    "pertumbuhan_primer": 3.87,
    "pertumbuhan_sekunder": -1.89,
    "pertumbuhan_tersier": 5.13
  },
  {
    "kode_wilayah": 1202,
    "nama_wilayah": "Mandailing Natal",
    "cluster": "barat",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 11483.69,
    "pdrb_adhb": 22043.92,
    "pdrb_perkapita": 22362.0,
    "lpe": 4.38,
    "lpe_2024": 4.83,
    "prediksi_2026": 4.62,
    "prediksi_ols_2026": 3.47,
    "prediksi_wma3_2026": 4.62,
    "skor_risiko": 29.2,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.331,
    "ipm": 74.26,
    "kemiskinan": 7.91,
    "tpt": 7.18,
    "tpak": 71.49,
    "share_primer": 50.47,
    "share_sekunder": 21.18,
    "share_tersier": 28.35,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 49.68,
    "pertumbuhan_primer": 4.48,
    "pertumbuhan_sekunder": 2.56,
    "pertumbuhan_tersier": 5.61
  },
  {
    "kode_wilayah": 1203,
    "nama_wilayah": "Tapanuli Selatan",
    "cluster": "barat",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 12129.95,
    "pdrb_adhb": 23638.0,
    "pdrb_perkapita": 37867.0,
    "lpe": 4.39,
    "lpe_2024": 5.12,
    "prediksi_2026": 4.75,
    "prediksi_ols_2026": 4.17,
    "prediksi_wma3_2026": 4.75,
    "skor_risiko": 19.3,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.291,
    "ipm": 75.78,
    "kemiskinan": 6.16,
    "tpt": 3.35,
    "tpak": 75.35,
    "share_primer": 57.32,
    "share_sekunder": 16.52,
    "share_tersier": 26.16,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 47.46,
    "pertumbuhan_primer": 4.65,
    "pertumbuhan_sekunder": 1.91,
    "pertumbuhan_tersier": 5.42
  },
  {
    "kode_wilayah": 1204,
    "nama_wilayah": "Tapanuli Tengah",
    "cluster": "barat",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 8347.56,
    "pdrb_adhb": 14559.65,
    "pdrb_perkapita": 20718.0,
    "lpe": 3.25,
    "lpe_2024": 4.15,
    "prediksi_2026": 3.71,
    "prediksi_ols_2026": 2.87,
    "prediksi_wma3_2026": 3.71,
    "skor_risiko": 46.0,
    "kategori_risiko": "Sedang",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.576,
    "ipm": 73.97,
    "kemiskinan": 11.03,
    "tpt": 7.21,
    "tpak": 77.51,
    "share_primer": 48.98,
    "share_sekunder": 21.14,
    "share_tersier": 29.88,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 48.69,
    "pertumbuhan_primer": 4.61,
    "pertumbuhan_sekunder": 0.92,
    "pertumbuhan_tersier": 2.76
  },
  {
    "kode_wilayah": 1205,
    "nama_wilayah": "Tapanuli Utara",
    "cluster": "tinggi",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 7248.51,
    "pdrb_adhb": 12051.74,
    "pdrb_perkapita": 21908.0,
    "lpe": 4.58,
    "lpe_2024": 4.77,
    "prediksi_2026": 4.67,
    "prediksi_ols_2026": 4.44,
    "prediksi_wma3_2026": 4.67,
    "skor_risiko": 18.8,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.386,
    "ipm": 78.09,
    "kemiskinan": 7.47,
    "tpt": 1.1,
    "tpak": 82.91,
    "share_primer": 44.81,
    "share_sekunder": 15.14,
    "share_tersier": 40.06,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 44.73,
    "pertumbuhan_primer": 3.84,
    "pertumbuhan_sekunder": 0.94,
    "pertumbuhan_tersier": 6.88
  },
  {
    "kode_wilayah": 1206,
    "nama_wilayah": "Toba",
    "cluster": "tinggi",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 6743.59,
    "pdrb_adhb": 10831.86,
    "pdrb_perkapita": 30711.0,
    "lpe": 4.1,
    "lpe_2024": 4.84,
    "prediksi_2026": 4.48,
    "prediksi_ols_2026": 3.85,
    "prediksi_wma3_2026": 4.48,
    "skor_risiko": 21.0,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.411,
    "ipm": 79.17,
    "kemiskinan": 7.21,
    "tpt": 1.0,
    "tpak": 78.31,
    "share_primer": 31.03,
    "share_sekunder": 24.29,
    "share_tersier": 44.68,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 30.72,
    "pertumbuhan_primer": 4.41,
    "pertumbuhan_sekunder": -0.88,
    "pertumbuhan_tersier": 6.79
  },
  {
    "kode_wilayah": 1207,
    "nama_wilayah": "Labuhan Batu",
    "cluster": "timur",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 29092.77,
    "pdrb_adhb": 54829.28,
    "pdrb_perkapita": 55200.0,
    "lpe": 4.18,
    "lpe_2024": 5.06,
    "prediksi_2026": 4.61,
    "prediksi_ols_2026": 4.16,
    "prediksi_wma3_2026": 4.61,
    "skor_risiko": 26.1,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.515,
    "ipm": 75.79,
    "kemiskinan": 7.37,
    "tpt": 5.53,
    "tpak": 66.21,
    "share_primer": 31.41,
    "share_sekunder": 38.09,
    "share_tersier": 30.5,
    "sektor_dominan_kode": "C",
    "sektor_dominan_nama": "Industri Pengolahan",
    "sektor_dominan_share": 30.81,
    "pertumbuhan_primer": 2.44,
    "pertumbuhan_sekunder": 4.0,
    "pertumbuhan_tersier": 6.29
  },
  {
    "kode_wilayah": 1208,
    "nama_wilayah": "Asahan",
    "cluster": "timur",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 32783.93,
    "pdrb_adhb": 63144.24,
    "pdrb_perkapita": 39758.0,
    "lpe": 4.6,
    "lpe_2024": 4.68,
    "prediksi_2026": 4.67,
    "prediksi_ols_2026": 3.91,
    "prediksi_wma3_2026": 4.67,
    "skor_risiko": 24.9,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.296,
    "ipm": 75.13,
    "kemiskinan": 7.18,
    "tpt": 5.46,
    "tpak": 69.12,
    "share_primer": 45.33,
    "share_sekunder": 24.64,
    "share_tersier": 30.03,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 45.14,
    "pertumbuhan_primer": 4.6,
    "pertumbuhan_sekunder": 3.13,
    "pertumbuhan_tersier": 5.84
  },
  {
    "kode_wilayah": 1209,
    "nama_wilayah": "Simalungun",
    "cluster": "tinggi",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 34616.99,
    "pdrb_adhb": 64810.17,
    "pdrb_perkapita": 32428.0,
    "lpe": 4.73,
    "lpe_2024": 4.89,
    "prediksi_2026": 4.84,
    "prediksi_ols_2026": 4.26,
    "prediksi_wma3_2026": 4.84,
    "skor_risiko": 20.7,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.296,
    "ipm": 76.48,
    "kemiskinan": 6.91,
    "tpt": 4.48,
    "tpak": 74.52,
    "share_primer": 58.78,
    "share_sekunder": 17.35,
    "share_tersier": 23.87,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 58.57,
    "pertumbuhan_primer": 4.09,
    "pertumbuhan_sekunder": 6.45,
    "pertumbuhan_tersier": 5.1
  },
  {
    "kode_wilayah": 1210,
    "nama_wilayah": "Dairi",
    "cluster": "tinggi",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 7976.35,
    "pdrb_adhb": 13617.06,
    "pdrb_perkapita": 23711.0,
    "lpe": 4.52,
    "lpe_2024": 4.97,
    "prediksi_2026": 4.76,
    "prediksi_ols_2026": 3.86,
    "prediksi_wma3_2026": 4.76,
    "skor_risiko": 17.0,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.378,
    "ipm": 76.68,
    "kemiskinan": 6.98,
    "tpt": 1.21,
    "tpak": 83.24,
    "share_primer": 44.57,
    "share_sekunder": 12.26,
    "share_tersier": 43.17,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 44.51,
    "pertumbuhan_primer": 3.72,
    "pertumbuhan_sekunder": 0.15,
    "pertumbuhan_tersier": 6.69
  },
  {
    "kode_wilayah": 1211,
    "nama_wilayah": "Karo",
    "cluster": "tinggi",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 17345.36,
    "pdrb_adhb": 30462.81,
    "pdrb_perkapita": 40147.0,
    "lpe": 4.23,
    "lpe_2024": 4.22,
    "prediksi_2026": 4.37,
    "prediksi_ols_2026": 3.51,
    "prediksi_wma3_2026": 4.37,
    "skor_risiko": 23.2,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.488,
    "ipm": 78.1,
    "kemiskinan": 6.66,
    "tpt": 1.93,
    "tpak": 86.04,
    "share_primer": 53.66,
    "share_sekunder": 9.9,
    "share_tersier": 36.43,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 53.44,
    "pertumbuhan_primer": 3.09,
    "pertumbuhan_sekunder": 1.01,
    "pertumbuhan_tersier": 6.91
  },
  {
    "kode_wilayah": 1212,
    "nama_wilayah": "Deli Serdang",
    "cluster": "metro",
    "kategori_klaster": "Klaster 1: Aglomerasi Industri & Output Tinggi",
    "pdrb": 87683.33,
    "pdrb_adhb": 162247.88,
    "pdrb_perkapita": 42195.0,
    "lpe": 4.55,
    "lpe_2024": 5.36,
    "prediksi_2026": 4.95,
    "prediksi_ols_2026": 4.06,
    "prediksi_wma3_2026": 4.95,
    "skor_risiko": 19.1,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.44,
    "ipm": 78.29,
    "kemiskinan": 3.11,
    "tpt": 7.69,
    "tpak": 70.13,
    "share_primer": 12.33,
    "share_sekunder": 43.62,
    "share_tersier": 44.05,
    "sektor_dominan_kode": "C",
    "sektor_dominan_nama": "Industri Pengolahan",
    "sektor_dominan_share": 28.47,
    "pertumbuhan_primer": 2.16,
    "pertumbuhan_sekunder": 3.06,
    "pertumbuhan_tersier": 6.77
  },
  {
    "kode_wilayah": 1213,
    "nama_wilayah": "Langkat",
    "cluster": "barat",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 36311.27,
    "pdrb_adhb": 68152.02,
    "pdrb_perkapita": 33314.0,
    "lpe": 4.1,
    "lpe_2024": 4.98,
    "prediksi_2026": 4.53,
    "prediksi_ols_2026": 3.9,
    "prediksi_wma3_2026": 4.53,
    "skor_risiko": 29.1,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.431,
    "ipm": 75.58,
    "kemiskinan": 8.42,
    "tpt": 5.85,
    "tpak": 70.81,
    "share_primer": 54.44,
    "share_sekunder": 20.39,
    "share_tersier": 25.17,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 44.9,
    "pertumbuhan_primer": 4.22,
    "pertumbuhan_sekunder": 3.04,
    "pertumbuhan_tersier": 4.73
  },
  {
    "kode_wilayah": 1214,
    "nama_wilayah": "Nias Selatan",
    "cluster": "nias",
    "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
    "pdrb": 4952.27,
    "pdrb_adhb": 9629.63,
    "pdrb_perkapita": 12467.0,
    "lpe": 3.04,
    "lpe_2024": 3.82,
    "prediksi_2026": 3.4,
    "prediksi_ols_2026": 2.56,
    "prediksi_wma3_2026": 3.4,
    "skor_risiko": 49.7,
    "kategori_risiko": "Sedang",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.679,
    "ipm": 66.74,
    "kemiskinan": 16.16,
    "tpt": 2.98,
    "tpak": 78.78,
    "share_primer": 52.76,
    "share_sekunder": 12.66,
    "share_tersier": 34.58,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 46.45,
    "pertumbuhan_primer": 3.3,
    "pertumbuhan_sekunder": -0.14,
    "pertumbuhan_tersier": 3.85
  },
  {
    "kode_wilayah": 1215,
    "nama_wilayah": "Humbang Hasundutan",
    "cluster": "tinggi",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 4991.83,
    "pdrb_adhb": 8831.08,
    "pdrb_perkapita": 23832.0,
    "lpe": 3.8,
    "lpe_2024": 4.79,
    "prediksi_2026": 4.23,
    "prediksi_ols_2026": 3.38,
    "prediksi_wma3_2026": 4.23,
    "skor_risiko": 24.8,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.431,
    "ipm": 73.93,
    "kemiskinan": 7.8,
    "tpt": 0.72,
    "tpak": 87.0,
    "share_primer": 43.95,
    "share_sekunder": 15.02,
    "share_tersier": 41.02,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 43.33,
    "pertumbuhan_primer": 3.65,
    "pertumbuhan_sekunder": 0.68,
    "pertumbuhan_tersier": 5.16
  },
  {
    "kode_wilayah": 1216,
    "nama_wilayah": "Pakpak Bharat",
    "cluster": "tinggi",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 1058.92,
    "pdrb_adhb": 1871.67,
    "pdrb_perkapita": 18498.0,
    "lpe": 5.47,
    "lpe_2024": 5.02,
    "prediksi_2026": 5.26,
    "prediksi_ols_2026": 4.03,
    "prediksi_wma3_2026": 5.26,
    "skor_risiko": 11.8,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.324,
    "ipm": 73.89,
    "kemiskinan": 6.4,
    "tpt": 0.91,
    "tpak": 87.28,
    "share_primer": 58.54,
    "share_sekunder": 9.86,
    "share_tersier": 31.6,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 58.5,
    "pertumbuhan_primer": 4.63,
    "pertumbuhan_sekunder": 6.23,
    "pertumbuhan_tersier": 6.83
  },
  {
    "kode_wilayah": 1217,
    "nama_wilayah": "Samosir",
    "cluster": "tinggi",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 3794.86,
    "pdrb_adhb": 6509.11,
    "pdrb_perkapita": 26205.0,
    "lpe": 4.14,
    "lpe_2024": 5.02,
    "prediksi_2026": 4.58,
    "prediksi_ols_2026": 3.74,
    "prediksi_wma3_2026": 4.58,
    "skor_risiko": 24.0,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.584,
    "ipm": 74.63,
    "kemiskinan": 10.79,
    "tpt": 0.87,
    "tpak": 84.8,
    "share_primer": 50.02,
    "share_sekunder": 11.48,
    "share_tersier": 38.49,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 49.39,
    "pertumbuhan_primer": 2.19,
    "pertumbuhan_sekunder": 0.07,
    "pertumbuhan_tersier": 8.13
  },
  {
    "kode_wilayah": 1218,
    "nama_wilayah": "Serdang Bedagai",
    "cluster": "timur",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 24043.8,
    "pdrb_adhb": 46220.2,
    "pdrb_perkapita": 34345.0,
    "lpe": 5.07,
    "lpe_2024": 5.01,
    "prediksi_2026": 5.04,
    "prediksi_ols_2026": 4.22,
    "prediksi_wma3_2026": 5.04,
    "skor_risiko": 17.0,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.275,
    "ipm": 74.69,
    "kemiskinan": 6.18,
    "tpt": 4.31,
    "tpak": 72.88,
    "share_primer": 46.16,
    "share_sekunder": 25.05,
    "share_tersier": 28.79,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 45.18,
    "pertumbuhan_primer": 6.3,
    "pertumbuhan_sekunder": 2.27,
    "pertumbuhan_tersier": 5.63
  },
  {
    "kode_wilayah": 1219,
    "nama_wilayah": "Batu Bara",
    "cluster": "timur",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 28549.99,
    "pdrb_adhb": 51388.29,
    "pdrb_perkapita": 64302.0,
    "lpe": 3.39,
    "lpe_2024": 4.12,
    "prediksi_2026": 3.75,
    "prediksi_ols_2026": 3.2,
    "prediksi_wma3_2026": 3.75,
    "skor_risiko": 41.6,
    "kategori_risiko": "Sedang",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.64,
    "ipm": 73.92,
    "kemiskinan": 10.1,
    "tpt": 5.44,
    "tpak": 70.31,
    "share_primer": 22.71,
    "share_sekunder": 50.16,
    "share_tersier": 27.13,
    "sektor_dominan_kode": "C",
    "sektor_dominan_nama": "Industri Pengolahan",
    "sektor_dominan_share": 44.68,
    "pertumbuhan_primer": 2.2,
    "pertumbuhan_sekunder": 2.18,
    "pertumbuhan_tersier": 6.76
  },
  {
    "kode_wilayah": 1220,
    "nama_wilayah": "Padang Lawas Utara",
    "cluster": "barat",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 10276.52,
    "pdrb_adhb": 19536.99,
    "pdrb_perkapita": 35975.0,
    "lpe": 4.27,
    "lpe_2024": 4.99,
    "prediksi_2026": 4.62,
    "prediksi_ols_2026": 3.72,
    "prediksi_wma3_2026": 4.62,
    "skor_risiko": 24.2,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.407,
    "ipm": 75.12,
    "kemiskinan": 8.04,
    "tpt": 3.73,
    "tpak": 76.19,
    "share_primer": 46.66,
    "share_sekunder": 29.95,
    "share_tersier": 23.39,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 46.38,
    "pertumbuhan_primer": 4.52,
    "pertumbuhan_sekunder": 2.48,
    "pertumbuhan_tersier": 6.12
  },
  {
    "kode_wilayah": 1221,
    "nama_wilayah": "Padang Lawas",
    "cluster": "barat",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 10064.06,
    "pdrb_adhb": 20555.91,
    "pdrb_perkapita": 35225.0,
    "lpe": 4.19,
    "lpe_2024": 5.02,
    "prediksi_2026": 4.62,
    "prediksi_ols_2026": 3.86,
    "prediksi_wma3_2026": 4.62,
    "skor_risiko": 25.2,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.373,
    "ipm": 73.9,
    "kemiskinan": 7.32,
    "tpt": 5.03,
    "tpak": 78.89,
    "share_primer": 54.85,
    "share_sekunder": 28.08,
    "share_tersier": 17.07,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 54.31,
    "pertumbuhan_primer": 4.74,
    "pertumbuhan_sekunder": 2.39,
    "pertumbuhan_tersier": 5.44
  },
  {
    "kode_wilayah": 1222,
    "nama_wilayah": "Labuhan Batu Selatan",
    "cluster": "timur",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 23682.47,
    "pdrb_adhb": 46170.5,
    "pdrb_perkapita": 69201.0,
    "lpe": 4.7,
    "lpe_2024": 4.89,
    "prediksi_2026": 4.8,
    "prediksi_ols_2026": 4.27,
    "prediksi_wma3_2026": 4.8,
    "skor_risiko": 19.2,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.329,
    "ipm": 75.74,
    "kemiskinan": 6.8,
    "tpt": 3.19,
    "tpak": 69.62,
    "share_primer": 34.88,
    "share_sekunder": 44.77,
    "share_tersier": 20.35,
    "sektor_dominan_kode": "C",
    "sektor_dominan_nama": "Industri Pengolahan",
    "sektor_dominan_share": 38.67,
    "pertumbuhan_primer": 5.47,
    "pertumbuhan_sekunder": 4.09,
    "pertumbuhan_tersier": 4.74
  },
  {
    "kode_wilayah": 1223,
    "nama_wilayah": "Labuhan Batu Utara",
    "cluster": "timur",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 21378.55,
    "pdrb_adhb": 39677.85,
    "pdrb_perkapita": 51454.0,
    "lpe": 4.14,
    "lpe_2024": 4.24,
    "prediksi_2026": 4.28,
    "prediksi_ols_2026": 3.72,
    "prediksi_wma3_2026": 4.28,
    "skor_risiko": 30.1,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.467,
    "ipm": 76.71,
    "kemiskinan": 8.42,
    "tpt": 4.21,
    "tpak": 73.4,
    "share_primer": 42.87,
    "share_sekunder": 31.14,
    "share_tersier": 25.99,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 42.23,
    "pertumbuhan_primer": 3.98,
    "pertumbuhan_sekunder": 3.51,
    "pertumbuhan_tersier": 5.2
  },
  {
    "kode_wilayah": 1224,
    "nama_wilayah": "Nias Utara",
    "cluster": "nias",
    "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
    "pdrb": 2769.93,
    "pdrb_adhb": 5128.29,
    "pdrb_perkapita": 17157.0,
    "lpe": 3.4,
    "lpe_2024": 3.64,
    "prediksi_2026": 3.54,
    "prediksi_ols_2026": 2.76,
    "prediksi_wma3_2026": 3.54,
    "skor_risiko": 46.8,
    "kategori_risiko": "Sedang",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.595,
    "ipm": 67.38,
    "kemiskinan": 20.79,
    "tpt": 2.4,
    "tpak": 78.91,
    "share_primer": 60.77,
    "share_sekunder": 8.74,
    "share_tersier": 30.49,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 54.73,
    "pertumbuhan_primer": 2.9,
    "pertumbuhan_sekunder": 1.68,
    "pertumbuhan_tersier": 4.91
  },
  {
    "kode_wilayah": 1225,
    "nama_wilayah": "Nias Barat",
    "cluster": "nias",
    "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
    "pdrb": 1458.9,
    "pdrb_adhb": 2671.71,
    "pdrb_perkapita": 14718.0,
    "lpe": 2.23,
    "lpe_2024": 3.89,
    "prediksi_2026": 3.03,
    "prediksi_ols_2026": 2.27,
    "prediksi_wma3_2026": 3.03,
    "skor_risiko": 51.8,
    "kategori_risiko": "Sedang",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.862,
    "ipm": 66.65,
    "kemiskinan": 22.47,
    "tpt": 0.97,
    "tpak": 82.6,
    "share_primer": 60.64,
    "share_sekunder": 9.0,
    "share_tersier": 30.36,
    "sektor_dominan_kode": "A",
    "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
    "sektor_dominan_share": 57.16,
    "pertumbuhan_primer": 2.73,
    "pertumbuhan_sekunder": 0.06,
    "pertumbuhan_tersier": 1.89
  },
  {
    "kode_wilayah": 1271,
    "nama_wilayah": "Sibolga",
    "cluster": "barat",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 4178.0,
    "pdrb_adhb": 7575.0,
    "pdrb_perkapita": 45293.0,
    "lpe": 3.03,
    "lpe_2024": 3.92,
    "prediksi_2026": 3.52,
    "prediksi_ols_2026": 2.58,
    "prediksi_wma3_2026": 3.52,
    "skor_risiko": 46.5,
    "kategori_risiko": "Sedang",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.652,
    "ipm": 78.11,
    "kemiskinan": 10.28,
    "tpt": 6.44,
    "tpak": 69.1,
    "share_primer": 17.48,
    "share_sekunder": 15.66,
    "share_tersier": 66.86,
    "sektor_dominan_kode": "G",
    "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
    "sektor_dominan_share": 28.78,
    "pertumbuhan_primer": 0.68,
    "pertumbuhan_sekunder": 0.75,
    "pertumbuhan_tersier": 4.21
  },
  {
    "kode_wilayah": 1272,
    "nama_wilayah": "Tanjung Balai",
    "cluster": "timur",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 7065.41,
    "pdrb_adhb": 13141.28,
    "pdrb_perkapita": 37569.0,
    "lpe": 4.76,
    "lpe_2024": 4.91,
    "prediksi_2026": 4.83,
    "prediksi_ols_2026": 3.64,
    "prediksi_wma3_2026": 4.83,
    "skor_risiko": 24.8,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.521,
    "ipm": 76.7,
    "kemiskinan": 10.67,
    "tpt": 3.81,
    "tpak": 73.02,
    "share_primer": 16.28,
    "share_sekunder": 35.11,
    "share_tersier": 48.61,
    "sektor_dominan_kode": "G",
    "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
    "sektor_dominan_share": 24.24,
    "pertumbuhan_primer": 1.46,
    "pertumbuhan_sekunder": 4.06,
    "pertumbuhan_tersier": 6.44
  },
  {
    "kode_wilayah": 1273,
    "nama_wilayah": "Pematang Siantar",
    "cluster": "tinggi",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 11210.47,
    "pdrb_adhb": 18451.1,
    "pdrb_perkapita": 40152.0,
    "lpe": 4.09,
    "lpe_2024": 4.61,
    "prediksi_2026": 4.29,
    "prediksi_ols_2026": 3.15,
    "prediksi_wma3_2026": 4.29,
    "skor_risiko": 32.5,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.408,
    "ipm": 81.71,
    "kemiskinan": 6.24,
    "tpt": 7.74,
    "tpak": 73.73,
    "share_primer": 1.56,
    "share_sekunder": 26.81,
    "share_tersier": 71.63,
    "sektor_dominan_kode": "G",
    "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
    "sektor_dominan_share": 29.86,
    "pertumbuhan_primer": 3.75,
    "pertumbuhan_sekunder": 1.74,
    "pertumbuhan_tersier": 5.01
  },
  {
    "kode_wilayah": 1274,
    "nama_wilayah": "Tebing Tinggi",
    "cluster": "metro",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 4637.74,
    "pdrb_adhb": 8265.04,
    "pdrb_perkapita": 25347.0,
    "lpe": 3.07,
    "lpe_2024": 3.37,
    "prediksi_2026": 3.32,
    "prediksi_ols_2026": 2.45,
    "prediksi_wma3_2026": 3.32,
    "skor_risiko": 46.7,
    "kategori_risiko": "Sedang",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.648,
    "ipm": 79.26,
    "kemiskinan": 8.74,
    "tpt": 5.99,
    "tpak": 71.77,
    "share_primer": 1.53,
    "share_sekunder": 24.98,
    "share_tersier": 73.49,
    "sektor_dominan_kode": "G",
    "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
    "sektor_dominan_share": 25.67,
    "pertumbuhan_primer": 2.65,
    "pertumbuhan_sekunder": 1.91,
    "pertumbuhan_tersier": 3.48
  },
  {
    "kode_wilayah": 1275,
    "nama_wilayah": "Medan",
    "cluster": "metro",
    "kategori_klaster": "Klaster 1: Aglomerasi Industri & Output Tinggi",
    "pdrb": 191540.51,
    "pdrb_adhb": 353289.26,
    "pdrb_perkapita": 76669.0,
    "lpe": 5.1,
    "lpe_2024": 5.07,
    "prediksi_2026": 5.08,
    "prediksi_ols_2026": 3.81,
    "prediksi_wma3_2026": 5.08,
    "skor_risiko": 23.3,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.387,
    "ipm": 83.74,
    "kemiskinan": 7.25,
    "tpt": 7.99,
    "tpak": 65.66,
    "share_primer": 0.79,
    "share_sekunder": 30.77,
    "share_tersier": 68.44,
    "sektor_dominan_kode": "G",
    "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
    "sektor_dominan_share": 26.54,
    "pertumbuhan_primer": 4.71,
    "pertumbuhan_sekunder": 1.18,
    "pertumbuhan_tersier": 6.97
  },
  {
    "kode_wilayah": 1276,
    "nama_wilayah": "Binjai",
    "cluster": "metro",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 9741.6,
    "pdrb_adhb": 16644.36,
    "pdrb_perkapita": 31330.0,
    "lpe": 4.5,
    "lpe_2024": 4.66,
    "prediksi_2026": 4.59,
    "prediksi_ols_2026": 3.44,
    "prediksi_wma3_2026": 4.59,
    "skor_risiko": 22.7,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.357,
    "ipm": 79.2,
    "kemiskinan": 4.71,
    "tpt": 5.37,
    "tpak": 64.86,
    "share_primer": 5.56,
    "share_sekunder": 20.76,
    "share_tersier": 73.68,
    "sektor_dominan_kode": "G",
    "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
    "sektor_dominan_share": 32.1,
    "pertumbuhan_primer": 2.86,
    "pertumbuhan_sekunder": 1.55,
    "pertumbuhan_tersier": 5.49
  },
  {
    "kode_wilayah": 1277,
    "nama_wilayah": "Padangsidimpuan",
    "cluster": "barat",
    "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
    "pdrb": 5267.67,
    "pdrb_adhb": 9132.34,
    "pdrb_perkapita": 21603.0,
    "lpe": 4.82,
    "lpe_2024": 5.01,
    "prediksi_2026": 4.93,
    "prediksi_ols_2026": 4.1,
    "prediksi_wma3_2026": 4.93,
    "skor_risiko": 21.6,
    "kategori_risiko": "Rendah",
    "prediksi_risiko_ml": "Tumbuh Resilien",
    "probabilitas_risiko_ml": 0.307,
    "ipm": 79.19,
    "kemiskinan": 5.61,
    "tpt": 7.0,
    "tpak": 69.78,
    "share_primer": 11.44,
    "share_sekunder": 14.15,
    "share_tersier": 74.41,
    "sektor_dominan_kode": "G",
    "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
    "sektor_dominan_share": 24.07,
    "pertumbuhan_primer": 4.04,
    "pertumbuhan_sekunder": 0.66,
    "pertumbuhan_tersier": 5.78
  },
  {
    "kode_wilayah": 1278,
    "nama_wilayah": "Gunungsitoli",
    "cluster": "nias",
    "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
    "pdrb": 4040.87,
    "pdrb_adhb": 7647.11,
    "pdrb_perkapita": 27393.0,
    "lpe": 3.43,
    "lpe_2024": 3.84,
    "prediksi_2026": 3.61,
    "prediksi_ols_2026": 2.17,
    "prediksi_wma3_2026": 3.61,
    "skor_risiko": 45.2,
    "kategori_risiko": "Sedang",
    "prediksi_risiko_ml": "Berisiko Melambat",
    "probabilitas_risiko_ml": 0.629,
    "ipm": 73.29,
    "kemiskinan": 13.85,
    "tpt": 3.29,
    "tpak": 71.14,
    "share_primer": 16.11,
    "share_sekunder": 18.68,
    "share_tersier": 65.21,
    "sektor_dominan_kode": "G",
    "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
    "sektor_dominan_share": 30.46,
    "pertumbuhan_primer": 1.83,
    "pertumbuhan_sekunder": -0.09,
    "pertumbuhan_tersier": 4.9
  }
];

export const DEFAULT_OVERVIEW_DATA = {
  "jumlah_wilayah": 33,
  "tahun_awal": 2016,
  "tahun_terbaru": 2025,
  "tahun_prediksi": 2026,
  "rata_rata_indikator": {
    "pertumbuhan": 4.12,
    "pdrb_adhk": 20289.08,
    "pdrb_perkapita_adhk": 34198.7,
    "ipm_lf": 75.41,
    "kemiskinan": 9.08,
    "tpt": 4.14,
    "tpak": 75.23
  },
  "distribusi_risiko": {
    "Rendah": 24,
    "Sedang": 9
  },
  "distribusi_risiko_ml": {
    "Berisiko Melambat": 17,
    "Tumbuh Resilien": 16
  },
  "daftar_risiko_ml": [
    {
      "kode_wilayah": 1225,
      "nama_wilayah": "Nias Barat",
      "pertumbuhan_2025": 2.23,
      "prediksi_pertumbuhan": 3.03,
      "prediksi_ols_2026": 2.27,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.862,
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 57.2
    },
    {
      "kode_wilayah": 1214,
      "nama_wilayah": "Nias Selatan",
      "pertumbuhan_2025": 3.04,
      "prediksi_pertumbuhan": 3.4,
      "prediksi_ols_2026": 2.56,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.679,
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 46.5
    },
    {
      "kode_wilayah": 1271,
      "nama_wilayah": "Sibolga",
      "pertumbuhan_2025": 3.03,
      "prediksi_pertumbuhan": 3.52,
      "prediksi_ols_2026": 2.58,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.652,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 28.8
    },
    {
      "kode_wilayah": 1274,
      "nama_wilayah": "Tebing Tinggi",
      "pertumbuhan_2025": 3.07,
      "prediksi_pertumbuhan": 3.32,
      "prediksi_ols_2026": 2.45,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.648,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 25.7
    },
    {
      "kode_wilayah": 1219,
      "nama_wilayah": "Batu Bara",
      "pertumbuhan_2025": 3.39,
      "prediksi_pertumbuhan": 3.75,
      "prediksi_ols_2026": 3.2,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.64,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 44.7
    },
    {
      "kode_wilayah": 1278,
      "nama_wilayah": "Gunungsitoli",
      "pertumbuhan_2025": 3.43,
      "prediksi_pertumbuhan": 3.61,
      "prediksi_ols_2026": 2.17,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.629,
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 30.5
    },
    {
      "kode_wilayah": 1224,
      "nama_wilayah": "Nias Utara",
      "pertumbuhan_2025": 3.4,
      "prediksi_pertumbuhan": 3.54,
      "prediksi_ols_2026": 2.76,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.595,
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 54.7
    },
    {
      "kode_wilayah": 1217,
      "nama_wilayah": "Samosir",
      "pertumbuhan_2025": 4.14,
      "prediksi_pertumbuhan": 4.58,
      "prediksi_ols_2026": 3.74,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.584,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 49.4
    },
    {
      "kode_wilayah": 1204,
      "nama_wilayah": "Tapanuli Tengah",
      "pertumbuhan_2025": 3.25,
      "prediksi_pertumbuhan": 3.71,
      "prediksi_ols_2026": 2.87,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.576,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 48.7
    },
    {
      "kode_wilayah": 1272,
      "nama_wilayah": "Tanjung Balai",
      "pertumbuhan_2025": 4.76,
      "prediksi_pertumbuhan": 4.83,
      "prediksi_ols_2026": 3.64,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.521,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 24.2
    },
    {
      "kode_wilayah": 1207,
      "nama_wilayah": "Labuhan Batu",
      "pertumbuhan_2025": 4.18,
      "prediksi_pertumbuhan": 4.61,
      "prediksi_ols_2026": 4.16,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.515,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 30.8
    },
    {
      "kode_wilayah": 1211,
      "nama_wilayah": "Karo",
      "pertumbuhan_2025": 4.23,
      "prediksi_pertumbuhan": 4.37,
      "prediksi_ols_2026": 3.51,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.488,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 53.4
    },
    {
      "kode_wilayah": 1223,
      "nama_wilayah": "Labuhan Batu Utara",
      "pertumbuhan_2025": 4.14,
      "prediksi_pertumbuhan": 4.28,
      "prediksi_ols_2026": 3.72,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.467,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 42.2
    },
    {
      "kode_wilayah": 1201,
      "nama_wilayah": "Nias",
      "pertumbuhan_2025": 3.63,
      "prediksi_pertumbuhan": 3.75,
      "prediksi_ols_2026": 2.79,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.464,
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 50.6
    },
    {
      "kode_wilayah": 1212,
      "nama_wilayah": "Deli Serdang",
      "pertumbuhan_2025": 4.55,
      "prediksi_pertumbuhan": 4.95,
      "prediksi_ols_2026": 4.06,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.44,
      "kategori_klaster": "Klaster 1: Aglomerasi Industri & Output Tinggi",
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 28.5
    },
    {
      "kode_wilayah": 1213,
      "nama_wilayah": "Langkat",
      "pertumbuhan_2025": 4.1,
      "prediksi_pertumbuhan": 4.53,
      "prediksi_ols_2026": 3.9,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.431,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.9
    },
    {
      "kode_wilayah": 1215,
      "nama_wilayah": "Humbang Hasundutan",
      "pertumbuhan_2025": 3.8,
      "prediksi_pertumbuhan": 4.23,
      "prediksi_ols_2026": 3.38,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.431,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 43.3
    },
    {
      "kode_wilayah": 1206,
      "nama_wilayah": "Toba",
      "pertumbuhan_2025": 4.1,
      "prediksi_pertumbuhan": 4.48,
      "prediksi_ols_2026": 3.85,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.411,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 30.7
    },
    {
      "kode_wilayah": 1273,
      "nama_wilayah": "Pematang Siantar",
      "pertumbuhan_2025": 4.09,
      "prediksi_pertumbuhan": 4.29,
      "prediksi_ols_2026": 3.15,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.408,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 29.9
    },
    {
      "kode_wilayah": 1220,
      "nama_wilayah": "Padang Lawas Utara",
      "pertumbuhan_2025": 4.27,
      "prediksi_pertumbuhan": 4.62,
      "prediksi_ols_2026": 3.72,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.407,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 46.4
    },
    {
      "kode_wilayah": 1275,
      "nama_wilayah": "Medan",
      "pertumbuhan_2025": 5.1,
      "prediksi_pertumbuhan": 5.08,
      "prediksi_ols_2026": 3.81,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.387,
      "kategori_klaster": "Klaster 1: Aglomerasi Industri & Output Tinggi",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 26.5
    },
    {
      "kode_wilayah": 1205,
      "nama_wilayah": "Tapanuli Utara",
      "pertumbuhan_2025": 4.58,
      "prediksi_pertumbuhan": 4.67,
      "prediksi_ols_2026": 4.44,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.386,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.7
    },
    {
      "kode_wilayah": 1210,
      "nama_wilayah": "Dairi",
      "pertumbuhan_2025": 4.52,
      "prediksi_pertumbuhan": 4.76,
      "prediksi_ols_2026": 3.86,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.378,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.5
    },
    {
      "kode_wilayah": 1221,
      "nama_wilayah": "Padang Lawas",
      "pertumbuhan_2025": 4.19,
      "prediksi_pertumbuhan": 4.62,
      "prediksi_ols_2026": 3.86,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.373,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 54.3
    },
    {
      "kode_wilayah": 1276,
      "nama_wilayah": "Binjai",
      "pertumbuhan_2025": 4.5,
      "prediksi_pertumbuhan": 4.59,
      "prediksi_ols_2026": 3.44,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.357,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 32.1
    },
    {
      "kode_wilayah": 1202,
      "nama_wilayah": "Mandailing Natal",
      "pertumbuhan_2025": 4.38,
      "prediksi_pertumbuhan": 4.62,
      "prediksi_ols_2026": 3.47,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.331,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 49.7
    },
    {
      "kode_wilayah": 1222,
      "nama_wilayah": "Labuhan Batu Selatan",
      "pertumbuhan_2025": 4.7,
      "prediksi_pertumbuhan": 4.8,
      "prediksi_ols_2026": 4.27,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.329,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 38.7
    },
    {
      "kode_wilayah": 1216,
      "nama_wilayah": "Pakpak Bharat",
      "pertumbuhan_2025": 5.47,
      "prediksi_pertumbuhan": 5.26,
      "prediksi_ols_2026": 4.03,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.324,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 58.5
    },
    {
      "kode_wilayah": 1277,
      "nama_wilayah": "Padangsidimpuan",
      "pertumbuhan_2025": 4.82,
      "prediksi_pertumbuhan": 4.93,
      "prediksi_ols_2026": 4.1,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.307,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 24.1
    },
    {
      "kode_wilayah": 1208,
      "nama_wilayah": "Asahan",
      "pertumbuhan_2025": 4.6,
      "prediksi_pertumbuhan": 4.67,
      "prediksi_ols_2026": 3.91,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.296,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 45.1
    },
    {
      "kode_wilayah": 1209,
      "nama_wilayah": "Simalungun",
      "pertumbuhan_2025": 4.73,
      "prediksi_pertumbuhan": 4.84,
      "prediksi_ols_2026": 4.26,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.296,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 58.6
    },
    {
      "kode_wilayah": 1203,
      "nama_wilayah": "Tapanuli Selatan",
      "pertumbuhan_2025": 4.39,
      "prediksi_pertumbuhan": 4.75,
      "prediksi_ols_2026": 4.17,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.291,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 47.5
    },
    {
      "kode_wilayah": 1218,
      "nama_wilayah": "Serdang Bedagai",
      "pertumbuhan_2025": 5.07,
      "prediksi_pertumbuhan": 5.04,
      "prediksi_ols_2026": 4.22,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.275,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 45.2
    }
  ],
  "top_pertumbuhan": [
    {
      "kode_wilayah": 1216,
      "nama_wilayah": "Pakpak Bharat",
      "pertumbuhan": 5.47,
      "prediksi_pertumbuhan": 5.26,
      "kemiskinan": 6.4,
      "ipm_lf": 73.89,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 58.5,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.324
    },
    {
      "kode_wilayah": 1275,
      "nama_wilayah": "Medan",
      "pertumbuhan": 5.1,
      "prediksi_pertumbuhan": 5.08,
      "kemiskinan": 7.25,
      "ipm_lf": 83.74,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 26.5,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.387
    },
    {
      "kode_wilayah": 1218,
      "nama_wilayah": "Serdang Bedagai",
      "pertumbuhan": 5.07,
      "prediksi_pertumbuhan": 5.04,
      "kemiskinan": 6.18,
      "ipm_lf": 74.69,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 45.2,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.275
    },
    {
      "kode_wilayah": 1277,
      "nama_wilayah": "Padangsidimpuan",
      "pertumbuhan": 4.82,
      "prediksi_pertumbuhan": 4.93,
      "kemiskinan": 5.61,
      "ipm_lf": 79.19,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 24.1,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.307
    },
    {
      "kode_wilayah": 1272,
      "nama_wilayah": "Tanjung Balai",
      "pertumbuhan": 4.76,
      "prediksi_pertumbuhan": 4.83,
      "kemiskinan": 10.67,
      "ipm_lf": 76.7,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 24.2,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.521
    }
  ],
  "bottom_pertumbuhan": [
    {
      "kode_wilayah": 1225,
      "nama_wilayah": "Nias Barat",
      "pertumbuhan": 2.23,
      "prediksi_pertumbuhan": 3.03,
      "kemiskinan": 22.47,
      "ipm_lf": 66.65,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 57.2,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.862
    },
    {
      "kode_wilayah": 1271,
      "nama_wilayah": "Sibolga",
      "pertumbuhan": 3.03,
      "prediksi_pertumbuhan": 3.52,
      "kemiskinan": 10.28,
      "ipm_lf": 78.11,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 28.8,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.652
    },
    {
      "kode_wilayah": 1214,
      "nama_wilayah": "Nias Selatan",
      "pertumbuhan": 3.04,
      "prediksi_pertumbuhan": 3.4,
      "kemiskinan": 16.16,
      "ipm_lf": 66.74,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 46.5,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.679
    },
    {
      "kode_wilayah": 1274,
      "nama_wilayah": "Tebing Tinggi",
      "pertumbuhan": 3.07,
      "prediksi_pertumbuhan": 3.32,
      "kemiskinan": 8.74,
      "ipm_lf": 79.26,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 25.7,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.648
    },
    {
      "kode_wilayah": 1204,
      "nama_wilayah": "Tapanuli Tengah",
      "pertumbuhan": 3.25,
      "prediksi_pertumbuhan": 3.71,
      "kemiskinan": 11.03,
      "ipm_lf": 73.97,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 48.7,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.576
    }
  ],
  "pertumbuhan_tahunan": [
    {
      "tahun": 2016,
      "pertumbuhan": 5.24,
      "perubahan_yoy": null,
      "kemiskinan": 12.61,
      "ipm_lf": 68.93,
      "pdrb_adhk": 14157.2,
      "tpt": 4.79,
      "tpak": 70.06
    },
    {
      "tahun": 2017,
      "pertumbuhan": 5.16,
      "perubahan_yoy": -0.08,
      "kemiskinan": 12.49,
      "ipm_lf": 69.42,
      "pdrb_adhk": 14906.76,
      "tpt": 4.59,
      "tpak": 73.13
    },
    {
      "tahun": 2018,
      "pertumbuhan": 5.22,
      "perubahan_yoy": 0.06,
      "kemiskinan": 11.33,
      "ipm_lf": 69.97,
      "pdrb_adhk": 15706.46,
      "tpt": 4.6,
      "tpak": 75.56
    },
    {
      "tahun": 2019,
      "pertumbuhan": 5.22,
      "perubahan_yoy": 0.0,
      "kemiskinan": 10.82,
      "ipm_lf": 70.57,
      "pdrb_adhk": 16550.52,
      "tpt": 4.49,
      "tpak": 73.87
    },
    {
      "tahun": 2020,
      "pertumbuhan": -0.13,
      "perubahan_yoy": -5.35,
      "kemiskinan": 10.8,
      "ipm_lf": 72.39,
      "pdrb_adhk": 16410.31,
      "tpt": 5.45,
      "tpak": 70.61
    },
    {
      "tahun": 2021,
      "pertumbuhan": 2.73,
      "perubahan_yoy": 2.86,
      "kemiskinan": 11.09,
      "ipm_lf": 72.71,
      "pdrb_adhk": 16873.82,
      "tpt": 4.91,
      "tpak": 72.84
    },
    {
      "tahun": 2022,
      "pertumbuhan": 4.18,
      "perubahan_yoy": 1.45,
      "kemiskinan": 10.32,
      "ipm_lf": 73.43,
      "pdrb_adhk": 17637.36,
      "tpt": 4.65,
      "tpak": 73.33
    },
    {
      "tahun": 2023,
      "pertumbuhan": 4.65,
      "perubahan_yoy": 0.47,
      "kemiskinan": 9.93,
      "ipm_lf": 74.01,
      "pdrb_adhk": 18506.02,
      "tpt": 4.55,
      "tpak": 74.2
    },
    {
      "tahun": 2024,
      "pertumbuhan": 4.59,
      "perubahan_yoy": -0.06,
      "kemiskinan": 9.73,
      "ipm_lf": 74.7,
      "pdrb_adhk": 19409.57,
      "tpt": 4.36,
      "tpak": 74.37
    },
    {
      "tahun": 2025,
      "pertumbuhan": 4.12,
      "perubahan_yoy": -0.47,
      "kemiskinan": 9.08,
      "ipm_lf": 75.41,
      "pdrb_adhk": 20289.08,
      "tpt": 4.14,
      "tpak": 75.23
    }
  ],
  "proyeksi_2026": {
    "tahun": 2026,
    "rata_rata_3": 4.36,
    "ols": 3.52,
    "wma3": 4.36
  },
  "struktur_sektor_2025": {
    "primer": {
      "share_persen": 25.76,
      "rata_share_daerah": 37.54,
      "pertumbuhan": 3.6,
      "pdrb_adhk_miliar": 172457.2,
      "pdrb_adhb_miliar": 319357.0
    },
    "sekunder": {
      "share_persen": 29.62,
      "rata_share_daerah": 22.34,
      "pertumbuhan": 1.87,
      "pdrb_adhk_miliar": 198317.0,
      "pdrb_adhb_miliar": 379667.7
    },
    "tersier": {
      "share_persen": 44.62,
      "rata_share_daerah": 40.12,
      "pertumbuhan": 5.51,
      "pdrb_adhk_miliar": 298765.5,
      "pdrb_adhb_miliar": 539369.6
    }
  },
  "sektor_17_2025": [
    {
      "kode": "A",
      "nama": "Pertanian, Kehutanan & Perikanan",
      "share_persen": 24.59,
      "pertumbuhan": 3.8,
      "pdrb_adhk_miliar": 164610.8
    },
    {
      "kode": "G",
      "nama": "Perdagangan Besar & Eceran; Reparasi",
      "share_persen": 19.27,
      "pertumbuhan": 6.88,
      "pdrb_adhk_miliar": 129012.8
    },
    {
      "kode": "C",
      "nama": "Industri Pengolahan",
      "share_persen": 17.26,
      "pertumbuhan": 3.76,
      "pdrb_adhk_miliar": 115571.4
    },
    {
      "kode": "F",
      "nama": "Konstruksi",
      "share_persen": 12.13,
      "pertumbuhan": 0.55,
      "pdrb_adhk_miliar": 81203.1
    },
    {
      "kode": "H",
      "nama": "Transportasi & Pergudangan",
      "share_persen": 4.84,
      "pertumbuhan": 7.91,
      "pdrb_adhk_miliar": 32404.4
    },
    {
      "kode": "L",
      "nama": "Real Estat",
      "share_persen": 4.32,
      "pertumbuhan": 5.48,
      "pdrb_adhk_miliar": 28898.4
    },
    {
      "kode": "J",
      "nama": "Informasi & Komunikasi",
      "share_persen": 3.43,
      "pertumbuhan": 4.86,
      "pdrb_adhk_miliar": 22954.7
    },
    {
      "kode": "O",
      "nama": "Administrasi Pemerintahan & Jaminan Sosial",
      "share_persen": 2.93,
      "pertumbuhan": 0.65,
      "pdrb_adhk_miliar": 19637.9
    },
    {
      "kode": "K",
      "nama": "Jasa Keuangan & Asuransi",
      "share_persen": 2.78,
      "pertumbuhan": 2.66,
      "pdrb_adhk_miliar": 18620.1
    },
    {
      "kode": "I",
      "nama": "Penyediaan Akomodasi & Makan Minum",
      "share_persen": 2.42,
      "pertumbuhan": 5.87,
      "pdrb_adhk_miliar": 16225.6
    },
    {
      "kode": "P",
      "nama": "Jasa Pendidikan",
      "share_persen": 2.15,
      "pertumbuhan": 4.48,
      "pdrb_adhk_miliar": 14401.2
    },
    {
      "kode": "B",
      "nama": "Pertambangan & Penggalian",
      "share_persen": 1.17,
      "pertumbuhan": 2.26,
      "pdrb_adhk_miliar": 7846.4
    },
    {
      "kode": "MN",
      "nama": "Jasa Perusahaan",
      "share_persen": 0.99,
      "pertumbuhan": 5.18,
      "pdrb_adhk_miliar": 6596.8
    },
    {
      "kode": "Q",
      "nama": "Jasa Kesehatan & Kegiatan Sosial",
      "share_persen": 0.94,
      "pertumbuhan": 5.56,
      "pdrb_adhk_miliar": 6300.5
    },
    {
      "kode": "RSTU",
      "nama": "Jasa Lainnya",
      "share_persen": 0.55,
      "pertumbuhan": 4.09,
      "pdrb_adhk_miliar": 3713.2
    },
    {
      "kode": "D",
      "nama": "Pengadaan Listrik & Gas",
      "share_persen": 0.14,
      "pertumbuhan": 7.46,
      "pdrb_adhk_miliar": 914.0
    },
    {
      "kode": "E",
      "nama": "Pengadaan Air & Pengelolaan Sampah",
      "share_persen": 0.09,
      "pertumbuhan": 3.47,
      "pdrb_adhk_miliar": 628.4
    }
  ],
  "indikator_info": {
    "pertumbuhan": {
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "arah_baik": "naik"
    },
    "pdrb_adhk": {
      "label": "PDRB ADHK",
      "satuan": "Miliar Rp",
      "arah_baik": "naik"
    },
    "pdrb_perkapita_adhk": {
      "label": "PDRB per Kapita ADHK",
      "satuan": "Ribu Rp",
      "arah_baik": "naik"
    },
    "ipm_lf": {
      "label": "Indeks Pembangunan Manusia (IPM)",
      "satuan": "Indeks",
      "arah_baik": "naik"
    },
    "kemiskinan": {
      "label": "Persentase Kemiskinan",
      "satuan": "%",
      "arah_baik": "turun"
    },
    "tpt": {
      "label": "Tingkat Pengangguran Terbuka (TPT)",
      "satuan": "%",
      "arah_baik": "turun"
    },
    "tpak": {
      "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
      "satuan": "%",
      "arah_baik": "naik"
    }
  }
};

export const DEFAULT_PERBANDINGAN_DATA = {
  "tahun": 2025,
  "jumlah_wilayah": 33,
  "data": [
    {
      "kode_wilayah": 1216,
      "nama_wilayah": "Pakpak Bharat",
      "pertumbuhan": 5.47,
      "pdrb_adhk": 1058.92,
      "pdrb_perkapita_adhk": 18498.0,
      "ipm_lf": 73.89,
      "kemiskinan": 6.4,
      "tpt": 0.91,
      "tpak": 87.28,
      "pdrb_adhb": 1871.67,
      "ipm_sp2010": null,
      "share_primer_persen": 58.54,
      "share_sekunder_persen": 9.86,
      "share_tersier_persen": 31.6,
      "pertumbuhan_primer": 4.63,
      "pertumbuhan_sekunder": 6.23,
      "pertumbuhan_tersier": 6.83,
      "sektor_dominan_share_persen": 58.5,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1275,
      "nama_wilayah": "Medan",
      "pertumbuhan": 5.1,
      "pdrb_adhk": 191540.51,
      "pdrb_perkapita_adhk": 76669.0,
      "ipm_lf": 83.74,
      "kemiskinan": 7.25,
      "tpt": 7.99,
      "tpak": 65.66,
      "pdrb_adhb": 353289.26,
      "ipm_sp2010": null,
      "share_primer_persen": 0.79,
      "share_sekunder_persen": 30.77,
      "share_tersier_persen": 68.44,
      "pertumbuhan_primer": 4.71,
      "pertumbuhan_sekunder": 1.18,
      "pertumbuhan_tersier": 6.97,
      "sektor_dominan_share_persen": 26.54,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor"
    },
    {
      "kode_wilayah": 1218,
      "nama_wilayah": "Serdang Bedagai",
      "pertumbuhan": 5.07,
      "pdrb_adhk": 24043.8,
      "pdrb_perkapita_adhk": 34345.0,
      "ipm_lf": 74.69,
      "kemiskinan": 6.18,
      "tpt": 4.31,
      "tpak": 72.88,
      "pdrb_adhb": 46220.2,
      "ipm_sp2010": null,
      "share_primer_persen": 46.16,
      "share_sekunder_persen": 25.05,
      "share_tersier_persen": 28.79,
      "pertumbuhan_primer": 6.3,
      "pertumbuhan_sekunder": 2.27,
      "pertumbuhan_tersier": 5.63,
      "sektor_dominan_share_persen": 45.18,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1277,
      "nama_wilayah": "Padangsidimpuan",
      "pertumbuhan": 4.82,
      "pdrb_adhk": 5267.67,
      "pdrb_perkapita_adhk": 21603.0,
      "ipm_lf": 79.19,
      "kemiskinan": 5.61,
      "tpt": 7.0,
      "tpak": 69.78,
      "pdrb_adhb": 9132.34,
      "ipm_sp2010": null,
      "share_primer_persen": 11.44,
      "share_sekunder_persen": 14.15,
      "share_tersier_persen": 74.41,
      "pertumbuhan_primer": 4.04,
      "pertumbuhan_sekunder": 0.66,
      "pertumbuhan_tersier": 5.78,
      "sektor_dominan_share_persen": 24.07,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor"
    },
    {
      "kode_wilayah": 1272,
      "nama_wilayah": "Tanjung Balai",
      "pertumbuhan": 4.76,
      "pdrb_adhk": 7065.41,
      "pdrb_perkapita_adhk": 37569.0,
      "ipm_lf": 76.7,
      "kemiskinan": 10.67,
      "tpt": 3.81,
      "tpak": 73.02,
      "pdrb_adhb": 13141.28,
      "ipm_sp2010": null,
      "share_primer_persen": 16.28,
      "share_sekunder_persen": 35.11,
      "share_tersier_persen": 48.61,
      "pertumbuhan_primer": 1.46,
      "pertumbuhan_sekunder": 4.06,
      "pertumbuhan_tersier": 6.44,
      "sektor_dominan_share_persen": 24.24,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor"
    },
    {
      "kode_wilayah": 1209,
      "nama_wilayah": "Simalungun",
      "pertumbuhan": 4.73,
      "pdrb_adhk": 34616.99,
      "pdrb_perkapita_adhk": 32428.0,
      "ipm_lf": 76.48,
      "kemiskinan": 6.91,
      "tpt": 4.48,
      "tpak": 74.52,
      "pdrb_adhb": 64810.17,
      "ipm_sp2010": null,
      "share_primer_persen": 58.78,
      "share_sekunder_persen": 17.35,
      "share_tersier_persen": 23.87,
      "pertumbuhan_primer": 4.09,
      "pertumbuhan_sekunder": 6.45,
      "pertumbuhan_tersier": 5.1,
      "sektor_dominan_share_persen": 58.57,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1222,
      "nama_wilayah": "Labuhan Batu Selatan",
      "pertumbuhan": 4.7,
      "pdrb_adhk": 23682.47,
      "pdrb_perkapita_adhk": 69201.0,
      "ipm_lf": 75.74,
      "kemiskinan": 6.8,
      "tpt": 3.19,
      "tpak": 69.62,
      "pdrb_adhb": 46170.5,
      "ipm_sp2010": null,
      "share_primer_persen": 34.88,
      "share_sekunder_persen": 44.77,
      "share_tersier_persen": 20.35,
      "pertumbuhan_primer": 5.47,
      "pertumbuhan_sekunder": 4.09,
      "pertumbuhan_tersier": 4.74,
      "sektor_dominan_share_persen": 38.67,
      "sektor_dominan_kode": "C",
      "sektor_dominan_nama": "Industri Pengolahan"
    },
    {
      "kode_wilayah": 1208,
      "nama_wilayah": "Asahan",
      "pertumbuhan": 4.6,
      "pdrb_adhk": 32783.93,
      "pdrb_perkapita_adhk": 39758.0,
      "ipm_lf": 75.13,
      "kemiskinan": 7.18,
      "tpt": 5.46,
      "tpak": 69.12,
      "pdrb_adhb": 63144.24,
      "ipm_sp2010": null,
      "share_primer_persen": 45.33,
      "share_sekunder_persen": 24.64,
      "share_tersier_persen": 30.03,
      "pertumbuhan_primer": 4.6,
      "pertumbuhan_sekunder": 3.13,
      "pertumbuhan_tersier": 5.84,
      "sektor_dominan_share_persen": 45.14,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1205,
      "nama_wilayah": "Tapanuli Utara",
      "pertumbuhan": 4.58,
      "pdrb_adhk": 7248.51,
      "pdrb_perkapita_adhk": 21908.0,
      "ipm_lf": 78.09,
      "kemiskinan": 7.47,
      "tpt": 1.1,
      "tpak": 82.91,
      "pdrb_adhb": 12051.74,
      "ipm_sp2010": null,
      "share_primer_persen": 44.81,
      "share_sekunder_persen": 15.14,
      "share_tersier_persen": 40.06,
      "pertumbuhan_primer": 3.84,
      "pertumbuhan_sekunder": 0.94,
      "pertumbuhan_tersier": 6.88,
      "sektor_dominan_share_persen": 44.73,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1212,
      "nama_wilayah": "Deli Serdang",
      "pertumbuhan": 4.55,
      "pdrb_adhk": 87683.33,
      "pdrb_perkapita_adhk": 42195.0,
      "ipm_lf": 78.29,
      "kemiskinan": 3.11,
      "tpt": 7.69,
      "tpak": 70.13,
      "pdrb_adhb": 162247.88,
      "ipm_sp2010": null,
      "share_primer_persen": 12.33,
      "share_sekunder_persen": 43.62,
      "share_tersier_persen": 44.05,
      "pertumbuhan_primer": 2.16,
      "pertumbuhan_sekunder": 3.06,
      "pertumbuhan_tersier": 6.77,
      "sektor_dominan_share_persen": 28.47,
      "sektor_dominan_kode": "C",
      "sektor_dominan_nama": "Industri Pengolahan"
    },
    {
      "kode_wilayah": 1210,
      "nama_wilayah": "Dairi",
      "pertumbuhan": 4.52,
      "pdrb_adhk": 7976.35,
      "pdrb_perkapita_adhk": 23711.0,
      "ipm_lf": 76.68,
      "kemiskinan": 6.98,
      "tpt": 1.21,
      "tpak": 83.24,
      "pdrb_adhb": 13617.06,
      "ipm_sp2010": null,
      "share_primer_persen": 44.57,
      "share_sekunder_persen": 12.26,
      "share_tersier_persen": 43.17,
      "pertumbuhan_primer": 3.72,
      "pertumbuhan_sekunder": 0.15,
      "pertumbuhan_tersier": 6.69,
      "sektor_dominan_share_persen": 44.51,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1276,
      "nama_wilayah": "Binjai",
      "pertumbuhan": 4.5,
      "pdrb_adhk": 9741.6,
      "pdrb_perkapita_adhk": 31330.0,
      "ipm_lf": 79.2,
      "kemiskinan": 4.71,
      "tpt": 5.37,
      "tpak": 64.86,
      "pdrb_adhb": 16644.36,
      "ipm_sp2010": null,
      "share_primer_persen": 5.56,
      "share_sekunder_persen": 20.76,
      "share_tersier_persen": 73.68,
      "pertumbuhan_primer": 2.86,
      "pertumbuhan_sekunder": 1.55,
      "pertumbuhan_tersier": 5.49,
      "sektor_dominan_share_persen": 32.1,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor"
    },
    {
      "kode_wilayah": 1203,
      "nama_wilayah": "Tapanuli Selatan",
      "pertumbuhan": 4.39,
      "pdrb_adhk": 12129.95,
      "pdrb_perkapita_adhk": 37867.0,
      "ipm_lf": 75.78,
      "kemiskinan": 6.16,
      "tpt": 3.35,
      "tpak": 75.35,
      "pdrb_adhb": 23638.0,
      "ipm_sp2010": null,
      "share_primer_persen": 57.32,
      "share_sekunder_persen": 16.52,
      "share_tersier_persen": 26.16,
      "pertumbuhan_primer": 4.65,
      "pertumbuhan_sekunder": 1.91,
      "pertumbuhan_tersier": 5.42,
      "sektor_dominan_share_persen": 47.46,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1202,
      "nama_wilayah": "Mandailing Natal",
      "pertumbuhan": 4.38,
      "pdrb_adhk": 11483.69,
      "pdrb_perkapita_adhk": 22362.0,
      "ipm_lf": 74.26,
      "kemiskinan": 7.91,
      "tpt": 7.18,
      "tpak": 71.49,
      "pdrb_adhb": 22043.92,
      "ipm_sp2010": null,
      "share_primer_persen": 50.47,
      "share_sekunder_persen": 21.18,
      "share_tersier_persen": 28.35,
      "pertumbuhan_primer": 4.48,
      "pertumbuhan_sekunder": 2.56,
      "pertumbuhan_tersier": 5.61,
      "sektor_dominan_share_persen": 49.68,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1220,
      "nama_wilayah": "Padang Lawas Utara",
      "pertumbuhan": 4.27,
      "pdrb_adhk": 10276.52,
      "pdrb_perkapita_adhk": 35975.0,
      "ipm_lf": 75.12,
      "kemiskinan": 8.04,
      "tpt": 3.73,
      "tpak": 76.19,
      "pdrb_adhb": 19536.99,
      "ipm_sp2010": null,
      "share_primer_persen": 46.66,
      "share_sekunder_persen": 29.95,
      "share_tersier_persen": 23.39,
      "pertumbuhan_primer": 4.52,
      "pertumbuhan_sekunder": 2.48,
      "pertumbuhan_tersier": 6.12,
      "sektor_dominan_share_persen": 46.38,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1211,
      "nama_wilayah": "Karo",
      "pertumbuhan": 4.23,
      "pdrb_adhk": 17345.36,
      "pdrb_perkapita_adhk": 40147.0,
      "ipm_lf": 78.1,
      "kemiskinan": 6.66,
      "tpt": 1.93,
      "tpak": 86.04,
      "pdrb_adhb": 30462.81,
      "ipm_sp2010": null,
      "share_primer_persen": 53.66,
      "share_sekunder_persen": 9.9,
      "share_tersier_persen": 36.43,
      "pertumbuhan_primer": 3.09,
      "pertumbuhan_sekunder": 1.01,
      "pertumbuhan_tersier": 6.91,
      "sektor_dominan_share_persen": 53.44,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1221,
      "nama_wilayah": "Padang Lawas",
      "pertumbuhan": 4.19,
      "pdrb_adhk": 10064.06,
      "pdrb_perkapita_adhk": 35225.0,
      "ipm_lf": 73.9,
      "kemiskinan": 7.32,
      "tpt": 5.03,
      "tpak": 78.89,
      "pdrb_adhb": 20555.91,
      "ipm_sp2010": null,
      "share_primer_persen": 54.85,
      "share_sekunder_persen": 28.08,
      "share_tersier_persen": 17.07,
      "pertumbuhan_primer": 4.74,
      "pertumbuhan_sekunder": 2.39,
      "pertumbuhan_tersier": 5.44,
      "sektor_dominan_share_persen": 54.31,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1207,
      "nama_wilayah": "Labuhan Batu",
      "pertumbuhan": 4.18,
      "pdrb_adhk": 29092.77,
      "pdrb_perkapita_adhk": 55200.0,
      "ipm_lf": 75.79,
      "kemiskinan": 7.37,
      "tpt": 5.53,
      "tpak": 66.21,
      "pdrb_adhb": 54829.28,
      "ipm_sp2010": null,
      "share_primer_persen": 31.41,
      "share_sekunder_persen": 38.09,
      "share_tersier_persen": 30.5,
      "pertumbuhan_primer": 2.44,
      "pertumbuhan_sekunder": 4.0,
      "pertumbuhan_tersier": 6.29,
      "sektor_dominan_share_persen": 30.81,
      "sektor_dominan_kode": "C",
      "sektor_dominan_nama": "Industri Pengolahan"
    },
    {
      "kode_wilayah": 1217,
      "nama_wilayah": "Samosir",
      "pertumbuhan": 4.14,
      "pdrb_adhk": 3794.86,
      "pdrb_perkapita_adhk": 26205.0,
      "ipm_lf": 74.63,
      "kemiskinan": 10.79,
      "tpt": 0.87,
      "tpak": 84.8,
      "pdrb_adhb": 6509.11,
      "ipm_sp2010": null,
      "share_primer_persen": 50.02,
      "share_sekunder_persen": 11.48,
      "share_tersier_persen": 38.49,
      "pertumbuhan_primer": 2.19,
      "pertumbuhan_sekunder": 0.07,
      "pertumbuhan_tersier": 8.13,
      "sektor_dominan_share_persen": 49.39,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1223,
      "nama_wilayah": "Labuhan Batu Utara",
      "pertumbuhan": 4.14,
      "pdrb_adhk": 21378.55,
      "pdrb_perkapita_adhk": 51454.0,
      "ipm_lf": 76.71,
      "kemiskinan": 8.42,
      "tpt": 4.21,
      "tpak": 73.4,
      "pdrb_adhb": 39677.85,
      "ipm_sp2010": null,
      "share_primer_persen": 42.87,
      "share_sekunder_persen": 31.14,
      "share_tersier_persen": 25.99,
      "pertumbuhan_primer": 3.98,
      "pertumbuhan_sekunder": 3.51,
      "pertumbuhan_tersier": 5.2,
      "sektor_dominan_share_persen": 42.23,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1206,
      "nama_wilayah": "Toba",
      "pertumbuhan": 4.1,
      "pdrb_adhk": 6743.59,
      "pdrb_perkapita_adhk": 30711.0,
      "ipm_lf": 79.17,
      "kemiskinan": 7.21,
      "tpt": 1.0,
      "tpak": 78.31,
      "pdrb_adhb": 10831.86,
      "ipm_sp2010": null,
      "share_primer_persen": 31.03,
      "share_sekunder_persen": 24.29,
      "share_tersier_persen": 44.68,
      "pertumbuhan_primer": 4.41,
      "pertumbuhan_sekunder": -0.88,
      "pertumbuhan_tersier": 6.79,
      "sektor_dominan_share_persen": 30.72,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1213,
      "nama_wilayah": "Langkat",
      "pertumbuhan": 4.1,
      "pdrb_adhk": 36311.27,
      "pdrb_perkapita_adhk": 33314.0,
      "ipm_lf": 75.58,
      "kemiskinan": 8.42,
      "tpt": 5.85,
      "tpak": 70.81,
      "pdrb_adhb": 68152.02,
      "ipm_sp2010": null,
      "share_primer_persen": 54.44,
      "share_sekunder_persen": 20.39,
      "share_tersier_persen": 25.17,
      "pertumbuhan_primer": 4.22,
      "pertumbuhan_sekunder": 3.04,
      "pertumbuhan_tersier": 4.73,
      "sektor_dominan_share_persen": 44.9,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1273,
      "nama_wilayah": "Pematang Siantar",
      "pertumbuhan": 4.09,
      "pdrb_adhk": 11210.47,
      "pdrb_perkapita_adhk": 40152.0,
      "ipm_lf": 81.71,
      "kemiskinan": 6.24,
      "tpt": 7.74,
      "tpak": 73.73,
      "pdrb_adhb": 18451.1,
      "ipm_sp2010": null,
      "share_primer_persen": 1.56,
      "share_sekunder_persen": 26.81,
      "share_tersier_persen": 71.63,
      "pertumbuhan_primer": 3.75,
      "pertumbuhan_sekunder": 1.74,
      "pertumbuhan_tersier": 5.01,
      "sektor_dominan_share_persen": 29.86,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor"
    },
    {
      "kode_wilayah": 1215,
      "nama_wilayah": "Humbang Hasundutan",
      "pertumbuhan": 3.8,
      "pdrb_adhk": 4991.83,
      "pdrb_perkapita_adhk": 23832.0,
      "ipm_lf": 73.93,
      "kemiskinan": 7.8,
      "tpt": 0.72,
      "tpak": 87.0,
      "pdrb_adhb": 8831.08,
      "ipm_sp2010": null,
      "share_primer_persen": 43.95,
      "share_sekunder_persen": 15.02,
      "share_tersier_persen": 41.02,
      "pertumbuhan_primer": 3.65,
      "pertumbuhan_sekunder": 0.68,
      "pertumbuhan_tersier": 5.16,
      "sektor_dominan_share_persen": 43.33,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1201,
      "nama_wilayah": "Nias",
      "pertumbuhan": 3.63,
      "pdrb_adhk": 3072.05,
      "pdrb_perkapita_adhk": 19503.0,
      "ipm_lf": 66.79,
      "kemiskinan": 14.51,
      "tpt": 2.08,
      "tpak": 77.37,
      "pdrb_adhb": 5668.82,
      "ipm_sp2010": null,
      "share_primer_persen": 60.08,
      "share_sekunder_persen": 9.96,
      "share_tersier_persen": 29.96,
      "pertumbuhan_primer": 3.87,
      "pertumbuhan_sekunder": -1.89,
      "pertumbuhan_tersier": 5.13,
      "sektor_dominan_share_persen": 50.62,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1278,
      "nama_wilayah": "Gunungsitoli",
      "pertumbuhan": 3.43,
      "pdrb_adhk": 4040.87,
      "pdrb_perkapita_adhk": 27393.0,
      "ipm_lf": 73.29,
      "kemiskinan": 13.85,
      "tpt": 3.29,
      "tpak": 71.14,
      "pdrb_adhb": 7647.11,
      "ipm_sp2010": null,
      "share_primer_persen": 16.11,
      "share_sekunder_persen": 18.68,
      "share_tersier_persen": 65.21,
      "pertumbuhan_primer": 1.83,
      "pertumbuhan_sekunder": -0.09,
      "pertumbuhan_tersier": 4.9,
      "sektor_dominan_share_persen": 30.46,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor"
    },
    {
      "kode_wilayah": 1224,
      "nama_wilayah": "Nias Utara",
      "pertumbuhan": 3.4,
      "pdrb_adhk": 2769.93,
      "pdrb_perkapita_adhk": 17157.0,
      "ipm_lf": 67.38,
      "kemiskinan": 20.79,
      "tpt": 2.4,
      "tpak": 78.91,
      "pdrb_adhb": 5128.29,
      "ipm_sp2010": null,
      "share_primer_persen": 60.77,
      "share_sekunder_persen": 8.74,
      "share_tersier_persen": 30.49,
      "pertumbuhan_primer": 2.9,
      "pertumbuhan_sekunder": 1.68,
      "pertumbuhan_tersier": 4.91,
      "sektor_dominan_share_persen": 54.73,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1219,
      "nama_wilayah": "Batu Bara",
      "pertumbuhan": 3.39,
      "pdrb_adhk": 28549.99,
      "pdrb_perkapita_adhk": 64302.0,
      "ipm_lf": 73.92,
      "kemiskinan": 10.1,
      "tpt": 5.44,
      "tpak": 70.31,
      "pdrb_adhb": 51388.29,
      "ipm_sp2010": null,
      "share_primer_persen": 22.71,
      "share_sekunder_persen": 50.16,
      "share_tersier_persen": 27.13,
      "pertumbuhan_primer": 2.2,
      "pertumbuhan_sekunder": 2.18,
      "pertumbuhan_tersier": 6.76,
      "sektor_dominan_share_persen": 44.68,
      "sektor_dominan_kode": "C",
      "sektor_dominan_nama": "Industri Pengolahan"
    },
    {
      "kode_wilayah": 1204,
      "nama_wilayah": "Tapanuli Tengah",
      "pertumbuhan": 3.25,
      "pdrb_adhk": 8347.56,
      "pdrb_perkapita_adhk": 20718.0,
      "ipm_lf": 73.97,
      "kemiskinan": 11.03,
      "tpt": 7.21,
      "tpak": 77.51,
      "pdrb_adhb": 14559.65,
      "ipm_sp2010": null,
      "share_primer_persen": 48.98,
      "share_sekunder_persen": 21.14,
      "share_tersier_persen": 29.88,
      "pertumbuhan_primer": 4.61,
      "pertumbuhan_sekunder": 0.92,
      "pertumbuhan_tersier": 2.76,
      "sektor_dominan_share_persen": 48.69,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1274,
      "nama_wilayah": "Tebing Tinggi",
      "pertumbuhan": 3.07,
      "pdrb_adhk": 4637.74,
      "pdrb_perkapita_adhk": 25347.0,
      "ipm_lf": 79.26,
      "kemiskinan": 8.74,
      "tpt": 5.99,
      "tpak": 71.77,
      "pdrb_adhb": 8265.04,
      "ipm_sp2010": null,
      "share_primer_persen": 1.53,
      "share_sekunder_persen": 24.98,
      "share_tersier_persen": 73.49,
      "pertumbuhan_primer": 2.65,
      "pertumbuhan_sekunder": 1.91,
      "pertumbuhan_tersier": 3.48,
      "sektor_dominan_share_persen": 25.67,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor"
    },
    {
      "kode_wilayah": 1214,
      "nama_wilayah": "Nias Selatan",
      "pertumbuhan": 3.04,
      "pdrb_adhk": 4952.27,
      "pdrb_perkapita_adhk": 12467.0,
      "ipm_lf": 66.74,
      "kemiskinan": 16.16,
      "tpt": 2.98,
      "tpak": 78.78,
      "pdrb_adhb": 9629.63,
      "ipm_sp2010": null,
      "share_primer_persen": 52.76,
      "share_sekunder_persen": 12.66,
      "share_tersier_persen": 34.58,
      "pertumbuhan_primer": 3.3,
      "pertumbuhan_sekunder": -0.14,
      "pertumbuhan_tersier": 3.85,
      "sektor_dominan_share_persen": 46.45,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    },
    {
      "kode_wilayah": 1271,
      "nama_wilayah": "Sibolga",
      "pertumbuhan": 3.03,
      "pdrb_adhk": 4178.0,
      "pdrb_perkapita_adhk": 45293.0,
      "ipm_lf": 78.11,
      "kemiskinan": 10.28,
      "tpt": 6.44,
      "tpak": 69.1,
      "pdrb_adhb": 7575.0,
      "ipm_sp2010": null,
      "share_primer_persen": 17.48,
      "share_sekunder_persen": 15.66,
      "share_tersier_persen": 66.86,
      "pertumbuhan_primer": 0.68,
      "pertumbuhan_sekunder": 0.75,
      "pertumbuhan_tersier": 4.21,
      "sektor_dominan_share_persen": 28.78,
      "sektor_dominan_kode": "G",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor"
    },
    {
      "kode_wilayah": 1225,
      "nama_wilayah": "Nias Barat",
      "pertumbuhan": 2.23,
      "pdrb_adhk": 1458.9,
      "pdrb_perkapita_adhk": 14718.0,
      "ipm_lf": 66.65,
      "kemiskinan": 22.47,
      "tpt": 0.97,
      "tpak": 82.6,
      "pdrb_adhb": 2671.71,
      "ipm_sp2010": null,
      "share_primer_persen": 60.64,
      "share_sekunder_persen": 9.0,
      "share_tersier_persen": 30.36,
      "pertumbuhan_primer": 2.73,
      "pertumbuhan_sekunder": 0.06,
      "pertumbuhan_tersier": 1.89,
      "sektor_dominan_share_persen": 57.16,
      "sektor_dominan_kode": "A",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan"
    }
  ],
  "rankings": {
    "pertumbuhan": {
      "label": "Pertumbuhan Ekonomi",
      "ranking": [
        {
          "peringkat": 1,
          "nama_wilayah": "Pakpak Bharat",
          "nilai": 5.47
        },
        {
          "peringkat": 2,
          "nama_wilayah": "Medan",
          "nilai": 5.1
        },
        {
          "peringkat": 3,
          "nama_wilayah": "Serdang Bedagai",
          "nilai": 5.07
        },
        {
          "peringkat": 4,
          "nama_wilayah": "Padangsidimpuan",
          "nilai": 4.82
        },
        {
          "peringkat": 5,
          "nama_wilayah": "Tanjung Balai",
          "nilai": 4.76
        },
        {
          "peringkat": 6,
          "nama_wilayah": "Simalungun",
          "nilai": 4.73
        },
        {
          "peringkat": 7,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai": 4.7
        },
        {
          "peringkat": 8,
          "nama_wilayah": "Asahan",
          "nilai": 4.6
        },
        {
          "peringkat": 9,
          "nama_wilayah": "Tapanuli Utara",
          "nilai": 4.58
        },
        {
          "peringkat": 10,
          "nama_wilayah": "Deli Serdang",
          "nilai": 4.55
        },
        {
          "peringkat": 11,
          "nama_wilayah": "Dairi",
          "nilai": 4.52
        },
        {
          "peringkat": 12,
          "nama_wilayah": "Binjai",
          "nilai": 4.5
        },
        {
          "peringkat": 13,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai": 4.39
        },
        {
          "peringkat": 14,
          "nama_wilayah": "Mandailing Natal",
          "nilai": 4.38
        },
        {
          "peringkat": 15,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai": 4.27
        },
        {
          "peringkat": 16,
          "nama_wilayah": "Karo",
          "nilai": 4.23
        },
        {
          "peringkat": 17,
          "nama_wilayah": "Padang Lawas",
          "nilai": 4.19
        },
        {
          "peringkat": 18,
          "nama_wilayah": "Labuhan Batu",
          "nilai": 4.18
        },
        {
          "peringkat": 19,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai": 4.14
        },
        {
          "peringkat": 20,
          "nama_wilayah": "Samosir",
          "nilai": 4.14
        },
        {
          "peringkat": 21,
          "nama_wilayah": "Toba",
          "nilai": 4.1
        },
        {
          "peringkat": 22,
          "nama_wilayah": "Langkat",
          "nilai": 4.1
        },
        {
          "peringkat": 23,
          "nama_wilayah": "Pematang Siantar",
          "nilai": 4.09
        },
        {
          "peringkat": 24,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai": 3.8
        },
        {
          "peringkat": 25,
          "nama_wilayah": "Nias",
          "nilai": 3.63
        },
        {
          "peringkat": 26,
          "nama_wilayah": "Gunungsitoli",
          "nilai": 3.43
        },
        {
          "peringkat": 27,
          "nama_wilayah": "Nias Utara",
          "nilai": 3.4
        },
        {
          "peringkat": 28,
          "nama_wilayah": "Batu Bara",
          "nilai": 3.39
        },
        {
          "peringkat": 29,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai": 3.25
        },
        {
          "peringkat": 30,
          "nama_wilayah": "Tebing Tinggi",
          "nilai": 3.07
        },
        {
          "peringkat": 31,
          "nama_wilayah": "Nias Selatan",
          "nilai": 3.04
        },
        {
          "peringkat": 32,
          "nama_wilayah": "Sibolga",
          "nilai": 3.03
        },
        {
          "peringkat": 33,
          "nama_wilayah": "Nias Barat",
          "nilai": 2.23
        }
      ]
    },
    "pdrb_adhk": {
      "label": "PDRB ADHK",
      "ranking": [
        {
          "peringkat": 1,
          "nama_wilayah": "Medan",
          "nilai": 191540.51
        },
        {
          "peringkat": 2,
          "nama_wilayah": "Deli Serdang",
          "nilai": 87683.33
        },
        {
          "peringkat": 3,
          "nama_wilayah": "Langkat",
          "nilai": 36311.27
        },
        {
          "peringkat": 4,
          "nama_wilayah": "Simalungun",
          "nilai": 34616.99
        },
        {
          "peringkat": 5,
          "nama_wilayah": "Asahan",
          "nilai": 32783.93
        },
        {
          "peringkat": 6,
          "nama_wilayah": "Labuhan Batu",
          "nilai": 29092.77
        },
        {
          "peringkat": 7,
          "nama_wilayah": "Batu Bara",
          "nilai": 28549.99
        },
        {
          "peringkat": 8,
          "nama_wilayah": "Serdang Bedagai",
          "nilai": 24043.8
        },
        {
          "peringkat": 9,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai": 23682.47
        },
        {
          "peringkat": 10,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai": 21378.55
        },
        {
          "peringkat": 11,
          "nama_wilayah": "Karo",
          "nilai": 17345.36
        },
        {
          "peringkat": 12,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai": 12129.95
        },
        {
          "peringkat": 13,
          "nama_wilayah": "Mandailing Natal",
          "nilai": 11483.69
        },
        {
          "peringkat": 14,
          "nama_wilayah": "Pematang Siantar",
          "nilai": 11210.47
        },
        {
          "peringkat": 15,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai": 10276.52
        },
        {
          "peringkat": 16,
          "nama_wilayah": "Padang Lawas",
          "nilai": 10064.06
        },
        {
          "peringkat": 17,
          "nama_wilayah": "Binjai",
          "nilai": 9741.6
        },
        {
          "peringkat": 18,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai": 8347.56
        },
        {
          "peringkat": 19,
          "nama_wilayah": "Dairi",
          "nilai": 7976.35
        },
        {
          "peringkat": 20,
          "nama_wilayah": "Tapanuli Utara",
          "nilai": 7248.51
        },
        {
          "peringkat": 21,
          "nama_wilayah": "Tanjung Balai",
          "nilai": 7065.41
        },
        {
          "peringkat": 22,
          "nama_wilayah": "Toba",
          "nilai": 6743.59
        },
        {
          "peringkat": 23,
          "nama_wilayah": "Padangsidimpuan",
          "nilai": 5267.67
        },
        {
          "peringkat": 24,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai": 4991.83
        },
        {
          "peringkat": 25,
          "nama_wilayah": "Nias Selatan",
          "nilai": 4952.27
        },
        {
          "peringkat": 26,
          "nama_wilayah": "Tebing Tinggi",
          "nilai": 4637.74
        },
        {
          "peringkat": 27,
          "nama_wilayah": "Sibolga",
          "nilai": 4178.0
        },
        {
          "peringkat": 28,
          "nama_wilayah": "Gunungsitoli",
          "nilai": 4040.87
        },
        {
          "peringkat": 29,
          "nama_wilayah": "Samosir",
          "nilai": 3794.86
        },
        {
          "peringkat": 30,
          "nama_wilayah": "Nias",
          "nilai": 3072.05
        },
        {
          "peringkat": 31,
          "nama_wilayah": "Nias Utara",
          "nilai": 2769.93
        },
        {
          "peringkat": 32,
          "nama_wilayah": "Nias Barat",
          "nilai": 1458.9
        },
        {
          "peringkat": 33,
          "nama_wilayah": "Pakpak Bharat",
          "nilai": 1058.92
        }
      ]
    },
    "pdrb_perkapita_adhk": {
      "label": "PDRB per Kapita ADHK",
      "ranking": [
        {
          "peringkat": 1,
          "nama_wilayah": "Medan",
          "nilai": 76669.0
        },
        {
          "peringkat": 2,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai": 69201.0
        },
        {
          "peringkat": 3,
          "nama_wilayah": "Batu Bara",
          "nilai": 64302.0
        },
        {
          "peringkat": 4,
          "nama_wilayah": "Labuhan Batu",
          "nilai": 55200.0
        },
        {
          "peringkat": 5,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai": 51454.0
        },
        {
          "peringkat": 6,
          "nama_wilayah": "Sibolga",
          "nilai": 45293.0
        },
        {
          "peringkat": 7,
          "nama_wilayah": "Deli Serdang",
          "nilai": 42195.0
        },
        {
          "peringkat": 8,
          "nama_wilayah": "Pematang Siantar",
          "nilai": 40152.0
        },
        {
          "peringkat": 9,
          "nama_wilayah": "Karo",
          "nilai": 40147.0
        },
        {
          "peringkat": 10,
          "nama_wilayah": "Asahan",
          "nilai": 39758.0
        },
        {
          "peringkat": 11,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai": 37867.0
        },
        {
          "peringkat": 12,
          "nama_wilayah": "Tanjung Balai",
          "nilai": 37569.0
        },
        {
          "peringkat": 13,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai": 35975.0
        },
        {
          "peringkat": 14,
          "nama_wilayah": "Padang Lawas",
          "nilai": 35225.0
        },
        {
          "peringkat": 15,
          "nama_wilayah": "Serdang Bedagai",
          "nilai": 34345.0
        },
        {
          "peringkat": 16,
          "nama_wilayah": "Langkat",
          "nilai": 33314.0
        },
        {
          "peringkat": 17,
          "nama_wilayah": "Simalungun",
          "nilai": 32428.0
        },
        {
          "peringkat": 18,
          "nama_wilayah": "Binjai",
          "nilai": 31330.0
        },
        {
          "peringkat": 19,
          "nama_wilayah": "Toba",
          "nilai": 30711.0
        },
        {
          "peringkat": 20,
          "nama_wilayah": "Gunungsitoli",
          "nilai": 27393.0
        },
        {
          "peringkat": 21,
          "nama_wilayah": "Samosir",
          "nilai": 26205.0
        },
        {
          "peringkat": 22,
          "nama_wilayah": "Tebing Tinggi",
          "nilai": 25347.0
        },
        {
          "peringkat": 23,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai": 23832.0
        },
        {
          "peringkat": 24,
          "nama_wilayah": "Dairi",
          "nilai": 23711.0
        },
        {
          "peringkat": 25,
          "nama_wilayah": "Mandailing Natal",
          "nilai": 22362.0
        },
        {
          "peringkat": 26,
          "nama_wilayah": "Tapanuli Utara",
          "nilai": 21908.0
        },
        {
          "peringkat": 27,
          "nama_wilayah": "Padangsidimpuan",
          "nilai": 21603.0
        },
        {
          "peringkat": 28,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai": 20718.0
        },
        {
          "peringkat": 29,
          "nama_wilayah": "Nias",
          "nilai": 19503.0
        },
        {
          "peringkat": 30,
          "nama_wilayah": "Pakpak Bharat",
          "nilai": 18498.0
        },
        {
          "peringkat": 31,
          "nama_wilayah": "Nias Utara",
          "nilai": 17157.0
        },
        {
          "peringkat": 32,
          "nama_wilayah": "Nias Barat",
          "nilai": 14718.0
        },
        {
          "peringkat": 33,
          "nama_wilayah": "Nias Selatan",
          "nilai": 12467.0
        }
      ]
    },
    "ipm_lf": {
      "label": "Indeks Pembangunan Manusia (IPM)",
      "ranking": [
        {
          "peringkat": 1,
          "nama_wilayah": "Medan",
          "nilai": 83.74
        },
        {
          "peringkat": 2,
          "nama_wilayah": "Pematang Siantar",
          "nilai": 81.71
        },
        {
          "peringkat": 3,
          "nama_wilayah": "Tebing Tinggi",
          "nilai": 79.26
        },
        {
          "peringkat": 4,
          "nama_wilayah": "Binjai",
          "nilai": 79.2
        },
        {
          "peringkat": 5,
          "nama_wilayah": "Padangsidimpuan",
          "nilai": 79.19
        },
        {
          "peringkat": 6,
          "nama_wilayah": "Toba",
          "nilai": 79.17
        },
        {
          "peringkat": 7,
          "nama_wilayah": "Deli Serdang",
          "nilai": 78.29
        },
        {
          "peringkat": 8,
          "nama_wilayah": "Sibolga",
          "nilai": 78.11
        },
        {
          "peringkat": 9,
          "nama_wilayah": "Karo",
          "nilai": 78.1
        },
        {
          "peringkat": 10,
          "nama_wilayah": "Tapanuli Utara",
          "nilai": 78.09
        },
        {
          "peringkat": 11,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai": 76.71
        },
        {
          "peringkat": 12,
          "nama_wilayah": "Tanjung Balai",
          "nilai": 76.7
        },
        {
          "peringkat": 13,
          "nama_wilayah": "Dairi",
          "nilai": 76.68
        },
        {
          "peringkat": 14,
          "nama_wilayah": "Simalungun",
          "nilai": 76.48
        },
        {
          "peringkat": 15,
          "nama_wilayah": "Labuhan Batu",
          "nilai": 75.79
        },
        {
          "peringkat": 16,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai": 75.78
        },
        {
          "peringkat": 17,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai": 75.74
        },
        {
          "peringkat": 18,
          "nama_wilayah": "Langkat",
          "nilai": 75.58
        },
        {
          "peringkat": 19,
          "nama_wilayah": "Asahan",
          "nilai": 75.13
        },
        {
          "peringkat": 20,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai": 75.12
        },
        {
          "peringkat": 21,
          "nama_wilayah": "Serdang Bedagai",
          "nilai": 74.69
        },
        {
          "peringkat": 22,
          "nama_wilayah": "Samosir",
          "nilai": 74.63
        },
        {
          "peringkat": 23,
          "nama_wilayah": "Mandailing Natal",
          "nilai": 74.26
        },
        {
          "peringkat": 24,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai": 73.97
        },
        {
          "peringkat": 25,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai": 73.93
        },
        {
          "peringkat": 26,
          "nama_wilayah": "Batu Bara",
          "nilai": 73.92
        },
        {
          "peringkat": 27,
          "nama_wilayah": "Padang Lawas",
          "nilai": 73.9
        },
        {
          "peringkat": 28,
          "nama_wilayah": "Pakpak Bharat",
          "nilai": 73.89
        },
        {
          "peringkat": 29,
          "nama_wilayah": "Gunungsitoli",
          "nilai": 73.29
        },
        {
          "peringkat": 30,
          "nama_wilayah": "Nias Utara",
          "nilai": 67.38
        },
        {
          "peringkat": 31,
          "nama_wilayah": "Nias",
          "nilai": 66.79
        },
        {
          "peringkat": 32,
          "nama_wilayah": "Nias Selatan",
          "nilai": 66.74
        },
        {
          "peringkat": 33,
          "nama_wilayah": "Nias Barat",
          "nilai": 66.65
        }
      ]
    },
    "kemiskinan": {
      "label": "Persentase Kemiskinan",
      "ranking": [
        {
          "peringkat": 1,
          "nama_wilayah": "Deli Serdang",
          "nilai": 3.11
        },
        {
          "peringkat": 2,
          "nama_wilayah": "Binjai",
          "nilai": 4.71
        },
        {
          "peringkat": 3,
          "nama_wilayah": "Padangsidimpuan",
          "nilai": 5.61
        },
        {
          "peringkat": 4,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai": 6.16
        },
        {
          "peringkat": 5,
          "nama_wilayah": "Serdang Bedagai",
          "nilai": 6.18
        },
        {
          "peringkat": 6,
          "nama_wilayah": "Pematang Siantar",
          "nilai": 6.24
        },
        {
          "peringkat": 7,
          "nama_wilayah": "Pakpak Bharat",
          "nilai": 6.4
        },
        {
          "peringkat": 8,
          "nama_wilayah": "Karo",
          "nilai": 6.66
        },
        {
          "peringkat": 9,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai": 6.8
        },
        {
          "peringkat": 10,
          "nama_wilayah": "Simalungun",
          "nilai": 6.91
        },
        {
          "peringkat": 11,
          "nama_wilayah": "Dairi",
          "nilai": 6.98
        },
        {
          "peringkat": 12,
          "nama_wilayah": "Asahan",
          "nilai": 7.18
        },
        {
          "peringkat": 13,
          "nama_wilayah": "Toba",
          "nilai": 7.21
        },
        {
          "peringkat": 14,
          "nama_wilayah": "Medan",
          "nilai": 7.25
        },
        {
          "peringkat": 15,
          "nama_wilayah": "Padang Lawas",
          "nilai": 7.32
        },
        {
          "peringkat": 16,
          "nama_wilayah": "Labuhan Batu",
          "nilai": 7.37
        },
        {
          "peringkat": 17,
          "nama_wilayah": "Tapanuli Utara",
          "nilai": 7.47
        },
        {
          "peringkat": 18,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai": 7.8
        },
        {
          "peringkat": 19,
          "nama_wilayah": "Mandailing Natal",
          "nilai": 7.91
        },
        {
          "peringkat": 20,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai": 8.04
        },
        {
          "peringkat": 21,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai": 8.42
        },
        {
          "peringkat": 22,
          "nama_wilayah": "Langkat",
          "nilai": 8.42
        },
        {
          "peringkat": 23,
          "nama_wilayah": "Tebing Tinggi",
          "nilai": 8.74
        },
        {
          "peringkat": 24,
          "nama_wilayah": "Batu Bara",
          "nilai": 10.1
        },
        {
          "peringkat": 25,
          "nama_wilayah": "Sibolga",
          "nilai": 10.28
        },
        {
          "peringkat": 26,
          "nama_wilayah": "Tanjung Balai",
          "nilai": 10.67
        },
        {
          "peringkat": 27,
          "nama_wilayah": "Samosir",
          "nilai": 10.79
        },
        {
          "peringkat": 28,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai": 11.03
        },
        {
          "peringkat": 29,
          "nama_wilayah": "Gunungsitoli",
          "nilai": 13.85
        },
        {
          "peringkat": 30,
          "nama_wilayah": "Nias",
          "nilai": 14.51
        },
        {
          "peringkat": 31,
          "nama_wilayah": "Nias Selatan",
          "nilai": 16.16
        },
        {
          "peringkat": 32,
          "nama_wilayah": "Nias Utara",
          "nilai": 20.79
        },
        {
          "peringkat": 33,
          "nama_wilayah": "Nias Barat",
          "nilai": 22.47
        }
      ]
    },
    "tpt": {
      "label": "Tingkat Pengangguran Terbuka (TPT)",
      "ranking": [
        {
          "peringkat": 1,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai": 0.72
        },
        {
          "peringkat": 2,
          "nama_wilayah": "Samosir",
          "nilai": 0.87
        },
        {
          "peringkat": 3,
          "nama_wilayah": "Pakpak Bharat",
          "nilai": 0.91
        },
        {
          "peringkat": 4,
          "nama_wilayah": "Nias Barat",
          "nilai": 0.97
        },
        {
          "peringkat": 5,
          "nama_wilayah": "Toba",
          "nilai": 1.0
        },
        {
          "peringkat": 6,
          "nama_wilayah": "Tapanuli Utara",
          "nilai": 1.1
        },
        {
          "peringkat": 7,
          "nama_wilayah": "Dairi",
          "nilai": 1.21
        },
        {
          "peringkat": 8,
          "nama_wilayah": "Karo",
          "nilai": 1.93
        },
        {
          "peringkat": 9,
          "nama_wilayah": "Nias",
          "nilai": 2.08
        },
        {
          "peringkat": 10,
          "nama_wilayah": "Nias Utara",
          "nilai": 2.4
        },
        {
          "peringkat": 11,
          "nama_wilayah": "Nias Selatan",
          "nilai": 2.98
        },
        {
          "peringkat": 12,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai": 3.19
        },
        {
          "peringkat": 13,
          "nama_wilayah": "Gunungsitoli",
          "nilai": 3.29
        },
        {
          "peringkat": 14,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai": 3.35
        },
        {
          "peringkat": 15,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai": 3.73
        },
        {
          "peringkat": 16,
          "nama_wilayah": "Tanjung Balai",
          "nilai": 3.81
        },
        {
          "peringkat": 17,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai": 4.21
        },
        {
          "peringkat": 18,
          "nama_wilayah": "Serdang Bedagai",
          "nilai": 4.31
        },
        {
          "peringkat": 19,
          "nama_wilayah": "Simalungun",
          "nilai": 4.48
        },
        {
          "peringkat": 20,
          "nama_wilayah": "Padang Lawas",
          "nilai": 5.03
        },
        {
          "peringkat": 21,
          "nama_wilayah": "Binjai",
          "nilai": 5.37
        },
        {
          "peringkat": 22,
          "nama_wilayah": "Batu Bara",
          "nilai": 5.44
        },
        {
          "peringkat": 23,
          "nama_wilayah": "Asahan",
          "nilai": 5.46
        },
        {
          "peringkat": 24,
          "nama_wilayah": "Labuhan Batu",
          "nilai": 5.53
        },
        {
          "peringkat": 25,
          "nama_wilayah": "Langkat",
          "nilai": 5.85
        },
        {
          "peringkat": 26,
          "nama_wilayah": "Tebing Tinggi",
          "nilai": 5.99
        },
        {
          "peringkat": 27,
          "nama_wilayah": "Sibolga",
          "nilai": 6.44
        },
        {
          "peringkat": 28,
          "nama_wilayah": "Padangsidimpuan",
          "nilai": 7.0
        },
        {
          "peringkat": 29,
          "nama_wilayah": "Mandailing Natal",
          "nilai": 7.18
        },
        {
          "peringkat": 30,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai": 7.21
        },
        {
          "peringkat": 31,
          "nama_wilayah": "Deli Serdang",
          "nilai": 7.69
        },
        {
          "peringkat": 32,
          "nama_wilayah": "Pematang Siantar",
          "nilai": 7.74
        },
        {
          "peringkat": 33,
          "nama_wilayah": "Medan",
          "nilai": 7.99
        }
      ]
    },
    "tpak": {
      "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
      "ranking": [
        {
          "peringkat": 1,
          "nama_wilayah": "Pakpak Bharat",
          "nilai": 87.28
        },
        {
          "peringkat": 2,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai": 87.0
        },
        {
          "peringkat": 3,
          "nama_wilayah": "Karo",
          "nilai": 86.04
        },
        {
          "peringkat": 4,
          "nama_wilayah": "Samosir",
          "nilai": 84.8
        },
        {
          "peringkat": 5,
          "nama_wilayah": "Dairi",
          "nilai": 83.24
        },
        {
          "peringkat": 6,
          "nama_wilayah": "Tapanuli Utara",
          "nilai": 82.91
        },
        {
          "peringkat": 7,
          "nama_wilayah": "Nias Barat",
          "nilai": 82.6
        },
        {
          "peringkat": 8,
          "nama_wilayah": "Nias Utara",
          "nilai": 78.91
        },
        {
          "peringkat": 9,
          "nama_wilayah": "Padang Lawas",
          "nilai": 78.89
        },
        {
          "peringkat": 10,
          "nama_wilayah": "Nias Selatan",
          "nilai": 78.78
        },
        {
          "peringkat": 11,
          "nama_wilayah": "Toba",
          "nilai": 78.31
        },
        {
          "peringkat": 12,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai": 77.51
        },
        {
          "peringkat": 13,
          "nama_wilayah": "Nias",
          "nilai": 77.37
        },
        {
          "peringkat": 14,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai": 76.19
        },
        {
          "peringkat": 15,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai": 75.35
        },
        {
          "peringkat": 16,
          "nama_wilayah": "Simalungun",
          "nilai": 74.52
        },
        {
          "peringkat": 17,
          "nama_wilayah": "Pematang Siantar",
          "nilai": 73.73
        },
        {
          "peringkat": 18,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai": 73.4
        },
        {
          "peringkat": 19,
          "nama_wilayah": "Tanjung Balai",
          "nilai": 73.02
        },
        {
          "peringkat": 20,
          "nama_wilayah": "Serdang Bedagai",
          "nilai": 72.88
        },
        {
          "peringkat": 21,
          "nama_wilayah": "Tebing Tinggi",
          "nilai": 71.77
        },
        {
          "peringkat": 22,
          "nama_wilayah": "Mandailing Natal",
          "nilai": 71.49
        },
        {
          "peringkat": 23,
          "nama_wilayah": "Gunungsitoli",
          "nilai": 71.14
        },
        {
          "peringkat": 24,
          "nama_wilayah": "Langkat",
          "nilai": 70.81
        },
        {
          "peringkat": 25,
          "nama_wilayah": "Batu Bara",
          "nilai": 70.31
        },
        {
          "peringkat": 26,
          "nama_wilayah": "Deli Serdang",
          "nilai": 70.13
        },
        {
          "peringkat": 27,
          "nama_wilayah": "Padangsidimpuan",
          "nilai": 69.78
        },
        {
          "peringkat": 28,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai": 69.62
        },
        {
          "peringkat": 29,
          "nama_wilayah": "Asahan",
          "nilai": 69.12
        },
        {
          "peringkat": 30,
          "nama_wilayah": "Sibolga",
          "nilai": 69.1
        },
        {
          "peringkat": 31,
          "nama_wilayah": "Labuhan Batu",
          "nilai": 66.21
        },
        {
          "peringkat": 32,
          "nama_wilayah": "Medan",
          "nilai": 65.66
        },
        {
          "peringkat": 33,
          "nama_wilayah": "Binjai",
          "nilai": 64.86
        }
      ]
    }
  },
  "provinsi": {
    "pertumbuhan": 4.53,
    "pdrb_adhk": 661204.18,
    "pdrb_perkapita_adhk": 41428.0,
    "ipm_lf": 76.47,
    "kemiskinan": 7.36,
    "tpt": 5.32,
    "tpak": 72.29
  },
  "tahun_tersedia": [
    2016,
    2017,
    2018,
    2019,
    2020,
    2021,
    2022,
    2023,
    2024,
    2025
  ]
};

export const DEFAULT_FAKTOR_DATA = {
  "target": "pertumbuhan",
  "target_label": "Pertumbuhan Ekonomi",
  "korelasi": {
    "pdrb_adhk": {
      "label": "PDRB ADHK",
      "korelasi": 0.0481,
      "p_value": 0.3833,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Positif"
    },
    "pdrb_perkapita_adhk": {
      "label": "PDRB per Kapita ADHK",
      "korelasi": 0.0385,
      "p_value": 0.4856,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Positif"
    },
    "ipm_lf": {
      "label": "Indeks Pembangunan Manusia (IPM)",
      "korelasi": -0.0827,
      "p_value": 0.1339,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Negatif"
    },
    "kemiskinan": {
      "label": "Persentase Kemiskinan",
      "korelasi": -0.0551,
      "p_value": 0.3187,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Negatif"
    },
    "tpt": {
      "label": "Tingkat Pengangguran Terbuka (TPT)",
      "korelasi": -0.0923,
      "p_value": 0.094,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Negatif"
    },
    "tpak": {
      "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
      "korelasi": 0.053,
      "p_value": 0.3373,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Positif"
    }
  },
  "faktor_terpengaruh": [
    {
      "indikator": "tpt",
      "label": "Tingkat Pengangguran Terbuka (TPT)",
      "korelasi": -0.0923,
      "p_value": 0.094,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Negatif"
    },
    {
      "indikator": "ipm_lf",
      "label": "Indeks Pembangunan Manusia (IPM)",
      "korelasi": -0.0827,
      "p_value": 0.1339,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Negatif"
    },
    {
      "indikator": "kemiskinan",
      "label": "Persentase Kemiskinan",
      "korelasi": -0.0551,
      "p_value": 0.3187,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Negatif"
    },
    {
      "indikator": "tpak",
      "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
      "korelasi": 0.053,
      "p_value": 0.3373,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Positif"
    },
    {
      "indikator": "pdrb_adhk",
      "label": "PDRB ADHK",
      "korelasi": 0.0481,
      "p_value": 0.3833,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Positif"
    },
    {
      "indikator": "pdrb_perkapita_adhk",
      "label": "PDRB per Kapita ADHK",
      "korelasi": 0.0385,
      "p_value": 0.4856,
      "signifikan": false,
      "kekuatan": "Lemah",
      "arah": "Positif"
    }
  ],
  "matrix": {
    "pertumbuhan": {
      "label": "Pertumbuhan Ekonomi",
      "values": {
        "pertumbuhan": 1.0,
        "pdrb_adhk": 0.0481,
        "pdrb_perkapita_adhk": 0.0385,
        "ipm_lf": -0.0827,
        "kemiskinan": -0.0551,
        "tpt": -0.0923,
        "tpak": 0.053
      }
    },
    "pdrb_adhk": {
      "label": "PDRB ADHK",
      "values": {
        "pertumbuhan": 0.0481,
        "pdrb_adhk": 1.0,
        "pdrb_perkapita_adhk": 0.6232,
        "ipm_lf": 0.4314,
        "kemiskinan": -0.2924,
        "tpt": 0.4183,
        "tpak": -0.3445
      }
    },
    "pdrb_perkapita_adhk": {
      "label": "PDRB per Kapita ADHK",
      "values": {
        "pertumbuhan": 0.0385,
        "pdrb_adhk": 0.6232,
        "pdrb_perkapita_adhk": 1.0,
        "ipm_lf": 0.5131,
        "kemiskinan": -0.3968,
        "tpt": 0.4405,
        "tpak": -0.4721
      }
    },
    "ipm_lf": {
      "label": "Indeks Pembangunan Manusia (IPM)",
      "values": {
        "pertumbuhan": -0.0827,
        "pdrb_adhk": 0.4314,
        "pdrb_perkapita_adhk": 0.5131,
        "ipm_lf": 1.0,
        "kemiskinan": -0.748,
        "tpt": 0.4262,
        "tpak": -0.2739
      }
    },
    "kemiskinan": {
      "label": "Persentase Kemiskinan",
      "values": {
        "pertumbuhan": -0.0551,
        "pdrb_adhk": -0.2924,
        "pdrb_perkapita_adhk": -0.3968,
        "ipm_lf": -0.748,
        "kemiskinan": 1.0,
        "tpt": -0.2775,
        "tpak": 0.1792
      }
    },
    "tpt": {
      "label": "Tingkat Pengangguran Terbuka (TPT)",
      "values": {
        "pertumbuhan": -0.0923,
        "pdrb_adhk": 0.4183,
        "pdrb_perkapita_adhk": 0.4405,
        "ipm_lf": 0.4262,
        "kemiskinan": -0.2775,
        "tpt": 1.0,
        "tpak": -0.7355
      }
    },
    "tpak": {
      "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
      "values": {
        "pertumbuhan": 0.053,
        "pdrb_adhk": -0.3445,
        "pdrb_perkapita_adhk": -0.4721,
        "ipm_lf": -0.2739,
        "kemiskinan": 0.1792,
        "tpt": -0.7355,
        "tpak": 1.0
      }
    }
  }
};

export const DEFAULT_PRIORITAS_DATA = {
  "tahun": 2025,
  "benchmark": "Rata-rata Provinsi Sumatera Utara",
  "benchmarks_detail": {
    "pertumbuhan": {
      "label": "Pertumbuhan Ekonomi",
      "nilai": 4.53,
      "satuan": "%"
    },
    "pdrb_adhk": {
      "label": "PDRB ADHK",
      "nilai": 661204.18,
      "satuan": "Miliar Rp"
    },
    "pdrb_perkapita_adhk": {
      "label": "PDRB per Kapita ADHK",
      "nilai": 41428.0,
      "satuan": "Ribu Rp"
    },
    "ipm_lf": {
      "label": "Indeks Pembangunan Manusia (IPM)",
      "nilai": 76.47,
      "satuan": "Indeks"
    },
    "kemiskinan": {
      "label": "Persentase Kemiskinan",
      "nilai": 7.36,
      "satuan": "%"
    },
    "tpt": {
      "label": "Tingkat Pengangguran Terbuka (TPT)",
      "nilai": 5.32,
      "satuan": "%"
    },
    "tpak": {
      "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
      "nilai": 72.29,
      "satuan": "%"
    }
  },
  "cluster_summary": [
    {
      "cluster_id": 2,
      "kategori": "Tinggi",
      "jumlah_wilayah": 2,
      "rata_rata": {
        "pertumbuhan": 4.82,
        "pdrb_adhk": 139611.92,
        "ipm_lf": 81.02,
        "kemiskinan": 5.18,
        "tpt": 7.84
      }
    },
    {
      "cluster_id": 0,
      "kategori": "Menengah",
      "jumlah_wilayah": 26,
      "rata_rata": {
        "pertumbuhan": 4.25,
        "pdrb_adhk": 14385.46,
        "ipm_lf": 76.37,
        "kemiskinan": 7.75,
        "tpt": 4.19
      }
    },
    {
      "cluster_id": 1,
      "kategori": "Rendah / Berisiko",
      "jumlah_wilayah": 5,
      "rata_rata": {
        "pertumbuhan": 3.15,
        "pdrb_adhk": 3258.8,
        "ipm_lf": 68.17,
        "kemiskinan": 17.56,
        "tpt": 2.34
      }
    }
  ],
  "data": [
    {
      "kode_wilayah": 1202,
      "nama_wilayah": "Mandailing Natal",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 7,
      "jumlah_kritis": 3,
      "jumlah_sudah_baik": 0,
      "skor_urgensi_wilayah": 23,
      "sektor_prioritas": [
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 7.18,
          "benchmark_provinsi": 5.32,
          "gap": 1.86,
          "persen_gap": 34.96,
          "satuan": "%",
          "status_tren_ml": "Berisiko Memburuk",
          "laju_tahunan_slope": 0.2391,
          "r2_fit": 0.5619,
          "perubahan_terakhir": -0.04,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Intervensi darurat: tingkat Tingkat Pengangguran Terbuka (TPT) lebih tinggi 1.86 % dari provinsi dan tren memburuk. Perlu penanganan segera."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 71.49,
          "benchmark_provinsi": 72.29,
          "gap": -0.8,
          "persen_gap": -1.11,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.9055,
          "r2_fit": 0.407,
          "perubahan_terakhir": 7.07,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.8 % dengan tren melambat (slope: -0.9055). Perlu akselerasi program."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.38,
          "benchmark_provinsi": 4.53,
          "gap": -0.15,
          "persen_gap": -3.31,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1701,
          "r2_fit": 0.0609,
          "perubahan_terakhir": -0.45,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.15 % dengan tren melambat (slope: -0.1701). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 11483.69,
          "benchmark_provinsi": 661204.18,
          "gap": -649720.49,
          "persen_gap": -98.26,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 364.716,
          "r2_fit": 0.9744,
          "perubahan_terakhir": 482.08,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 22362.0,
          "benchmark_provinsi": 41428.0,
          "gap": -19066.0,
          "persen_gap": -46.02,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 362.6284,
          "r2_fit": 0.8023,
          "perubahan_terakhir": 592.15,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 74.26,
          "benchmark_provinsi": 76.47,
          "gap": -2.21,
          "persen_gap": -2.89,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1.1941,
          "r2_fit": 0.933,
          "perubahan_terakhir": 0.82,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 7.91,
          "benchmark_provinsi": 7.36,
          "gap": 0.55,
          "persen_gap": 7.47,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.2897,
          "r2_fit": 0.8114,
          "perubahan_terakhir": -0.78,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        }
      ],
      "sektor_baik": [],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 49.7,
      "share_primer_persen": 50.47,
      "pertumbuhan_primer": 4.48,
      "share_sekunder_persen": 21.18,
      "pertumbuhan_sekunder": 2.56,
      "share_tersier_persen": 28.35,
      "pertumbuhan_tersier": 5.61
    },
    {
      "kode_wilayah": 1213,
      "nama_wilayah": "Langkat",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 7,
      "jumlah_kritis": 3,
      "jumlah_sudah_baik": 0,
      "skor_urgensi_wilayah": 23,
      "sektor_prioritas": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 70.81,
          "benchmark_provinsi": 72.29,
          "gap": -1.48,
          "persen_gap": -2.05,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": 0.8679,
          "r2_fit": 0.5755,
          "perubahan_terakhir": -5.49,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 1.48 % dengan tren melambat (slope: 0.8679). Perlu akselerasi program."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 5.85,
          "benchmark_provinsi": 5.32,
          "gap": 0.53,
          "persen_gap": 9.96,
          "satuan": "%",
          "status_tren_ml": "Berisiko Memburuk",
          "laju_tahunan_slope": 0.2908,
          "r2_fit": 0.5315,
          "perubahan_terakhir": -0.23,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Intervensi darurat: tingkat Tingkat Pengangguran Terbuka (TPT) lebih tinggi 0.53 % dari provinsi dan tren memburuk. Perlu penanganan segera."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.1,
          "benchmark_provinsi": 4.53,
          "gap": -0.43,
          "persen_gap": -9.49,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0367,
          "r2_fit": 0.0036,
          "perubahan_terakhir": -0.88,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.43 % dengan tren melambat (slope: -0.0367). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 36311.27,
          "benchmark_provinsi": 661204.18,
          "gap": -624892.91,
          "persen_gap": -94.51,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1125.9684,
          "r2_fit": 0.9729,
          "perubahan_terakhir": 1430.78,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 33314.0,
          "benchmark_provinsi": 41428.0,
          "gap": -8114.0,
          "persen_gap": -19.59,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 871.346,
          "r2_fit": 0.9846,
          "perubahan_terakhir": 977.61,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 8.42,
          "benchmark_provinsi": 7.36,
          "gap": 1.06,
          "persen_gap": 14.4,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.2845,
          "r2_fit": 0.9031,
          "perubahan_terakhir": -0.62,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 75.58,
          "benchmark_provinsi": 76.47,
          "gap": -0.89,
          "persen_gap": -1.16,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.7499,
          "r2_fit": 0.9539,
          "perubahan_terakhir": 0.73,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.9,
      "share_primer_persen": 54.44,
      "pertumbuhan_primer": 4.22,
      "share_sekunder_persen": 20.39,
      "pertumbuhan_sekunder": 3.04,
      "share_tersier_persen": 25.17,
      "pertumbuhan_tersier": 4.73
    },
    {
      "kode_wilayah": 1219,
      "nama_wilayah": "Batu Bara",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 6,
      "jumlah_kritis": 2,
      "jumlah_sudah_baik": 1,
      "skor_urgensi_wilayah": 18,
      "sektor_prioritas": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 70.31,
          "benchmark_provinsi": 72.29,
          "gap": -1.98,
          "persen_gap": -2.74,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": 0.8956,
          "r2_fit": 0.6339,
          "perubahan_terakhir": -1.7,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 1.98 % dengan tren melambat (slope: 0.8956). Perlu akselerasi program."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 3.39,
          "benchmark_provinsi": 4.53,
          "gap": -1.14,
          "persen_gap": -25.17,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0549,
          "r2_fit": 0.0127,
          "perubahan_terakhir": -0.73,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 1.14 % dengan tren melambat (slope: -0.0549). Perlu akselerasi program."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 10.1,
          "benchmark_provinsi": 7.36,
          "gap": 2.74,
          "persen_gap": 37.23,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.2262,
          "r2_fit": 0.7573,
          "perubahan_terakhir": -0.84,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Persentase Kemiskinan belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 5.44,
          "benchmark_provinsi": 5.32,
          "gap": 0.12,
          "persen_gap": 2.26,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": 0.0502,
          "r2_fit": 0.0625,
          "perubahan_terakhir": -0.31,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 28549.99,
          "benchmark_provinsi": 661204.18,
          "gap": -632654.19,
          "persen_gap": -95.68,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 776.7127,
          "r2_fit": 0.9782,
          "perubahan_terakhir": 935.82,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 73.92,
          "benchmark_provinsi": 76.47,
          "gap": -2.55,
          "persen_gap": -3.33,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.8578,
          "r2_fit": 0.9782,
          "perubahan_terakhir": 0.78,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 64302.0,
          "benchmark_provinsi": 41428.0,
          "gap": 22874.0,
          "persen_gap": 55.21,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1283.0913,
          "r2_fit": 0.9893,
          "perubahan_terakhir": 1163.69,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+22874.0 Ribu Rp di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        }
      ],
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 44.7,
      "share_primer_persen": 22.71,
      "pertumbuhan_primer": 2.2,
      "share_sekunder_persen": 50.16,
      "pertumbuhan_sekunder": 2.18,
      "share_tersier_persen": 27.13,
      "pertumbuhan_tersier": 6.76
    },
    {
      "kode_wilayah": 1271,
      "nama_wilayah": "Sibolga",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 5,
      "jumlah_kritis": 2,
      "jumlah_sudah_baik": 2,
      "skor_urgensi_wilayah": 16,
      "sektor_prioritas": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 69.1,
          "benchmark_provinsi": 72.29,
          "gap": -3.19,
          "persen_gap": -4.41,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.187,
          "r2_fit": 0.0615,
          "perubahan_terakhir": -1.73,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 3.19 % dengan tren melambat (slope: -0.187). Perlu akselerasi program."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 3.03,
          "benchmark_provinsi": 4.53,
          "gap": -1.5,
          "persen_gap": -33.11,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.2028,
          "r2_fit": 0.0886,
          "perubahan_terakhir": -0.89,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 1.5 % dengan tren melambat (slope: -0.2028). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 4178.0,
          "benchmark_provinsi": 661204.18,
          "gap": -657026.18,
          "persen_gap": -99.37,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 115.0919,
          "r2_fit": 0.9702,
          "perubahan_terakhir": 122.7,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 10.28,
          "benchmark_provinsi": 7.36,
          "gap": 2.92,
          "persen_gap": 39.67,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3053,
          "r2_fit": 0.869,
          "perubahan_terakhir": -1.11,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 6.44,
          "benchmark_provinsi": 5.32,
          "gap": 1.12,
          "persen_gap": 21.05,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3561,
          "r2_fit": 0.827,
          "perubahan_terakhir": -0.08,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 45293.0,
          "benchmark_provinsi": 41428.0,
          "gap": 3865.0,
          "persen_gap": 9.33,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 978.1809,
          "r2_fit": 0.9175,
          "perubahan_terakhir": 1092.06,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+3865.0 Ribu Rp di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 78.11,
          "benchmark_provinsi": 76.47,
          "gap": 1.64,
          "persen_gap": 2.14,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.751,
          "r2_fit": 0.9585,
          "perubahan_terakhir": 0.59,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+1.64 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        }
      ],
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 28.8,
      "share_primer_persen": 17.48,
      "pertumbuhan_primer": 0.68,
      "share_sekunder_persen": 15.66,
      "pertumbuhan_sekunder": 0.75,
      "share_tersier_persen": 66.86,
      "pertumbuhan_tersier": 4.21
    },
    {
      "kode_wilayah": 1204,
      "nama_wilayah": "Tapanuli Tengah",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 6,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 1,
      "skor_urgensi_wilayah": 15,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 3.25,
          "benchmark_provinsi": 4.53,
          "gap": -1.28,
          "persen_gap": -28.26,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1757,
          "r2_fit": 0.0828,
          "perubahan_terakhir": -0.9,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 1.28 % dengan tren melambat (slope: -0.1757). Perlu akselerasi program."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 7.21,
          "benchmark_provinsi": 5.32,
          "gap": 1.89,
          "persen_gap": 35.53,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": 0.0279,
          "r2_fit": 0.0391,
          "perubahan_terakhir": -0.24,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 8347.56,
          "benchmark_provinsi": 661204.18,
          "gap": -652856.62,
          "persen_gap": -98.74,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 241.5842,
          "r2_fit": 0.9783,
          "perubahan_terakhir": 263.14,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 20718.0,
          "benchmark_provinsi": 41428.0,
          "gap": -20710.0,
          "persen_gap": -49.99,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 420.6222,
          "r2_fit": 0.9845,
          "perubahan_terakhir": 246.46,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 11.03,
          "benchmark_provinsi": 7.36,
          "gap": 3.67,
          "persen_gap": 49.86,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3787,
          "r2_fit": 0.8667,
          "perubahan_terakhir": -0.77,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 73.97,
          "benchmark_provinsi": 76.47,
          "gap": -2.5,
          "persen_gap": -3.27,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.7927,
          "r2_fit": 0.9697,
          "perubahan_terakhir": 0.63,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 77.51,
          "benchmark_provinsi": 72.29,
          "gap": 5.22,
          "persen_gap": 7.22,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1.0514,
          "r2_fit": 0.6632,
          "perubahan_terakhir": 1.79,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+5.22 % di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 48.7,
      "share_primer_persen": 48.98,
      "pertumbuhan_primer": 4.61,
      "share_sekunder_persen": 21.14,
      "pertumbuhan_sekunder": 0.92,
      "share_tersier_persen": 29.88,
      "pertumbuhan_tersier": 2.76
    },
    {
      "kode_wilayah": 1207,
      "nama_wilayah": "Labuhan Batu",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 6,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 1,
      "skor_urgensi_wilayah": 15,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.18,
          "benchmark_provinsi": 4.53,
          "gap": -0.35,
          "persen_gap": -7.73,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0285,
          "r2_fit": 0.0031,
          "perubahan_terakhir": -0.88,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.35 % dengan tren melambat (slope: -0.0285). Perlu akselerasi program."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 5.53,
          "benchmark_provinsi": 5.32,
          "gap": 0.21,
          "persen_gap": 3.95,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.1633,
          "r2_fit": 0.5083,
          "perubahan_terakhir": -0.37,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 7.37,
          "benchmark_provinsi": 7.36,
          "gap": 0.01,
          "persen_gap": 0.14,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.151,
          "r2_fit": 0.8373,
          "perubahan_terakhir": -0.47,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Persentase Kemiskinan belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 29092.77,
          "benchmark_provinsi": 661204.18,
          "gap": -632111.41,
          "persen_gap": -95.6,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 963.6784,
          "r2_fit": 0.9819,
          "perubahan_terakhir": 1167.91,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 66.21,
          "benchmark_provinsi": 72.29,
          "gap": -6.08,
          "persen_gap": -8.41,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.9696,
          "r2_fit": 0.4254,
          "perubahan_terakhir": 0.75,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 75.79,
          "benchmark_provinsi": 76.47,
          "gap": -0.68,
          "persen_gap": -0.89,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.6042,
          "r2_fit": 0.9914,
          "perubahan_terakhir": 0.59,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 55200.0,
          "benchmark_provinsi": 41428.0,
          "gap": 13772.0,
          "persen_gap": 33.24,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1355.4713,
          "r2_fit": 0.9859,
          "perubahan_terakhir": 1554.57,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+13772.0 Ribu Rp di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        }
      ],
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 30.8,
      "share_primer_persen": 31.41,
      "pertumbuhan_primer": 2.44,
      "share_sekunder_persen": 38.09,
      "pertumbuhan_sekunder": 4.0,
      "share_tersier_persen": 30.5,
      "pertumbuhan_tersier": 6.29
    },
    {
      "kode_wilayah": 1274,
      "nama_wilayah": "Tebing Tinggi",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 6,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 1,
      "skor_urgensi_wilayah": 15,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 3.07,
          "benchmark_provinsi": 4.53,
          "gap": -1.46,
          "persen_gap": -32.23,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.2237,
          "r2_fit": 0.1386,
          "perubahan_terakhir": -0.3,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 1.46 % dengan tren melambat (slope: -0.2237). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 4637.74,
          "benchmark_provinsi": 661204.18,
          "gap": -656566.44,
          "persen_gap": -99.3,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 129.4404,
          "r2_fit": 0.9803,
          "perubahan_terakhir": 138.19,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 25347.0,
          "benchmark_provinsi": 41428.0,
          "gap": -16081.0,
          "persen_gap": -38.82,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 359.3182,
          "r2_fit": 0.8235,
          "perubahan_terakhir": 484.44,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 8.74,
          "benchmark_provinsi": 7.36,
          "gap": 1.38,
          "persen_gap": 18.75,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3207,
          "r2_fit": 0.8369,
          "perubahan_terakhir": -0.05,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 5.99,
          "benchmark_provinsi": 5.32,
          "gap": 0.67,
          "persen_gap": 12.59,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.4593,
          "r2_fit": 0.6834,
          "perubahan_terakhir": -0.19,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 71.77,
          "benchmark_provinsi": 72.29,
          "gap": -0.52,
          "persen_gap": -0.72,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.8244,
          "r2_fit": 0.3015,
          "perubahan_terakhir": 5.29,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 79.26,
          "benchmark_provinsi": 76.47,
          "gap": 2.79,
          "persen_gap": 3.65,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.6673,
          "r2_fit": 0.9905,
          "perubahan_terakhir": 0.58,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+2.79 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        }
      ],
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 25.7,
      "share_primer_persen": 1.53,
      "pertumbuhan_primer": 2.65,
      "share_sekunder_persen": 24.98,
      "pertumbuhan_sekunder": 1.91,
      "share_tersier_persen": 73.49,
      "pertumbuhan_tersier": 3.48
    },
    {
      "kode_wilayah": 1278,
      "nama_wilayah": "Gunungsitoli",
      "cluster_id": 1,
      "kategori_cluster": "Rendah / Berisiko",
      "jumlah_perlu_perbaikan": 6,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 1,
      "skor_urgensi_wilayah": 15,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 3.43,
          "benchmark_provinsi": 4.53,
          "gap": -1.1,
          "persen_gap": -24.28,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.3469,
          "r2_fit": 0.2935,
          "perubahan_terakhir": -0.41,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 1.1 % dengan tren melambat (slope: -0.3469). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 4040.87,
          "benchmark_provinsi": 661204.18,
          "gap": -657163.31,
          "persen_gap": -99.39,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 120.0665,
          "r2_fit": 0.9791,
          "perubahan_terakhir": 133.98,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 27393.0,
          "benchmark_provinsi": 41428.0,
          "gap": -14035.0,
          "persen_gap": -33.88,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 705.1849,
          "r2_fit": 0.9507,
          "perubahan_terakhir": 492.13,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 13.85,
          "benchmark_provinsi": 7.36,
          "gap": 6.49,
          "persen_gap": 88.18,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.9535,
          "r2_fit": 0.8227,
          "perubahan_terakhir": -0.87,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 73.29,
          "benchmark_provinsi": 76.47,
          "gap": -3.18,
          "persen_gap": -4.16,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.6795,
          "r2_fit": 0.9892,
          "perubahan_terakhir": 0.99,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 71.14,
          "benchmark_provinsi": 72.29,
          "gap": -1.15,
          "persen_gap": -1.59,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.0979,
          "r2_fit": 0.0082,
          "perubahan_terakhir": 0.02,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 3.29,
          "benchmark_provinsi": 5.32,
          "gap": -2.03,
          "persen_gap": -38.16,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3888,
          "r2_fit": 0.8909,
          "perubahan_terakhir": -0.01,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Tingkat Pengangguran Terbuka (TPT) berhasil ditekan (-2.03 %) dan tren perbaikan terus berlanjut."
        }
      ],
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 30.5,
      "share_primer_persen": 16.11,
      "pertumbuhan_primer": 1.83,
      "share_sekunder_persen": 18.68,
      "pertumbuhan_sekunder": -0.09,
      "share_tersier_persen": 65.21,
      "pertumbuhan_tersier": 4.9
    },
    {
      "kode_wilayah": 1201,
      "nama_wilayah": "Nias",
      "cluster_id": 1,
      "kategori_cluster": "Rendah / Berisiko",
      "jumlah_perlu_perbaikan": 5,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 2,
      "skor_urgensi_wilayah": 13,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 3.63,
          "benchmark_provinsi": 4.53,
          "gap": -0.9,
          "persen_gap": -19.87,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1916,
          "r2_fit": 0.2343,
          "perubahan_terakhir": -0.26,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.9 % dengan tren melambat (slope: -0.1916). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 3072.05,
          "benchmark_provinsi": 661204.18,
          "gap": -658132.13,
          "persen_gap": -99.54,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 90.155,
          "r2_fit": 0.9907,
          "perubahan_terakhir": 107.71,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 19503.0,
          "benchmark_provinsi": 41428.0,
          "gap": -21925.0,
          "persen_gap": -52.92,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 306.2422,
          "r2_fit": 0.9183,
          "perubahan_terakhir": 455.52,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 66.79,
          "benchmark_provinsi": 76.47,
          "gap": -9.68,
          "persen_gap": -12.66,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.8195,
          "r2_fit": 0.9951,
          "perubahan_terakhir": 0.66,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 14.51,
          "benchmark_provinsi": 7.36,
          "gap": 7.15,
          "persen_gap": 97.15,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3434,
          "r2_fit": 0.7984,
          "perubahan_terakhir": -0.38,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 77.37,
          "benchmark_provinsi": 72.29,
          "gap": 5.08,
          "persen_gap": 7.03,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": 0.0075,
          "r2_fit": 0.0001,
          "perubahan_terakhir": -5.08,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Perlambatan",
          "rekomendasi": "Saat ini melampaui provinsi namun momentum tren melemah (slope: 0.0075). Antisipasi risiko penurunan."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 2.08,
          "benchmark_provinsi": 5.32,
          "gap": -3.24,
          "persen_gap": -60.9,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": 0.1347,
          "r2_fit": 0.2357,
          "perubahan_terakhir": -0.02,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 50.6,
      "share_primer_persen": 60.08,
      "pertumbuhan_primer": 3.87,
      "share_sekunder_persen": 9.96,
      "pertumbuhan_sekunder": -1.89,
      "share_tersier_persen": 29.96,
      "pertumbuhan_tersier": 5.13
    },
    {
      "kode_wilayah": 1214,
      "nama_wilayah": "Nias Selatan",
      "cluster_id": 1,
      "kategori_cluster": "Rendah / Berisiko",
      "jumlah_perlu_perbaikan": 5,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 2,
      "skor_urgensi_wilayah": 13,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 3.04,
          "benchmark_provinsi": 4.53,
          "gap": -1.49,
          "persen_gap": -32.89,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1745,
          "r2_fit": 0.1424,
          "perubahan_terakhir": -0.78,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 1.49 % dengan tren melambat (slope: -0.1745). Perlu akselerasi program."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 16.16,
          "benchmark_provinsi": 7.36,
          "gap": 8.8,
          "persen_gap": 119.57,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.231,
          "r2_fit": 0.6292,
          "perubahan_terakhir": -0.16,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Persentase Kemiskinan belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 4952.27,
          "benchmark_provinsi": 661204.18,
          "gap": -656251.91,
          "persen_gap": -99.25,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 135.5407,
          "r2_fit": 0.9851,
          "perubahan_terakhir": 145.94,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 12467.0,
          "benchmark_provinsi": 41428.0,
          "gap": -28961.0,
          "persen_gap": -69.91,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 5.449,
          "r2_fit": 0.0014,
          "perubahan_terakhir": 141.72,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 66.74,
          "benchmark_provinsi": 76.47,
          "gap": -9.73,
          "persen_gap": -12.72,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.8456,
          "r2_fit": 0.9978,
          "perubahan_terakhir": 0.87,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 78.78,
          "benchmark_provinsi": 72.29,
          "gap": 6.49,
          "persen_gap": 8.98,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": 0.1661,
          "r2_fit": 0.0331,
          "perubahan_terakhir": -0.05,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Kinerja di atas rata-rata provinsi dengan tren stabil. Jaga kontinuitas program pendukung."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 2.98,
          "benchmark_provinsi": 5.32,
          "gap": -2.34,
          "persen_gap": -43.98,
          "satuan": "%",
          "status_tren_ml": "Berisiko Memburuk",
          "laju_tahunan_slope": 0.1798,
          "r2_fit": 0.2719,
          "perubahan_terakhir": -0.05,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Kenaikan",
          "rekomendasi": "Saat ini masih di bawah benchmark provinsi, namun terdapat sinyal kenaikan tren. Perlu langkah preventif."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 46.5,
      "share_primer_persen": 52.76,
      "pertumbuhan_primer": 3.3,
      "share_sekunder_persen": 12.66,
      "pertumbuhan_sekunder": -0.14,
      "share_tersier_persen": 34.58,
      "pertumbuhan_tersier": 3.85
    },
    {
      "kode_wilayah": 1215,
      "nama_wilayah": "Humbang Hasundutan",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 5,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 2,
      "skor_urgensi_wilayah": 13,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 3.8,
          "benchmark_provinsi": 4.53,
          "gap": -0.73,
          "persen_gap": -16.11,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0955,
          "r2_fit": 0.0292,
          "perubahan_terakhir": -0.99,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.73 % dengan tren melambat (slope: -0.0955). Perlu akselerasi program."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 7.8,
          "benchmark_provinsi": 7.36,
          "gap": 0.44,
          "persen_gap": 5.98,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.1735,
          "r2_fit": 0.6512,
          "perubahan_terakhir": -0.64,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Persentase Kemiskinan belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 4991.83,
          "benchmark_provinsi": 661204.18,
          "gap": -656212.35,
          "persen_gap": -99.25,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 146.4448,
          "r2_fit": 0.9758,
          "perubahan_terakhir": 182.97,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 23832.0,
          "benchmark_provinsi": 41428.0,
          "gap": -17596.0,
          "persen_gap": -42.47,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 422.6978,
          "r2_fit": 0.887,
          "perubahan_terakhir": 609.31,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 73.93,
          "benchmark_provinsi": 76.47,
          "gap": -2.54,
          "persen_gap": -3.32,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.8572,
          "r2_fit": 0.9815,
          "perubahan_terakhir": 0.6,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 87.0,
          "benchmark_provinsi": 72.29,
          "gap": 14.71,
          "persen_gap": 20.35,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": -0.0875,
          "r2_fit": 0.0172,
          "perubahan_terakhir": 0.48,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+14.71 % di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 0.72,
          "benchmark_provinsi": 5.32,
          "gap": -4.6,
          "persen_gap": -86.47,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": 0.0708,
          "r2_fit": 0.1832,
          "perubahan_terakhir": -0.2,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 43.3,
      "share_primer_persen": 43.95,
      "pertumbuhan_primer": 3.65,
      "share_sekunder_persen": 15.02,
      "pertumbuhan_sekunder": 0.68,
      "share_tersier_persen": 41.02,
      "pertumbuhan_tersier": 5.16
    },
    {
      "kode_wilayah": 1217,
      "nama_wilayah": "Samosir",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 5,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 2,
      "skor_urgensi_wilayah": 13,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.14,
          "benchmark_provinsi": 4.53,
          "gap": -0.39,
          "persen_gap": -8.61,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0948,
          "r2_fit": 0.0222,
          "perubahan_terakhir": -0.88,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.39 % dengan tren melambat (slope: -0.0948). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 3794.86,
          "benchmark_provinsi": 661204.18,
          "gap": -657409.32,
          "persen_gap": -99.43,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 120.5557,
          "r2_fit": 0.9755,
          "perubahan_terakhir": 150.71,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 26205.0,
          "benchmark_provinsi": 41428.0,
          "gap": -15223.0,
          "persen_gap": -36.75,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 436.9849,
          "r2_fit": 0.7374,
          "perubahan_terakhir": 734.09,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 10.79,
          "benchmark_provinsi": 7.36,
          "gap": 3.43,
          "persen_gap": 46.6,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3925,
          "r2_fit": 0.8978,
          "perubahan_terakhir": -0.84,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 74.63,
          "benchmark_provinsi": 76.47,
          "gap": -1.84,
          "persen_gap": -2.41,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.628,
          "r2_fit": 0.9933,
          "perubahan_terakhir": 0.86,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 84.8,
          "benchmark_provinsi": 72.29,
          "gap": 12.51,
          "persen_gap": 17.31,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": 0.1937,
          "r2_fit": 0.0031,
          "perubahan_terakhir": -0.79,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Perlambatan",
          "rekomendasi": "Saat ini melampaui provinsi namun momentum tren melemah (slope: 0.1937). Antisipasi risiko penurunan."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 0.87,
          "benchmark_provinsi": 5.32,
          "gap": -4.45,
          "persen_gap": -83.65,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.0569,
          "r2_fit": 0.5797,
          "perubahan_terakhir": -0.02,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 49.4,
      "share_primer_persen": 50.02,
      "pertumbuhan_primer": 2.19,
      "share_sekunder_persen": 11.48,
      "pertumbuhan_sekunder": 0.07,
      "share_tersier_persen": 38.49,
      "pertumbuhan_tersier": 8.13
    },
    {
      "kode_wilayah": 1220,
      "nama_wilayah": "Padang Lawas Utara",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 5,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 2,
      "skor_urgensi_wilayah": 13,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.27,
          "benchmark_provinsi": 4.53,
          "gap": -0.26,
          "persen_gap": -5.74,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1498,
          "r2_fit": 0.0972,
          "perubahan_terakhir": -0.72,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.26 % dengan tren melambat (slope: -0.1498). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 10276.52,
          "benchmark_provinsi": 661204.18,
          "gap": -650927.66,
          "persen_gap": -98.45,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 347.3527,
          "r2_fit": 0.9884,
          "perubahan_terakhir": 420.57,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 35975.0,
          "benchmark_provinsi": 41428.0,
          "gap": -5453.0,
          "persen_gap": -13.16,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 995.9004,
          "r2_fit": 0.9877,
          "perubahan_terakhir": 849.82,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 75.12,
          "benchmark_provinsi": 76.47,
          "gap": -1.35,
          "persen_gap": -1.77,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.8393,
          "r2_fit": 0.9706,
          "perubahan_terakhir": 0.96,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 8.04,
          "benchmark_provinsi": 7.36,
          "gap": 0.68,
          "persen_gap": 9.24,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.2769,
          "r2_fit": 0.897,
          "perubahan_terakhir": -0.93,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 76.19,
          "benchmark_provinsi": 72.29,
          "gap": 3.9,
          "persen_gap": 5.39,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.3989,
          "r2_fit": 0.0884,
          "perubahan_terakhir": 3.18,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Kinerja di atas rata-rata provinsi dengan tren stabil. Jaga kontinuitas program pendukung."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 3.73,
          "benchmark_provinsi": 5.32,
          "gap": -1.59,
          "persen_gap": -29.89,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": 0.1145,
          "r2_fit": 0.4576,
          "perubahan_terakhir": -0.26,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 46.4,
      "share_primer_persen": 46.66,
      "pertumbuhan_primer": 4.52,
      "share_sekunder_persen": 29.95,
      "pertumbuhan_sekunder": 2.48,
      "share_tersier_persen": 23.39,
      "pertumbuhan_tersier": 6.12
    },
    {
      "kode_wilayah": 1224,
      "nama_wilayah": "Nias Utara",
      "cluster_id": 1,
      "kategori_cluster": "Rendah / Berisiko",
      "jumlah_perlu_perbaikan": 5,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 2,
      "skor_urgensi_wilayah": 13,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 3.4,
          "benchmark_provinsi": 4.53,
          "gap": -1.13,
          "persen_gap": -24.94,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1443,
          "r2_fit": 0.1651,
          "perubahan_terakhir": -0.24,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 1.13 % dengan tren melambat (slope: -0.1443). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 2769.93,
          "benchmark_provinsi": 661204.18,
          "gap": -658434.25,
          "persen_gap": -99.58,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 76.6505,
          "r2_fit": 0.9909,
          "perubahan_terakhir": 91.01,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 17157.0,
          "benchmark_provinsi": 41428.0,
          "gap": -24271.0,
          "persen_gap": -58.59,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 159.1385,
          "r2_fit": 0.6354,
          "perubahan_terakhir": 274.07,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 20.79,
          "benchmark_provinsi": 7.36,
          "gap": 13.43,
          "persen_gap": 182.47,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -1.0432,
          "r2_fit": 0.9233,
          "perubahan_terakhir": -0.71,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 67.38,
          "benchmark_provinsi": 76.47,
          "gap": -9.09,
          "persen_gap": -11.89,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.8198,
          "r2_fit": 0.9904,
          "perubahan_terakhir": 0.96,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 78.91,
          "benchmark_provinsi": 72.29,
          "gap": 6.62,
          "persen_gap": 9.16,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": 0.7956,
          "r2_fit": 0.482,
          "perubahan_terakhir": -0.79,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Perlambatan",
          "rekomendasi": "Saat ini melampaui provinsi namun momentum tren melemah (slope: 0.7956). Antisipasi risiko penurunan."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 2.4,
          "benchmark_provinsi": 5.32,
          "gap": -2.92,
          "persen_gap": -54.89,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.0271,
          "r2_fit": 0.0173,
          "perubahan_terakhir": -0.42,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 54.7,
      "share_primer_persen": 60.77,
      "pertumbuhan_primer": 2.9,
      "share_sekunder_persen": 8.74,
      "pertumbuhan_sekunder": 1.68,
      "share_tersier_persen": 30.49,
      "pertumbuhan_tersier": 4.91
    },
    {
      "kode_wilayah": 1225,
      "nama_wilayah": "Nias Barat",
      "cluster_id": 1,
      "kategori_cluster": "Rendah / Berisiko",
      "jumlah_perlu_perbaikan": 5,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 2,
      "skor_urgensi_wilayah": 13,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 2.23,
          "benchmark_provinsi": 4.53,
          "gap": -2.3,
          "persen_gap": -50.77,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.2419,
          "r2_fit": 0.3521,
          "perubahan_terakhir": -1.66,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 2.3 % dengan tren melambat (slope: -0.2419). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 1458.9,
          "benchmark_provinsi": 661204.18,
          "gap": -659745.28,
          "persen_gap": -99.78,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 41.374,
          "r2_fit": 0.9916,
          "perubahan_terakhir": 31.79,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 14718.0,
          "benchmark_provinsi": 41428.0,
          "gap": -26710.0,
          "persen_gap": -64.47,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 186.8005,
          "r2_fit": 0.5553,
          "perubahan_terakhir": 43.48,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 22.47,
          "benchmark_provinsi": 7.36,
          "gap": 15.11,
          "persen_gap": 205.3,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.6422,
          "r2_fit": 0.8973,
          "perubahan_terakhir": -0.21,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 66.65,
          "benchmark_provinsi": 76.47,
          "gap": -9.82,
          "persen_gap": -12.84,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.8576,
          "r2_fit": 0.9954,
          "perubahan_terakhir": 0.99,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 82.6,
          "benchmark_provinsi": 72.29,
          "gap": 10.31,
          "persen_gap": 14.26,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.0625,
          "r2_fit": 0.0003,
          "perubahan_terakhir": 1.42,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Kinerja di atas rata-rata provinsi dengan tren stabil. Jaga kontinuitas program pendukung."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 0.97,
          "benchmark_provinsi": 5.32,
          "gap": -4.35,
          "persen_gap": -81.77,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.0678,
          "r2_fit": 0.2853,
          "perubahan_terakhir": -0.03,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 57.2,
      "share_primer_persen": 60.64,
      "pertumbuhan_primer": 2.73,
      "share_sekunder_persen": 9.0,
      "pertumbuhan_sekunder": 0.06,
      "share_tersier_persen": 30.36,
      "pertumbuhan_tersier": 1.89
    },
    {
      "kode_wilayah": 1276,
      "nama_wilayah": "Binjai",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 5,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 2,
      "skor_urgensi_wilayah": 13,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.5,
          "benchmark_provinsi": 4.53,
          "gap": -0.03,
          "persen_gap": -0.66,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1088,
          "r2_fit": 0.0207,
          "perubahan_terakhir": -0.16,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.03 % dengan tren melambat (slope: -0.1088). Perlu akselerasi program."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 5.37,
          "benchmark_provinsi": 5.32,
          "gap": 0.05,
          "persen_gap": 0.94,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.1065,
          "r2_fit": 0.0895,
          "perubahan_terakhir": -0.07,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 9741.6,
          "benchmark_provinsi": 661204.18,
          "gap": -651462.58,
          "persen_gap": -98.53,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 282.5649,
          "r2_fit": 0.9598,
          "perubahan_terakhir": 419.52,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 31330.0,
          "benchmark_provinsi": 41428.0,
          "gap": -10098.0,
          "persen_gap": -24.37,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 463.1078,
          "r2_fit": 0.7447,
          "perubahan_terakhir": 981.73,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 64.86,
          "benchmark_provinsi": 72.29,
          "gap": -7.43,
          "persen_gap": -10.28,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.0939,
          "r2_fit": 0.0099,
          "perubahan_terakhir": 0.64,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 79.2,
          "benchmark_provinsi": 76.47,
          "gap": 2.73,
          "persen_gap": 3.57,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.5661,
          "r2_fit": 0.9944,
          "perubahan_terakhir": 0.53,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+2.73 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 4.71,
          "benchmark_provinsi": 7.36,
          "gap": -2.65,
          "persen_gap": -36.01,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.2344,
          "r2_fit": 0.9021,
          "perubahan_terakhir": -0.04,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Persentase Kemiskinan terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 32.1,
      "share_primer_persen": 5.56,
      "pertumbuhan_primer": 2.86,
      "share_sekunder_persen": 20.76,
      "pertumbuhan_sekunder": 1.55,
      "share_tersier_persen": 73.68,
      "pertumbuhan_tersier": 5.49
    },
    {
      "kode_wilayah": 1203,
      "nama_wilayah": "Tapanuli Selatan",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 4,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 3,
      "skor_urgensi_wilayah": 11,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.39,
          "benchmark_provinsi": 4.53,
          "gap": -0.14,
          "persen_gap": -3.09,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.037,
          "r2_fit": 0.0054,
          "perubahan_terakhir": -0.73,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.14 % dengan tren melambat (slope: -0.037). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 12129.95,
          "benchmark_provinsi": 661204.18,
          "gap": -649074.23,
          "persen_gap": -98.17,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 403.1153,
          "r2_fit": 0.9817,
          "perubahan_terakhir": 509.62,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 37867.0,
          "benchmark_provinsi": 41428.0,
          "gap": -3561.0,
          "persen_gap": -8.6,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 728.8943,
          "r2_fit": 0.8526,
          "perubahan_terakhir": 1150.26,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 75.78,
          "benchmark_provinsi": 76.47,
          "gap": -0.69,
          "persen_gap": -0.9,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.9414,
          "r2_fit": 0.9377,
          "perubahan_terakhir": 0.6,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 6.16,
          "benchmark_provinsi": 7.36,
          "gap": -1.2,
          "persen_gap": -16.3,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.5011,
          "r2_fit": 0.927,
          "perubahan_terakhir": -0.76,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Persentase Kemiskinan berhasil ditekan (-1.2 %) dan tren perbaikan terus berlanjut."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 75.35,
          "benchmark_provinsi": 72.29,
          "gap": 3.06,
          "persen_gap": 4.23,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.2128,
          "r2_fit": 0.1784,
          "perubahan_terakhir": -0.33,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Perlambatan",
          "rekomendasi": "Saat ini melampaui provinsi namun momentum tren melemah (slope: -0.2128). Antisipasi risiko penurunan."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 3.35,
          "benchmark_provinsi": 5.32,
          "gap": -1.97,
          "persen_gap": -37.03,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.3146,
          "r2_fit": 0.8963,
          "perubahan_terakhir": -0.06,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 47.5,
      "share_primer_persen": 57.32,
      "pertumbuhan_primer": 4.65,
      "share_sekunder_persen": 16.52,
      "pertumbuhan_sekunder": 1.91,
      "share_tersier_persen": 26.16,
      "pertumbuhan_tersier": 5.42
    },
    {
      "kode_wilayah": 1221,
      "nama_wilayah": "Padang Lawas",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 4,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 3,
      "skor_urgensi_wilayah": 11,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.19,
          "benchmark_provinsi": 4.53,
          "gap": -0.34,
          "persen_gap": -7.51,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1588,
          "r2_fit": 0.1092,
          "perubahan_terakhir": -0.83,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.34 % dengan tren melambat (slope: -0.1588). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 10064.06,
          "benchmark_provinsi": 661204.18,
          "gap": -651140.12,
          "persen_gap": -98.48,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 356.8499,
          "r2_fit": 0.9902,
          "perubahan_terakhir": 404.34,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 35225.0,
          "benchmark_provinsi": 41428.0,
          "gap": -6203.0,
          "persen_gap": -14.97,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1138.6158,
          "r2_fit": 0.9784,
          "perubahan_terakhir": 819.89,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 73.9,
          "benchmark_provinsi": 76.47,
          "gap": -2.57,
          "persen_gap": -3.36,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.8848,
          "r2_fit": 0.9901,
          "perubahan_terakhir": 0.8,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 78.89,
          "benchmark_provinsi": 72.29,
          "gap": 6.6,
          "persen_gap": 9.13,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1.0981,
          "r2_fit": 0.7762,
          "perubahan_terakhir": 1.37,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+6.6 % di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 5.03,
          "benchmark_provinsi": 5.32,
          "gap": -0.29,
          "persen_gap": -5.45,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": 0.163,
          "r2_fit": 0.4613,
          "perubahan_terakhir": -0.44,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 7.32,
          "benchmark_provinsi": 7.36,
          "gap": -0.04,
          "persen_gap": -0.54,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.1449,
          "r2_fit": 0.7446,
          "perubahan_terakhir": -0.55,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Persentase Kemiskinan terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 54.3,
      "share_primer_persen": 54.85,
      "pertumbuhan_primer": 4.74,
      "share_sekunder_persen": 28.08,
      "pertumbuhan_sekunder": 2.39,
      "share_tersier_persen": 17.07,
      "pertumbuhan_tersier": 5.44
    },
    {
      "kode_wilayah": 1273,
      "nama_wilayah": "Pematang Siantar",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 4,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 3,
      "skor_urgensi_wilayah": 11,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.09,
          "benchmark_provinsi": 4.53,
          "gap": -0.44,
          "persen_gap": -9.71,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0566,
          "r2_fit": 0.0062,
          "perubahan_terakhir": -0.52,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.44 % dengan tren melambat (slope: -0.0566). Perlu akselerasi program."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 7.74,
          "benchmark_provinsi": 5.32,
          "gap": 2.42,
          "persen_gap": 45.49,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.2536,
          "r2_fit": 0.2425,
          "perubahan_terakhir": -0.26,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 11210.47,
          "benchmark_provinsi": 661204.18,
          "gap": -649993.71,
          "persen_gap": -98.3,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 279.7172,
          "r2_fit": 0.9437,
          "perubahan_terakhir": 440.5,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 40152.0,
          "benchmark_provinsi": 41428.0,
          "gap": -1276.0,
          "persen_gap": -3.08,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 546.6087,
          "r2_fit": 0.695,
          "perubahan_terakhir": 1278.81,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 81.71,
          "benchmark_provinsi": 76.47,
          "gap": 5.24,
          "persen_gap": 6.85,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.5178,
          "r2_fit": 0.9869,
          "perubahan_terakhir": 0.54,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+5.24 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 73.73,
          "benchmark_provinsi": 72.29,
          "gap": 1.44,
          "persen_gap": 1.99,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.7356,
          "r2_fit": 0.5046,
          "perubahan_terakhir": 1.91,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+1.44 % di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 6.24,
          "benchmark_provinsi": 7.36,
          "gap": -1.12,
          "persen_gap": -15.22,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3839,
          "r2_fit": 0.9239,
          "perubahan_terakhir": -0.96,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Persentase Kemiskinan berhasil ditekan (-1.12 %) dan tren perbaikan terus berlanjut."
        }
      ],
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 29.9,
      "share_primer_persen": 1.56,
      "pertumbuhan_primer": 3.75,
      "share_sekunder_persen": 26.81,
      "pertumbuhan_sekunder": 1.74,
      "share_tersier_persen": 71.63,
      "pertumbuhan_tersier": 5.01
    },
    {
      "kode_wilayah": 1277,
      "nama_wilayah": "Padangsidimpuan",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 4,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 3,
      "skor_urgensi_wilayah": 11,
      "sektor_prioritas": [
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 7.0,
          "benchmark_provinsi": 5.32,
          "gap": 1.68,
          "persen_gap": 31.58,
          "satuan": "%",
          "status_tren_ml": "Berisiko Memburuk",
          "laju_tahunan_slope": 0.4434,
          "r2_fit": 0.6809,
          "perubahan_terakhir": -0.17,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Intervensi darurat: tingkat Tingkat Pengangguran Terbuka (TPT) lebih tinggi 1.68 % dari provinsi dan tren memburuk. Perlu penanganan segera."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 69.78,
          "benchmark_provinsi": 72.29,
          "gap": -2.51,
          "persen_gap": -3.47,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.2994,
          "r2_fit": 0.1066,
          "perubahan_terakhir": 1.25,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Perlu stimulus tambahan untuk mendorong Tingkat Partisipasi Angkatan Kerja (TPAK) yang berada di bawah rata-rata provinsi dan mengalami stagnasi."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 5267.67,
          "benchmark_provinsi": 661204.18,
          "gap": -655936.51,
          "persen_gap": -99.2,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 168.3007,
          "r2_fit": 0.972,
          "perubahan_terakhir": 242.45,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 21603.0,
          "benchmark_provinsi": 41428.0,
          "gap": -19825.0,
          "persen_gap": -47.85,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 448.4892,
          "r2_fit": 0.9539,
          "perubahan_terakhir": 670.43,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 79.19,
          "benchmark_provinsi": 76.47,
          "gap": 2.72,
          "persen_gap": 3.56,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.6812,
          "r2_fit": 0.9648,
          "perubahan_terakhir": 0.58,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+2.72 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 5.61,
          "benchmark_provinsi": 7.36,
          "gap": -1.75,
          "persen_gap": -23.78,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.2649,
          "r2_fit": 0.8994,
          "perubahan_terakhir": -0.62,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Persentase Kemiskinan berhasil ditekan (-1.75 %) dan tren perbaikan terus berlanjut."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.82,
          "benchmark_provinsi": 4.53,
          "gap": 0.29,
          "persen_gap": 6.4,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.0421,
          "r2_fit": 0.0043,
          "perubahan_terakhir": -0.19,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Kinerja di atas rata-rata provinsi dengan tren stabil. Jaga kontinuitas program pendukung."
        }
      ],
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 24.1,
      "share_primer_persen": 11.44,
      "pertumbuhan_primer": 4.04,
      "share_sekunder_persen": 14.15,
      "pertumbuhan_sekunder": 0.66,
      "share_tersier_persen": 74.41,
      "pertumbuhan_tersier": 5.78
    },
    {
      "kode_wilayah": 1208,
      "nama_wilayah": "Asahan",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 5,
      "jumlah_kritis": 0,
      "jumlah_sudah_baik": 2,
      "skor_urgensi_wilayah": 10,
      "sektor_prioritas": [
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 5.46,
          "benchmark_provinsi": 5.32,
          "gap": 0.14,
          "persen_gap": 2.63,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.0284,
          "r2_fit": 0.0212,
          "perubahan_terakhir": -0.48,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 32783.93,
          "benchmark_provinsi": 661204.18,
          "gap": -628420.25,
          "persen_gap": -95.04,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1105.5864,
          "r2_fit": 0.9857,
          "perubahan_terakhir": 1442.63,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 39758.0,
          "benchmark_provinsi": 41428.0,
          "gap": -1670.0,
          "persen_gap": -4.03,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 806.9377,
          "r2_fit": 0.9024,
          "perubahan_terakhir": 1241.93,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 69.12,
          "benchmark_provinsi": 72.29,
          "gap": -3.17,
          "persen_gap": -4.39,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.6644,
          "r2_fit": 0.3661,
          "perubahan_terakhir": 1.48,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 75.13,
          "benchmark_provinsi": 76.47,
          "gap": -1.34,
          "persen_gap": -1.75,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.75,
          "r2_fit": 0.9591,
          "perubahan_terakhir": 0.96,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 7.18,
          "benchmark_provinsi": 7.36,
          "gap": -0.18,
          "persen_gap": -2.45,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.4847,
          "r2_fit": 0.9365,
          "perubahan_terakhir": -0.94,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Persentase Kemiskinan berhasil ditekan (-0.18 %) dan tren perbaikan terus berlanjut."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.6,
          "benchmark_provinsi": 4.53,
          "gap": 0.07,
          "persen_gap": 1.55,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1085,
          "r2_fit": 0.0405,
          "perubahan_terakhir": -0.08,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Perlambatan",
          "rekomendasi": "Saat ini melampaui provinsi namun momentum tren melemah (slope: -0.1085). Antisipasi risiko penurunan."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 45.1,
      "share_primer_persen": 45.33,
      "pertumbuhan_primer": 4.6,
      "share_sekunder_persen": 24.64,
      "pertumbuhan_sekunder": 3.13,
      "share_tersier_persen": 30.03,
      "pertumbuhan_tersier": 5.84
    },
    {
      "kode_wilayah": 1206,
      "nama_wilayah": "Toba",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 3,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 4,
      "skor_urgensi_wilayah": 9,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.1,
          "benchmark_provinsi": 4.53,
          "gap": -0.43,
          "persen_gap": -9.49,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0312,
          "r2_fit": 0.0033,
          "perubahan_terakhir": -0.74,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.43 % dengan tren melambat (slope: -0.0312). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 6743.59,
          "benchmark_provinsi": 661204.18,
          "gap": -654460.59,
          "persen_gap": -98.98,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 206.545,
          "r2_fit": 0.9764,
          "perubahan_terakhir": 265.46,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 30711.0,
          "benchmark_provinsi": 41428.0,
          "gap": -10717.0,
          "persen_gap": -25.87,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 306.5352,
          "r2_fit": 0.3905,
          "perubahan_terakhir": 819.31,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 79.17,
          "benchmark_provinsi": 76.47,
          "gap": 2.7,
          "persen_gap": 3.53,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.6484,
          "r2_fit": 0.9663,
          "perubahan_terakhir": 0.73,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+2.7 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 7.21,
          "benchmark_provinsi": 7.36,
          "gap": -0.15,
          "persen_gap": -2.04,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.2586,
          "r2_fit": 0.757,
          "perubahan_terakhir": -0.86,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Persentase Kemiskinan berhasil ditekan (-0.15 %) dan tren perbaikan terus berlanjut."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 78.31,
          "benchmark_provinsi": 72.29,
          "gap": 6.02,
          "persen_gap": 8.33,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": 0.1389,
          "r2_fit": 0.0607,
          "perubahan_terakhir": -4.26,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Perlambatan",
          "rekomendasi": "Saat ini melampaui provinsi namun momentum tren melemah (slope: 0.1389). Antisipasi risiko penurunan."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 1.0,
          "benchmark_provinsi": 5.32,
          "gap": -4.32,
          "persen_gap": -81.2,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.1487,
          "r2_fit": 0.5448,
          "perubahan_terakhir": -0.09,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 30.7,
      "share_primer_persen": 31.03,
      "pertumbuhan_primer": 4.41,
      "share_sekunder_persen": 24.29,
      "pertumbuhan_sekunder": -0.88,
      "share_tersier_persen": 44.68,
      "pertumbuhan_tersier": 6.79
    },
    {
      "kode_wilayah": 1210,
      "nama_wilayah": "Dairi",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 3,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 4,
      "skor_urgensi_wilayah": 9,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.52,
          "benchmark_provinsi": 4.53,
          "gap": -0.01,
          "persen_gap": -0.22,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0204,
          "r2_fit": 0.001,
          "perubahan_terakhir": -0.45,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.01 % dengan tren melambat (slope: -0.0204). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 7976.35,
          "benchmark_provinsi": 661204.18,
          "gap": -653227.83,
          "persen_gap": -98.79,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 232.9056,
          "r2_fit": 0.9618,
          "perubahan_terakhir": 345.04,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 23711.0,
          "benchmark_provinsi": 41428.0,
          "gap": -17717.0,
          "persen_gap": -42.77,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 250.7834,
          "r2_fit": 0.4868,
          "perubahan_terakhir": 626.82,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 76.68,
          "benchmark_provinsi": 76.47,
          "gap": 0.21,
          "persen_gap": 0.27,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.8092,
          "r2_fit": 0.9771,
          "perubahan_terakhir": 0.8,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+0.21 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 83.24,
          "benchmark_provinsi": 72.29,
          "gap": 10.95,
          "persen_gap": 15.15,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1677,
          "r2_fit": 0.01,
          "perubahan_terakhir": -0.56,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Perlambatan",
          "rekomendasi": "Saat ini melampaui provinsi namun momentum tren melemah (slope: -0.1677). Antisipasi risiko penurunan."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 1.21,
          "benchmark_provinsi": 5.32,
          "gap": -4.11,
          "persen_gap": -77.26,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.0418,
          "r2_fit": 0.2507,
          "perubahan_terakhir": -0.22,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 6.98,
          "benchmark_provinsi": 7.36,
          "gap": -0.38,
          "persen_gap": -5.16,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.197,
          "r2_fit": 0.8191,
          "perubahan_terakhir": -0.12,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Persentase Kemiskinan terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.5,
      "share_primer_persen": 44.57,
      "pertumbuhan_primer": 3.72,
      "share_sekunder_persen": 12.26,
      "pertumbuhan_sekunder": 0.15,
      "share_tersier_persen": 43.17,
      "pertumbuhan_tersier": 6.69
    },
    {
      "kode_wilayah": 1211,
      "nama_wilayah": "Karo",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 3,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 4,
      "skor_urgensi_wilayah": 9,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.23,
          "benchmark_provinsi": 4.53,
          "gap": -0.3,
          "persen_gap": -6.62,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0662,
          "r2_fit": 0.0118,
          "perubahan_terakhir": 0.01,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.3 % dengan tren melambat (slope: -0.0662). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 17345.36,
          "benchmark_provinsi": 661204.18,
          "gap": -643858.82,
          "persen_gap": -97.38,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 497.0832,
          "r2_fit": 0.9678,
          "perubahan_terakhir": 704.19,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 40147.0,
          "benchmark_provinsi": 41428.0,
          "gap": -1281.0,
          "persen_gap": -3.09,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 921.7681,
          "r2_fit": 0.9909,
          "perubahan_terakhir": 1126.37,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 86.04,
          "benchmark_provinsi": 72.29,
          "gap": 13.75,
          "persen_gap": 19.02,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.8887,
          "r2_fit": 0.5792,
          "perubahan_terakhir": 1.91,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+13.75 % di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 78.1,
          "benchmark_provinsi": 76.47,
          "gap": 1.63,
          "persen_gap": 2.13,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.5614,
          "r2_fit": 0.987,
          "perubahan_terakhir": 0.61,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+1.63 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 6.66,
          "benchmark_provinsi": 7.36,
          "gap": -0.7,
          "persen_gap": -9.51,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3036,
          "r2_fit": 0.8353,
          "perubahan_terakhir": -0.71,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Persentase Kemiskinan berhasil ditekan (-0.7 %) dan tren perbaikan terus berlanjut."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 1.93,
          "benchmark_provinsi": 5.32,
          "gap": -3.39,
          "persen_gap": -63.72,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": 0.1385,
          "r2_fit": 0.5575,
          "perubahan_terakhir": -0.47,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 53.4,
      "share_primer_persen": 53.66,
      "pertumbuhan_primer": 3.09,
      "share_sekunder_persen": 9.9,
      "pertumbuhan_sekunder": 1.01,
      "share_tersier_persen": 36.43,
      "pertumbuhan_tersier": 6.91
    },
    {
      "kode_wilayah": 1212,
      "nama_wilayah": "Deli Serdang",
      "cluster_id": 2,
      "kategori_cluster": "Tinggi",
      "jumlah_perlu_perbaikan": 3,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 4,
      "skor_urgensi_wilayah": 9,
      "sektor_prioritas": [
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 7.69,
          "benchmark_provinsi": 5.32,
          "gap": 2.37,
          "persen_gap": 44.55,
          "satuan": "%",
          "status_tren_ml": "Berisiko Memburuk",
          "laju_tahunan_slope": 0.2502,
          "r2_fit": 0.3246,
          "perubahan_terakhir": -0.33,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Intervensi darurat: tingkat Tingkat Pengangguran Terbuka (TPT) lebih tinggi 2.37 % dari provinsi dan tren memburuk. Perlu penanganan segera."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 87683.33,
          "benchmark_provinsi": 661204.18,
          "gap": -573520.85,
          "persen_gap": -86.74,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 2628.415,
          "r2_fit": 0.9535,
          "perubahan_terakhir": 3814.97,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 70.13,
          "benchmark_provinsi": 72.29,
          "gap": -2.16,
          "persen_gap": -2.99,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.3595,
          "r2_fit": 0.2362,
          "perubahan_terakhir": 2.56,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 42195.0,
          "benchmark_provinsi": 41428.0,
          "gap": 767.0,
          "persen_gap": 1.85,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1447.1402,
          "r2_fit": 0.9734,
          "perubahan_terakhir": 1253.25,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+767.0 Ribu Rp di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 78.29,
          "benchmark_provinsi": 76.47,
          "gap": 1.82,
          "persen_gap": 2.38,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.5088,
          "r2_fit": 0.9817,
          "perubahan_terakhir": 0.73,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+1.82 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 3.11,
          "benchmark_provinsi": 7.36,
          "gap": -4.25,
          "persen_gap": -57.74,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.1705,
          "r2_fit": 0.912,
          "perubahan_terakhir": -0.33,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Persentase Kemiskinan terjaga rendah di bawah rata-rata provinsi secara stabil."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.55,
          "benchmark_provinsi": 4.53,
          "gap": 0.02,
          "persen_gap": 0.44,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0096,
          "r2_fit": 0.0002,
          "perubahan_terakhir": -0.81,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Perlambatan",
          "rekomendasi": "Saat ini melampaui provinsi namun momentum tren melemah (slope: -0.0096). Antisipasi risiko penurunan."
        }
      ],
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 28.5,
      "share_primer_persen": 12.33,
      "pertumbuhan_primer": 2.16,
      "share_sekunder_persen": 43.62,
      "pertumbuhan_sekunder": 3.06,
      "share_tersier_persen": 44.05,
      "pertumbuhan_tersier": 6.77
    },
    {
      "kode_wilayah": 1222,
      "nama_wilayah": "Labuhan Batu Selatan",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 3,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 4,
      "skor_urgensi_wilayah": 9,
      "sektor_prioritas": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 69.62,
          "benchmark_provinsi": 72.29,
          "gap": -2.67,
          "persen_gap": -3.69,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": 0.7658,
          "r2_fit": 0.3939,
          "perubahan_terakhir": -2.3,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 2.67 % dengan tren melambat (slope: 0.7658). Perlu akselerasi program."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 23682.47,
          "benchmark_provinsi": 661204.18,
          "gap": -637521.71,
          "persen_gap": -96.42,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 807.8025,
          "r2_fit": 0.9866,
          "perubahan_terakhir": 1062.9,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 75.74,
          "benchmark_provinsi": 76.47,
          "gap": -0.73,
          "persen_gap": -0.95,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.6345,
          "r2_fit": 0.9825,
          "perubahan_terakhir": 0.63,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 69201.0,
          "benchmark_provinsi": 41428.0,
          "gap": 27773.0,
          "persen_gap": 67.04,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 2211.5269,
          "r2_fit": 0.9811,
          "perubahan_terakhir": 1996.25,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+27773.0 Ribu Rp di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 3.19,
          "benchmark_provinsi": 5.32,
          "gap": -2.13,
          "persen_gap": -40.04,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3239,
          "r2_fit": 0.8762,
          "perubahan_terakhir": -0.05,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Tingkat Pengangguran Terbuka (TPT) berhasil ditekan (-2.13 %) dan tren perbaikan terus berlanjut."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 6.8,
          "benchmark_provinsi": 7.36,
          "gap": -0.56,
          "persen_gap": -7.61,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.4944,
          "r2_fit": 0.8794,
          "perubahan_terakhir": -0.93,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Persentase Kemiskinan berhasil ditekan (-0.56 %) dan tren perbaikan terus berlanjut."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.7,
          "benchmark_provinsi": 4.53,
          "gap": 0.17,
          "persen_gap": 3.75,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.038,
          "r2_fit": 0.0071,
          "perubahan_terakhir": -0.19,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Kinerja di atas rata-rata provinsi dengan tren stabil. Jaga kontinuitas program pendukung."
        }
      ],
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 38.7,
      "share_primer_persen": 34.88,
      "pertumbuhan_primer": 5.47,
      "share_sekunder_persen": 44.77,
      "pertumbuhan_sekunder": 4.09,
      "share_tersier_persen": 20.35,
      "pertumbuhan_tersier": 4.74
    },
    {
      "kode_wilayah": 1223,
      "nama_wilayah": "Labuhan Batu Utara",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 3,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 4,
      "skor_urgensi_wilayah": 9,
      "sektor_prioritas": [
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.14,
          "benchmark_provinsi": 4.53,
          "gap": -0.39,
          "persen_gap": -8.61,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0967,
          "r2_fit": 0.0389,
          "perubahan_terakhir": -0.1,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 0.39 % dengan tren melambat (slope: -0.0967). Perlu akselerasi program."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 8.42,
          "benchmark_provinsi": 7.36,
          "gap": 1.06,
          "persen_gap": 14.4,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.2739,
          "r2_fit": 0.8427,
          "perubahan_terakhir": -0.56,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Persentase Kemiskinan belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 21378.55,
          "benchmark_provinsi": 661204.18,
          "gap": -639825.63,
          "persen_gap": -96.77,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 696.8058,
          "r2_fit": 0.9875,
          "perubahan_terakhir": 850.79,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 51454.0,
          "benchmark_provinsi": 41428.0,
          "gap": 10026.0,
          "persen_gap": 24.2,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 921.2352,
          "r2_fit": 0.9067,
          "perubahan_terakhir": 1233.06,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+10026.0 Ribu Rp di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 73.4,
          "benchmark_provinsi": 72.29,
          "gap": 1.11,
          "persen_gap": 1.54,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.6005,
          "r2_fit": 0.248,
          "perubahan_terakhir": 8.53,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+1.11 % di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 76.71,
          "benchmark_provinsi": 76.47,
          "gap": 0.24,
          "persen_gap": 0.31,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.7732,
          "r2_fit": 0.9765,
          "perubahan_terakhir": 0.51,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+0.24 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 4.21,
          "benchmark_provinsi": 5.32,
          "gap": -1.11,
          "persen_gap": -20.86,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.2752,
          "r2_fit": 0.6345,
          "perubahan_terakhir": -0.39,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 42.2,
      "share_primer_persen": 42.87,
      "pertumbuhan_primer": 3.98,
      "share_sekunder_persen": 31.14,
      "pertumbuhan_sekunder": 3.51,
      "share_tersier_persen": 25.99,
      "pertumbuhan_tersier": 5.2
    },
    {
      "kode_wilayah": 1275,
      "nama_wilayah": "Medan",
      "cluster_id": 2,
      "kategori_cluster": "Tinggi",
      "jumlah_perlu_perbaikan": 3,
      "jumlah_kritis": 1,
      "jumlah_sudah_baik": 4,
      "skor_urgensi_wilayah": 9,
      "sektor_prioritas": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 65.66,
          "benchmark_provinsi": 72.29,
          "gap": -6.63,
          "persen_gap": -9.17,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": 0.1983,
          "r2_fit": 0.119,
          "perubahan_terakhir": -0.78,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Kritis",
          "urgensi_score": 3,
          "rekomendasi": "Prioritas intervensi utama: defisit 6.63 % dengan tren melambat (slope: 0.1983). Perlu akselerasi program."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 7.99,
          "benchmark_provinsi": 5.32,
          "gap": 2.67,
          "persen_gap": 50.19,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.1381,
          "r2_fit": 0.1598,
          "perubahan_terakhir": -0.14,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Sedang",
          "urgensi_score": 2,
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) belum menunjukkan penurunan berarti. Evaluasi efektivitas program bantuan."
        },
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 191540.51,
          "benchmark_provinsi": 661204.18,
          "gap": -469663.67,
          "persen_gap": -71.03,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 5994.2549,
          "r2_fit": 0.9602,
          "perubahan_terakhir": 9297.92,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 76669.0,
          "benchmark_provinsi": 41428.0,
          "gap": 35241.0,
          "persen_gap": 85.07,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1545.1142,
          "r2_fit": 0.7821,
          "perubahan_terakhir": 3369.79,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+35241.0 Ribu Rp di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 83.74,
          "benchmark_provinsi": 76.47,
          "gap": 7.27,
          "persen_gap": 9.51,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.46,
          "r2_fit": 0.9901,
          "perubahan_terakhir": 0.51,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+7.27 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 5.1,
          "benchmark_provinsi": 4.53,
          "gap": 0.57,
          "persen_gap": 12.58,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1162,
          "r2_fit": 0.0201,
          "perubahan_terakhir": 0.03,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Perlambatan",
          "rekomendasi": "Saat ini melampaui provinsi namun momentum tren melemah (slope: -0.1162). Antisipasi risiko penurunan."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 7.25,
          "benchmark_provinsi": 7.36,
          "gap": -0.11,
          "persen_gap": -1.49,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.1672,
          "r2_fit": 0.738,
          "perubahan_terakhir": -0.69,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Persentase Kemiskinan terjaga rendah di bawah rata-rata provinsi secara stabil."
        }
      ],
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 26.5,
      "share_primer_persen": 0.79,
      "pertumbuhan_primer": 4.71,
      "share_sekunder_persen": 30.77,
      "pertumbuhan_sekunder": 1.18,
      "share_tersier_persen": 68.44,
      "pertumbuhan_tersier": 6.97
    },
    {
      "kode_wilayah": 1205,
      "nama_wilayah": "Tapanuli Utara",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 3,
      "jumlah_kritis": 0,
      "jumlah_sudah_baik": 4,
      "skor_urgensi_wilayah": 6,
      "sektor_prioritas": [
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 7248.51,
          "benchmark_provinsi": 661204.18,
          "gap": -653955.67,
          "persen_gap": -98.9,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 233.6171,
          "r2_fit": 0.9862,
          "perubahan_terakhir": 317.27,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 21908.0,
          "benchmark_provinsi": 41428.0,
          "gap": -19520.0,
          "persen_gap": -47.12,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 486.2428,
          "r2_fit": 0.9622,
          "perubahan_terakhir": 711.09,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 7.47,
          "benchmark_provinsi": 7.36,
          "gap": 0.11,
          "persen_gap": 1.49,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3839,
          "r2_fit": 0.897,
          "perubahan_terakhir": -0.74,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 78.09,
          "benchmark_provinsi": 76.47,
          "gap": 1.62,
          "persen_gap": 2.12,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.7285,
          "r2_fit": 0.9515,
          "perubahan_terakhir": 0.61,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+1.62 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 82.91,
          "benchmark_provinsi": 72.29,
          "gap": 10.62,
          "persen_gap": 14.69,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.0575,
          "r2_fit": 0.0183,
          "perubahan_terakhir": -0.78,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Perlambatan",
          "rekomendasi": "Saat ini melampaui provinsi namun momentum tren melemah (slope: -0.0575). Antisipasi risiko penurunan."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 1.1,
          "benchmark_provinsi": 5.32,
          "gap": -4.22,
          "persen_gap": -79.32,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.1018,
          "r2_fit": 0.2758,
          "perubahan_terakhir": -0.11,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.58,
          "benchmark_provinsi": 4.53,
          "gap": 0.05,
          "persen_gap": 1.1,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": 0.0692,
          "r2_fit": 0.0463,
          "perubahan_terakhir": -0.19,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Kinerja di atas rata-rata provinsi dengan tren stabil. Jaga kontinuitas program pendukung."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.7,
      "share_primer_persen": 44.81,
      "pertumbuhan_primer": 3.84,
      "share_sekunder_persen": 15.14,
      "pertumbuhan_sekunder": 0.94,
      "share_tersier_persen": 40.06,
      "pertumbuhan_tersier": 6.88
    },
    {
      "kode_wilayah": 1216,
      "nama_wilayah": "Pakpak Bharat",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 3,
      "jumlah_kritis": 0,
      "jumlah_sudah_baik": 4,
      "skor_urgensi_wilayah": 6,
      "sektor_prioritas": [
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 1058.92,
          "benchmark_provinsi": 661204.18,
          "gap": -660145.26,
          "persen_gap": -99.84,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 34.6766,
          "r2_fit": 0.9739,
          "perubahan_terakhir": 54.97,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 18498.0,
          "benchmark_provinsi": 41428.0,
          "gap": -22930.0,
          "persen_gap": -55.35,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 250.5499,
          "r2_fit": 0.7476,
          "perubahan_terakhir": 637.85,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 73.89,
          "benchmark_provinsi": 76.47,
          "gap": -2.58,
          "persen_gap": -3.37,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.9794,
          "r2_fit": 0.9661,
          "perubahan_terakhir": 0.8,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 6.4,
          "benchmark_provinsi": 7.36,
          "gap": -0.96,
          "persen_gap": -13.04,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.4682,
          "r2_fit": 0.9326,
          "perubahan_terakhir": -0.47,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Persentase Kemiskinan berhasil ditekan (-0.96 %) dan tren perbaikan terus berlanjut."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 87.28,
          "benchmark_provinsi": 72.29,
          "gap": 14.99,
          "persen_gap": 20.74,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.4338,
          "r2_fit": 0.3379,
          "perubahan_terakhir": 1.85,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Kinerja di atas rata-rata provinsi dengan tren stabil. Jaga kontinuitas program pendukung."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 0.91,
          "benchmark_provinsi": 5.32,
          "gap": -4.41,
          "persen_gap": -82.89,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": 0.0405,
          "r2_fit": 0.0498,
          "perubahan_terakhir": -0.06,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 5.47,
          "benchmark_provinsi": 4.53,
          "gap": 0.94,
          "persen_gap": 20.75,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.1016,
          "r2_fit": 0.0242,
          "perubahan_terakhir": 0.45,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Kinerja di atas rata-rata provinsi dengan tren stabil. Jaga kontinuitas program pendukung."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 58.5,
      "share_primer_persen": 58.54,
      "pertumbuhan_primer": 4.63,
      "share_sekunder_persen": 9.86,
      "pertumbuhan_sekunder": 6.23,
      "share_tersier_persen": 31.6,
      "pertumbuhan_tersier": 6.83
    },
    {
      "kode_wilayah": 1218,
      "nama_wilayah": "Serdang Bedagai",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 3,
      "jumlah_kritis": 0,
      "jumlah_sudah_baik": 4,
      "skor_urgensi_wilayah": 6,
      "sektor_prioritas": [
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 24043.8,
          "benchmark_provinsi": 661204.18,
          "gap": -637160.38,
          "persen_gap": -96.36,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 760.8121,
          "r2_fit": 0.9724,
          "perubahan_terakhir": 1160.22,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 34345.0,
          "benchmark_provinsi": 41428.0,
          "gap": -7083.0,
          "persen_gap": -17.1,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 625.4498,
          "r2_fit": 0.8021,
          "perubahan_terakhir": 1258.94,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 74.69,
          "benchmark_provinsi": 76.47,
          "gap": -1.78,
          "persen_gap": -2.33,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.6977,
          "r2_fit": 0.9819,
          "perubahan_terakhir": 0.54,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 6.18,
          "benchmark_provinsi": 7.36,
          "gap": -1.18,
          "persen_gap": -16.03,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3047,
          "r2_fit": 0.8618,
          "perubahan_terakhir": -0.79,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Persentase Kemiskinan berhasil ditekan (-1.18 %) dan tren perbaikan terus berlanjut."
        },
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 72.88,
          "benchmark_provinsi": 72.29,
          "gap": 0.59,
          "persen_gap": 0.82,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.4075,
          "r2_fit": 0.2663,
          "perubahan_terakhir": 5.13,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+0.59 % di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 4.31,
          "benchmark_provinsi": 5.32,
          "gap": -1.01,
          "persen_gap": -18.98,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.1551,
          "r2_fit": 0.4086,
          "perubahan_terakhir": -0.57,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 5.07,
          "benchmark_provinsi": 4.53,
          "gap": 0.54,
          "persen_gap": 11.92,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.0093,
          "r2_fit": 0.0002,
          "perubahan_terakhir": 0.06,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Kinerja di atas rata-rata provinsi dengan tren stabil. Jaga kontinuitas program pendukung."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 45.2,
      "share_primer_persen": 46.16,
      "pertumbuhan_primer": 6.3,
      "share_sekunder_persen": 25.05,
      "pertumbuhan_sekunder": 2.27,
      "share_tersier_persen": 28.79,
      "pertumbuhan_tersier": 5.63
    },
    {
      "kode_wilayah": 1272,
      "nama_wilayah": "Tanjung Balai",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 3,
      "jumlah_kritis": 0,
      "jumlah_sudah_baik": 4,
      "skor_urgensi_wilayah": 6,
      "sektor_prioritas": [
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 7065.41,
          "benchmark_provinsi": 661204.18,
          "gap": -654138.77,
          "persen_gap": -98.93,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 220.4099,
          "r2_fit": 0.9729,
          "perubahan_terakhir": 321.06,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 37569.0,
          "benchmark_provinsi": 41428.0,
          "gap": -3859.0,
          "persen_gap": -9.31,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 853.5791,
          "r2_fit": 0.9654,
          "perubahan_terakhir": 1240.12,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 10.67,
          "benchmark_provinsi": 7.36,
          "gap": 3.31,
          "persen_gap": 44.97,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.4161,
          "r2_fit": 0.9197,
          "perubahan_terakhir": -1.3,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di atas rata-rata provinsi (perlu perbaikan)",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Tren menunjukkan penurunan/perbaikan. Perluas jangkauan intervensi untuk mendekati benchmark provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 73.02,
          "benchmark_provinsi": 72.29,
          "gap": 0.73,
          "persen_gap": 1.01,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.355,
          "r2_fit": 0.179,
          "perubahan_terakhir": 3.45,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+0.73 % di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 76.7,
          "benchmark_provinsi": 76.47,
          "gap": 0.23,
          "persen_gap": 0.3,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1.2262,
          "r2_fit": 0.9159,
          "perubahan_terakhir": 0.75,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+0.23 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 3.81,
          "benchmark_provinsi": 5.32,
          "gap": -1.51,
          "persen_gap": -28.38,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.2396,
          "r2_fit": 0.4083,
          "perubahan_terakhir": -0.27,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.76,
          "benchmark_provinsi": 4.53,
          "gap": 0.23,
          "persen_gap": 5.08,
          "satuan": "%",
          "status_tren_ml": "Berisiko Melambat",
          "laju_tahunan_slope": -0.1241,
          "r2_fit": 0.0357,
          "perubahan_terakhir": -0.15,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Waspada Perlambatan",
          "rekomendasi": "Saat ini melampaui provinsi namun momentum tren melemah (slope: -0.1241). Antisipasi risiko penurunan."
        }
      ],
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 24.2,
      "share_primer_persen": 16.28,
      "pertumbuhan_primer": 1.46,
      "share_sekunder_persen": 35.11,
      "pertumbuhan_sekunder": 4.06,
      "share_tersier_persen": 48.61,
      "pertumbuhan_tersier": 6.44
    },
    {
      "kode_wilayah": 1209,
      "nama_wilayah": "Simalungun",
      "cluster_id": 0,
      "kategori_cluster": "Menengah",
      "jumlah_perlu_perbaikan": 2,
      "jumlah_kritis": 0,
      "jumlah_sudah_baik": 5,
      "skor_urgensi_wilayah": 4,
      "sektor_prioritas": [
        {
          "indikator": "pdrb_adhk",
          "label": "PDRB ADHK",
          "nilai": 34616.99,
          "benchmark_provinsi": 661204.18,
          "gap": -626587.19,
          "persen_gap": -94.76,
          "satuan": "Miliar Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 1180.9035,
          "r2_fit": 0.9864,
          "perubahan_terakhir": 1564.64,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.3511,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        },
        {
          "indikator": "pdrb_perkapita_adhk",
          "label": "PDRB per Kapita ADHK",
          "nilai": 32428.0,
          "benchmark_provinsi": 41428.0,
          "gap": -9000.0,
          "persen_gap": -21.72,
          "satuan": "Ribu Rp",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 355.7994,
          "r2_fit": 0.434,
          "perubahan_terakhir": 1004.79,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.2944,
          "status": "Di bawah rata-rata provinsi",
          "tipe": "perlu_dikembangkan",
          "urgensi": "Akselerasi",
          "urgensi_score": 1,
          "rekomendasi": "Momentum pemulihan positif (tren tumbuh). Pertahankan kebijakan untuk mempercepat penutupan celah terhadap provinsi."
        }
      ],
      "sektor_baik": [
        {
          "indikator": "tpak",
          "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
          "nilai": 74.52,
          "benchmark_provinsi": 72.29,
          "gap": 2.23,
          "persen_gap": 3.08,
          "satuan": "%",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.4591,
          "r2_fit": 0.3872,
          "perubahan_terakhir": 3.21,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": -0.1169,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+2.23 % di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "kemiskinan",
          "label": "Persentase Kemiskinan",
          "nilai": 6.91,
          "benchmark_provinsi": 7.36,
          "gap": -0.45,
          "persen_gap": -6.11,
          "satuan": "%",
          "status_tren_ml": "Membaik",
          "laju_tahunan_slope": -0.3885,
          "r2_fit": 0.9079,
          "perubahan_terakhir": -0.81,
          "dampak_faktor": "Kuat",
          "korelasi_pertumbuhan": -0.7379,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Kinerja istimewa: tingkat Persentase Kemiskinan berhasil ditekan (-0.45 %) dan tren perbaikan terus berlanjut."
        },
        {
          "indikator": "ipm_lf",
          "label": "Indeks Pembangunan Manusia (IPM)",
          "nilai": 76.48,
          "benchmark_provinsi": 76.47,
          "gap": 0.01,
          "persen_gap": 0.01,
          "satuan": "Indeks",
          "status_tren_ml": "Tumbuh",
          "laju_tahunan_slope": 0.5575,
          "r2_fit": 0.9856,
          "perubahan_terakhir": 0.6,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.5177,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Unggulan Utama",
          "rekomendasi": "Sektor unggul (+0.01 Indeks di atas provinsi) dengan tren akselerasi positif. Jadikan pengungkit ekonomi wilayah."
        },
        {
          "indikator": "tpt",
          "label": "Tingkat Pengangguran Terbuka (TPT)",
          "nilai": 4.48,
          "benchmark_provinsi": 5.32,
          "gap": -0.84,
          "persen_gap": -15.79,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.0687,
          "r2_fit": 0.126,
          "perubahan_terakhir": -0.69,
          "dampak_faktor": "Lemah",
          "korelasi_pertumbuhan": 0.0847,
          "status": "Di bawah rata-rata provinsi (baik)",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Angka Tingkat Pengangguran Terbuka (TPT) terjaga rendah di bawah rata-rata provinsi secara stabil."
        },
        {
          "indikator": "pertumbuhan",
          "label": "Pertumbuhan Ekonomi",
          "nilai": 4.73,
          "benchmark_provinsi": 4.53,
          "gap": 0.2,
          "persen_gap": 4.42,
          "satuan": "%",
          "status_tren_ml": "Stagnan",
          "laju_tahunan_slope": -0.0432,
          "r2_fit": 0.0099,
          "perubahan_terakhir": -0.16,
          "dampak_faktor": "Sedang",
          "korelasi_pertumbuhan": 0.0,
          "status": "Di atas rata-rata provinsi",
          "tipe": "perlu_dipertahankan",
          "status_unggulan": "Stabil Terjaga",
          "rekomendasi": "Kinerja di atas rata-rata provinsi dengan tren stabil. Jaga kontinuitas program pendukung."
        }
      ],
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 58.6,
      "share_primer_persen": 58.78,
      "pertumbuhan_primer": 4.09,
      "share_sekunder_persen": 17.35,
      "pertumbuhan_sekunder": 6.45,
      "share_tersier_persen": 23.87,
      "pertumbuhan_tersier": 5.1
    }
  ]
};

export const DEFAULT_KLASIFIKASI_DATA = {
  "pertumbuhan": {
    "label": "Pertumbuhan Ekonomi",
    "satuan": "%",
    "arah_baik": "naik",
    "ringkasan": {
      "tumbuh": 0,
      "stagnan": 6,
      "berisiko": 27
    },
    "detail": {
      "tumbuh": [],
      "stagnan": [
        {
          "kode_wilayah": 1205,
          "nama_wilayah": "Tapanuli Utara",
          "nilai_terbaru": 4.58,
          "perubahan_terakhir": -0.19,
          "rata_rata_perubahan": 0.05
        },
        {
          "kode_wilayah": 1209,
          "nama_wilayah": "Simalungun",
          "nilai_terbaru": 4.73,
          "perubahan_terakhir": -0.16,
          "rata_rata_perubahan": -0.07
        },
        {
          "kode_wilayah": 1216,
          "nama_wilayah": "Pakpak Bharat",
          "nilai_terbaru": 5.47,
          "perubahan_terakhir": 0.45,
          "rata_rata_perubahan": -0.06
        },
        {
          "kode_wilayah": 1218,
          "nama_wilayah": "Serdang Bedagai",
          "nilai_terbaru": 5.07,
          "perubahan_terakhir": 0.06,
          "rata_rata_perubahan": -0.01
        },
        {
          "kode_wilayah": 1222,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai_terbaru": 4.7,
          "perubahan_terakhir": -0.19,
          "rata_rata_perubahan": -0.05
        },
        {
          "kode_wilayah": 1277,
          "nama_wilayah": "Padangsidimpuan",
          "nilai_terbaru": 4.82,
          "perubahan_terakhir": -0.19,
          "rata_rata_perubahan": -0.05
        }
      ],
      "berisiko": [
        {
          "kode_wilayah": 1201,
          "nama_wilayah": "Nias",
          "nilai_terbaru": 3.63,
          "perubahan_terakhir": -0.26,
          "rata_rata_perubahan": -0.16
        },
        {
          "kode_wilayah": 1202,
          "nama_wilayah": "Mandailing Natal",
          "nilai_terbaru": 4.38,
          "perubahan_terakhir": -0.45,
          "rata_rata_perubahan": -0.2
        },
        {
          "kode_wilayah": 1203,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai_terbaru": 4.39,
          "perubahan_terakhir": -0.73,
          "rata_rata_perubahan": -0.08
        },
        {
          "kode_wilayah": 1204,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai_terbaru": 3.25,
          "perubahan_terakhir": -0.9,
          "rata_rata_perubahan": -0.21
        },
        {
          "kode_wilayah": 1206,
          "nama_wilayah": "Toba",
          "nilai_terbaru": 4.1,
          "perubahan_terakhir": -0.74,
          "rata_rata_perubahan": -0.07
        },
        {
          "kode_wilayah": 1207,
          "nama_wilayah": "Labuhan Batu",
          "nilai_terbaru": 4.18,
          "perubahan_terakhir": -0.88,
          "rata_rata_perubahan": -0.1
        },
        {
          "kode_wilayah": 1208,
          "nama_wilayah": "Asahan",
          "nilai_terbaru": 4.6,
          "perubahan_terakhir": -0.08,
          "rata_rata_perubahan": -0.11
        },
        {
          "kode_wilayah": 1210,
          "nama_wilayah": "Dairi",
          "nilai_terbaru": 4.52,
          "perubahan_terakhir": -0.45,
          "rata_rata_perubahan": -0.06
        },
        {
          "kode_wilayah": 1211,
          "nama_wilayah": "Karo",
          "nilai_terbaru": 4.23,
          "perubahan_terakhir": 0.01,
          "rata_rata_perubahan": -0.1
        },
        {
          "kode_wilayah": 1212,
          "nama_wilayah": "Deli Serdang",
          "nilai_terbaru": 4.55,
          "perubahan_terakhir": -0.81,
          "rata_rata_perubahan": -0.09
        },
        {
          "kode_wilayah": 1213,
          "nama_wilayah": "Langkat",
          "nilai_terbaru": 4.1,
          "perubahan_terakhir": -0.88,
          "rata_rata_perubahan": -0.1
        },
        {
          "kode_wilayah": 1214,
          "nama_wilayah": "Nias Selatan",
          "nilai_terbaru": 3.04,
          "perubahan_terakhir": -0.78,
          "rata_rata_perubahan": -0.15
        },
        {
          "kode_wilayah": 1215,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai_terbaru": 3.8,
          "perubahan_terakhir": -0.99,
          "rata_rata_perubahan": -0.13
        },
        {
          "kode_wilayah": 1217,
          "nama_wilayah": "Samosir",
          "nilai_terbaru": 4.14,
          "perubahan_terakhir": -0.88,
          "rata_rata_perubahan": -0.13
        },
        {
          "kode_wilayah": 1219,
          "nama_wilayah": "Batu Bara",
          "nilai_terbaru": 3.39,
          "perubahan_terakhir": -0.73,
          "rata_rata_perubahan": -0.12
        },
        {
          "kode_wilayah": 1220,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai_terbaru": 4.27,
          "perubahan_terakhir": -0.72,
          "rata_rata_perubahan": -0.19
        },
        {
          "kode_wilayah": 1221,
          "nama_wilayah": "Padang Lawas",
          "nilai_terbaru": 4.19,
          "perubahan_terakhir": -0.83,
          "rata_rata_perubahan": -0.21
        },
        {
          "kode_wilayah": 1223,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai_terbaru": 4.14,
          "perubahan_terakhir": -0.1,
          "rata_rata_perubahan": -0.12
        },
        {
          "kode_wilayah": 1224,
          "nama_wilayah": "Nias Utara",
          "nilai_terbaru": 3.4,
          "perubahan_terakhir": -0.24,
          "rata_rata_perubahan": -0.13
        },
        {
          "kode_wilayah": 1225,
          "nama_wilayah": "Nias Barat",
          "nilai_terbaru": 2.23,
          "perubahan_terakhir": -1.66,
          "rata_rata_perubahan": -0.29
        },
        {
          "kode_wilayah": 1271,
          "nama_wilayah": "Sibolga",
          "nilai_terbaru": 3.03,
          "perubahan_terakhir": -0.89,
          "rata_rata_perubahan": -0.24
        },
        {
          "kode_wilayah": 1272,
          "nama_wilayah": "Tanjung Balai",
          "nilai_terbaru": 4.76,
          "perubahan_terakhir": -0.15,
          "rata_rata_perubahan": -0.11
        },
        {
          "kode_wilayah": 1273,
          "nama_wilayah": "Pematang Siantar",
          "nilai_terbaru": 4.09,
          "perubahan_terakhir": -0.52,
          "rata_rata_perubahan": -0.09
        },
        {
          "kode_wilayah": 1274,
          "nama_wilayah": "Tebing Tinggi",
          "nilai_terbaru": 3.07,
          "perubahan_terakhir": -0.3,
          "rata_rata_perubahan": -0.23
        },
        {
          "kode_wilayah": 1275,
          "nama_wilayah": "Medan",
          "nilai_terbaru": 5.1,
          "perubahan_terakhir": 0.03,
          "rata_rata_perubahan": -0.13
        },
        {
          "kode_wilayah": 1276,
          "nama_wilayah": "Binjai",
          "nilai_terbaru": 4.5,
          "perubahan_terakhir": -0.16,
          "rata_rata_perubahan": -0.12
        },
        {
          "kode_wilayah": 1278,
          "nama_wilayah": "Gunungsitoli",
          "nilai_terbaru": 3.43,
          "perubahan_terakhir": -0.41,
          "rata_rata_perubahan": -0.29
        }
      ]
    }
  },
  "pdrb_adhk": {
    "label": "PDRB ADHK",
    "satuan": "Miliar Rp",
    "arah_baik": "naik",
    "ringkasan": {
      "tumbuh": 33,
      "stagnan": 0,
      "berisiko": 0
    },
    "detail": {
      "tumbuh": [
        {
          "kode_wilayah": 1201,
          "nama_wilayah": "Nias",
          "nilai_terbaru": 3072.05,
          "perubahan_terakhir": 107.71,
          "rata_rata_perubahan": 95.32
        },
        {
          "kode_wilayah": 1202,
          "nama_wilayah": "Mandailing Natal",
          "nilai_terbaru": 11483.69,
          "perubahan_terakhir": 482.08,
          "rata_rata_perubahan": 394.51
        },
        {
          "kode_wilayah": 1203,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai_terbaru": 12129.95,
          "perubahan_terakhir": 509.62,
          "rata_rata_perubahan": 423.92
        },
        {
          "kode_wilayah": 1204,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai_terbaru": 8347.56,
          "perubahan_terakhir": 263.14,
          "rata_rata_perubahan": 257.26
        },
        {
          "kode_wilayah": 1205,
          "nama_wilayah": "Tapanuli Utara",
          "nilai_terbaru": 7248.51,
          "perubahan_terakhir": 317.27,
          "rata_rata_perubahan": 242.04
        },
        {
          "kode_wilayah": 1206,
          "nama_wilayah": "Toba",
          "nilai_terbaru": 6743.59,
          "perubahan_terakhir": 265.46,
          "rata_rata_perubahan": 219.51
        },
        {
          "kode_wilayah": 1207,
          "nama_wilayah": "Labuhan Batu",
          "nilai_terbaru": 29092.77,
          "perubahan_terakhir": 1167.91,
          "rata_rata_perubahan": 1005.19
        },
        {
          "kode_wilayah": 1208,
          "nama_wilayah": "Asahan",
          "nilai_terbaru": 32783.93,
          "perubahan_terakhir": 1442.63,
          "rata_rata_perubahan": 1164.58
        },
        {
          "kode_wilayah": 1209,
          "nama_wilayah": "Simalungun",
          "nilai_terbaru": 34616.99,
          "perubahan_terakhir": 1564.64,
          "rata_rata_perubahan": 1234.22
        },
        {
          "kode_wilayah": 1210,
          "nama_wilayah": "Dairi",
          "nilai_terbaru": 7976.35,
          "perubahan_terakhir": 345.04,
          "rata_rata_perubahan": 254.21
        },
        {
          "kode_wilayah": 1211,
          "nama_wilayah": "Karo",
          "nilai_terbaru": 17345.36,
          "perubahan_terakhir": 704.19,
          "rata_rata_perubahan": 538.94
        },
        {
          "kode_wilayah": 1212,
          "nama_wilayah": "Deli Serdang",
          "nilai_terbaru": 87683.33,
          "perubahan_terakhir": 3814.97,
          "rata_rata_perubahan": 2871.52
        },
        {
          "kode_wilayah": 1213,
          "nama_wilayah": "Langkat",
          "nilai_terbaru": 36311.27,
          "perubahan_terakhir": 1430.78,
          "rata_rata_perubahan": 1197.5
        },
        {
          "kode_wilayah": 1214,
          "nama_wilayah": "Nias Selatan",
          "nilai_terbaru": 4952.27,
          "perubahan_terakhir": 145.94,
          "rata_rata_perubahan": 143.61
        },
        {
          "kode_wilayah": 1215,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai_terbaru": 4991.83,
          "perubahan_terakhir": 182.97,
          "rata_rata_perubahan": 157.2
        },
        {
          "kode_wilayah": 1216,
          "nama_wilayah": "Pakpak Bharat",
          "nilai_terbaru": 1058.92,
          "perubahan_terakhir": 54.97,
          "rata_rata_perubahan": 37.89
        },
        {
          "kode_wilayah": 1217,
          "nama_wilayah": "Samosir",
          "nilai_terbaru": 3794.86,
          "perubahan_terakhir": 150.71,
          "rata_rata_perubahan": 128.79
        },
        {
          "kode_wilayah": 1218,
          "nama_wilayah": "Serdang Bedagai",
          "nilai_terbaru": 24043.8,
          "perubahan_terakhir": 1160.22,
          "rata_rata_perubahan": 820.85
        },
        {
          "kode_wilayah": 1219,
          "nama_wilayah": "Batu Bara",
          "nilai_terbaru": 28549.99,
          "perubahan_terakhir": 935.82,
          "rata_rata_perubahan": 820.55
        },
        {
          "kode_wilayah": 1220,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai_terbaru": 10276.52,
          "perubahan_terakhir": 420.57,
          "rata_rata_perubahan": 364.98
        },
        {
          "kode_wilayah": 1221,
          "nama_wilayah": "Padang Lawas",
          "nilai_terbaru": 10064.06,
          "perubahan_terakhir": 404.34,
          "rata_rata_perubahan": 370.9
        },
        {
          "kode_wilayah": 1222,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai_terbaru": 23682.47,
          "perubahan_terakhir": 1062.9,
          "rata_rata_perubahan": 843.78
        },
        {
          "kode_wilayah": 1223,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai_terbaru": 21378.55,
          "perubahan_terakhir": 850.79,
          "rata_rata_perubahan": 726.06
        },
        {
          "kode_wilayah": 1224,
          "nama_wilayah": "Nias Utara",
          "nilai_terbaru": 2769.93,
          "perubahan_terakhir": 91.01,
          "rata_rata_perubahan": 80.67
        },
        {
          "kode_wilayah": 1225,
          "nama_wilayah": "Nias Barat",
          "nilai_terbaru": 1458.9,
          "perubahan_terakhir": 31.79,
          "rata_rata_perubahan": 42.71
        },
        {
          "kode_wilayah": 1271,
          "nama_wilayah": "Sibolga",
          "nilai_terbaru": 4178.0,
          "perubahan_terakhir": 122.7,
          "rata_rata_perubahan": 123.88
        },
        {
          "kode_wilayah": 1272,
          "nama_wilayah": "Tanjung Balai",
          "nilai_terbaru": 7065.41,
          "perubahan_terakhir": 321.06,
          "rata_rata_perubahan": 240.1
        },
        {
          "kode_wilayah": 1273,
          "nama_wilayah": "Pematang Siantar",
          "nilai_terbaru": 11210.47,
          "perubahan_terakhir": 440.5,
          "rata_rata_perubahan": 314.41
        },
        {
          "kode_wilayah": 1274,
          "nama_wilayah": "Tebing Tinggi",
          "nilai_terbaru": 4637.74,
          "perubahan_terakhir": 138.19,
          "rata_rata_perubahan": 137.44
        },
        {
          "kode_wilayah": 1275,
          "nama_wilayah": "Medan",
          "nilai_terbaru": 191540.51,
          "perubahan_terakhir": 9297.92,
          "rata_rata_perubahan": 6608.63
        },
        {
          "kode_wilayah": 1276,
          "nama_wilayah": "Binjai",
          "nilai_terbaru": 9741.6,
          "perubahan_terakhir": 419.52,
          "rata_rata_perubahan": 311.78
        },
        {
          "kode_wilayah": 1277,
          "nama_wilayah": "Padangsidimpuan",
          "nilai_terbaru": 5267.67,
          "perubahan_terakhir": 242.45,
          "rata_rata_perubahan": 181.2
        },
        {
          "kode_wilayah": 1278,
          "nama_wilayah": "Gunungsitoli",
          "nilai_terbaru": 4040.87,
          "perubahan_terakhir": 133.98,
          "rata_rata_perubahan": 129.39
        }
      ],
      "stagnan": [],
      "berisiko": []
    }
  },
  "pdrb_perkapita_adhk": {
    "label": "PDRB per Kapita ADHK",
    "satuan": "Ribu Rp",
    "arah_baik": "naik",
    "ringkasan": {
      "tumbuh": 33,
      "stagnan": 0,
      "berisiko": 0
    },
    "detail": {
      "tumbuh": [
        {
          "kode_wilayah": 1201,
          "nama_wilayah": "Nias",
          "nilai_terbaru": 19503.0,
          "perubahan_terakhir": 455.52,
          "rata_rata_perubahan": 369.89
        },
        {
          "kode_wilayah": 1202,
          "nama_wilayah": "Mandailing Natal",
          "nilai_terbaru": 22362.0,
          "perubahan_terakhir": 592.15,
          "rata_rata_perubahan": 459.78
        },
        {
          "kode_wilayah": 1203,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai_terbaru": 37867.0,
          "perubahan_terakhir": 1150.26,
          "rata_rata_perubahan": 870.89
        },
        {
          "kode_wilayah": 1204,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai_terbaru": 20718.0,
          "perubahan_terakhir": 246.46,
          "rata_rata_perubahan": 424.11
        },
        {
          "kode_wilayah": 1205,
          "nama_wilayah": "Tapanuli Utara",
          "nilai_terbaru": 21908.0,
          "perubahan_terakhir": 711.09,
          "rata_rata_perubahan": 528.56
        },
        {
          "kode_wilayah": 1206,
          "nama_wilayah": "Toba",
          "nilai_terbaru": 30711.0,
          "perubahan_terakhir": 819.31,
          "rata_rata_perubahan": 480.44
        },
        {
          "kode_wilayah": 1207,
          "nama_wilayah": "Labuhan Batu",
          "nilai_terbaru": 55200.0,
          "perubahan_terakhir": 1554.57,
          "rata_rata_perubahan": 1399.44
        },
        {
          "kode_wilayah": 1208,
          "nama_wilayah": "Asahan",
          "nilai_terbaru": 39758.0,
          "perubahan_terakhir": 1241.93,
          "rata_rata_perubahan": 940.44
        },
        {
          "kode_wilayah": 1209,
          "nama_wilayah": "Simalungun",
          "nilai_terbaru": 32428.0,
          "perubahan_terakhir": 1004.79,
          "rata_rata_perubahan": 546.22
        },
        {
          "kode_wilayah": 1210,
          "nama_wilayah": "Dairi",
          "nilai_terbaru": 23711.0,
          "perubahan_terakhir": 626.82,
          "rata_rata_perubahan": 382.11
        },
        {
          "kode_wilayah": 1211,
          "nama_wilayah": "Karo",
          "nilai_terbaru": 40147.0,
          "perubahan_terakhir": 1126.37,
          "rata_rata_perubahan": 960.22
        },
        {
          "kode_wilayah": 1212,
          "nama_wilayah": "Deli Serdang",
          "nilai_terbaru": 42195.0,
          "perubahan_terakhir": 1253.25,
          "rata_rata_perubahan": 1373.0
        },
        {
          "kode_wilayah": 1213,
          "nama_wilayah": "Langkat",
          "nilai_terbaru": 33314.0,
          "perubahan_terakhir": 977.61,
          "rata_rata_perubahan": 923.33
        },
        {
          "kode_wilayah": 1214,
          "nama_wilayah": "Nias Selatan",
          "nilai_terbaru": 12467.0,
          "perubahan_terakhir": 141.72,
          "rata_rata_perubahan": 79.0
        },
        {
          "kode_wilayah": 1215,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai_terbaru": 23832.0,
          "perubahan_terakhir": 609.31,
          "rata_rata_perubahan": 498.67
        },
        {
          "kode_wilayah": 1216,
          "nama_wilayah": "Pakpak Bharat",
          "nilai_terbaru": 18498.0,
          "perubahan_terakhir": 637.85,
          "rata_rata_perubahan": 336.0
        },
        {
          "kode_wilayah": 1217,
          "nama_wilayah": "Samosir",
          "nilai_terbaru": 26205.0,
          "perubahan_terakhir": 734.09,
          "rata_rata_perubahan": 559.22
        },
        {
          "kode_wilayah": 1218,
          "nama_wilayah": "Serdang Bedagai",
          "nilai_terbaru": 34345.0,
          "perubahan_terakhir": 1258.94,
          "rata_rata_perubahan": 786.67
        },
        {
          "kode_wilayah": 1219,
          "nama_wilayah": "Batu Bara",
          "nilai_terbaru": 64302.0,
          "perubahan_terakhir": 1163.69,
          "rata_rata_perubahan": 1337.89
        },
        {
          "kode_wilayah": 1220,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai_terbaru": 35975.0,
          "perubahan_terakhir": 849.82,
          "rata_rata_perubahan": 983.89
        },
        {
          "kode_wilayah": 1221,
          "nama_wilayah": "Padang Lawas",
          "nilai_terbaru": 35225.0,
          "perubahan_terakhir": 819.89,
          "rata_rata_perubahan": 1080.78
        },
        {
          "kode_wilayah": 1222,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai_terbaru": 69201.0,
          "perubahan_terakhir": 1996.25,
          "rata_rata_perubahan": 2109.33
        },
        {
          "kode_wilayah": 1223,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai_terbaru": 51454.0,
          "perubahan_terakhir": 1233.06,
          "rata_rata_perubahan": 1064.33
        },
        {
          "kode_wilayah": 1224,
          "nama_wilayah": "Nias Utara",
          "nilai_terbaru": 17157.0,
          "perubahan_terakhir": 274.07,
          "rata_rata_perubahan": 224.22
        },
        {
          "kode_wilayah": 1225,
          "nama_wilayah": "Nias Barat",
          "nilai_terbaru": 14718.0,
          "perubahan_terakhir": 43.48,
          "rata_rata_perubahan": 235.56
        },
        {
          "kode_wilayah": 1271,
          "nama_wilayah": "Sibolga",
          "nilai_terbaru": 45293.0,
          "perubahan_terakhir": 1092.06,
          "rata_rata_perubahan": 1111.11
        },
        {
          "kode_wilayah": 1272,
          "nama_wilayah": "Tanjung Balai",
          "nilai_terbaru": 37569.0,
          "perubahan_terakhir": 1240.12,
          "rata_rata_perubahan": 951.33
        },
        {
          "kode_wilayah": 1273,
          "nama_wilayah": "Pematang Siantar",
          "nilai_terbaru": 40152.0,
          "perubahan_terakhir": 1278.81,
          "rata_rata_perubahan": 729.11
        },
        {
          "kode_wilayah": 1274,
          "nama_wilayah": "Tebing Tinggi",
          "nilai_terbaru": 25347.0,
          "perubahan_terakhir": 484.44,
          "rata_rata_perubahan": 438.33
        },
        {
          "kode_wilayah": 1275,
          "nama_wilayah": "Medan",
          "nilai_terbaru": 76669.0,
          "perubahan_terakhir": 3369.79,
          "rata_rata_perubahan": 1936.89
        },
        {
          "kode_wilayah": 1276,
          "nama_wilayah": "Binjai",
          "nilai_terbaru": 31330.0,
          "perubahan_terakhir": 981.73,
          "rata_rata_perubahan": 604.67
        },
        {
          "kode_wilayah": 1277,
          "nama_wilayah": "Padangsidimpuan",
          "nilai_terbaru": 21603.0,
          "perubahan_terakhir": 670.43,
          "rata_rata_perubahan": 502.44
        },
        {
          "kode_wilayah": 1278,
          "nama_wilayah": "Gunungsitoli",
          "nilai_terbaru": 27393.0,
          "perubahan_terakhir": 492.13,
          "rata_rata_perubahan": 722.56
        }
      ],
      "stagnan": [],
      "berisiko": []
    }
  },
  "ipm_lf": {
    "label": "Indeks Pembangunan Manusia (IPM)",
    "satuan": "Indeks",
    "arah_baik": "naik",
    "ringkasan": {
      "tumbuh": 33,
      "stagnan": 0,
      "berisiko": 0
    },
    "detail": {
      "tumbuh": [
        {
          "kode_wilayah": 1201,
          "nama_wilayah": "Nias",
          "nilai_terbaru": 66.79,
          "perubahan_terakhir": 0.66,
          "rata_rata_perubahan": 0.78
        },
        {
          "kode_wilayah": 1202,
          "nama_wilayah": "Mandailing Natal",
          "nilai_terbaru": 74.26,
          "perubahan_terakhir": 0.82,
          "rata_rata_perubahan": 1.08
        },
        {
          "kode_wilayah": 1203,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai_terbaru": 75.78,
          "perubahan_terakhir": 0.6,
          "rata_rata_perubahan": 0.86
        },
        {
          "kode_wilayah": 1204,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai_terbaru": 73.97,
          "perubahan_terakhir": 0.63,
          "rata_rata_perubahan": 0.74
        },
        {
          "kode_wilayah": 1205,
          "nama_wilayah": "Tapanuli Utara",
          "nilai_terbaru": 78.09,
          "perubahan_terakhir": 0.61,
          "rata_rata_perubahan": 0.68
        },
        {
          "kode_wilayah": 1206,
          "nama_wilayah": "Toba",
          "nilai_terbaru": 79.17,
          "perubahan_terakhir": 0.73,
          "rata_rata_perubahan": 0.62
        },
        {
          "kode_wilayah": 1207,
          "nama_wilayah": "Labuhan Batu",
          "nilai_terbaru": 75.79,
          "perubahan_terakhir": 0.59,
          "rata_rata_perubahan": 0.59
        },
        {
          "kode_wilayah": 1208,
          "nama_wilayah": "Asahan",
          "nilai_terbaru": 75.13,
          "perubahan_terakhir": 0.96,
          "rata_rata_perubahan": 0.71
        },
        {
          "kode_wilayah": 1209,
          "nama_wilayah": "Simalungun",
          "nilai_terbaru": 76.48,
          "perubahan_terakhir": 0.6,
          "rata_rata_perubahan": 0.56
        },
        {
          "kode_wilayah": 1210,
          "nama_wilayah": "Dairi",
          "nilai_terbaru": 76.68,
          "perubahan_terakhir": 0.8,
          "rata_rata_perubahan": 0.79
        },
        {
          "kode_wilayah": 1211,
          "nama_wilayah": "Karo",
          "nilai_terbaru": 78.1,
          "perubahan_terakhir": 0.61,
          "rata_rata_perubahan": 0.53
        },
        {
          "kode_wilayah": 1212,
          "nama_wilayah": "Deli Serdang",
          "nilai_terbaru": 78.29,
          "perubahan_terakhir": 0.73,
          "rata_rata_perubahan": 0.53
        },
        {
          "kode_wilayah": 1213,
          "nama_wilayah": "Langkat",
          "nilai_terbaru": 75.58,
          "perubahan_terakhir": 0.73,
          "rata_rata_perubahan": 0.72
        },
        {
          "kode_wilayah": 1214,
          "nama_wilayah": "Nias Selatan",
          "nilai_terbaru": 66.74,
          "perubahan_terakhir": 0.87,
          "rata_rata_perubahan": 0.84
        },
        {
          "kode_wilayah": 1215,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai_terbaru": 73.93,
          "perubahan_terakhir": 0.6,
          "rata_rata_perubahan": 0.82
        },
        {
          "kode_wilayah": 1216,
          "nama_wilayah": "Pakpak Bharat",
          "nilai_terbaru": 73.89,
          "perubahan_terakhir": 0.8,
          "rata_rata_perubahan": 0.9
        },
        {
          "kode_wilayah": 1217,
          "nama_wilayah": "Samosir",
          "nilai_terbaru": 74.63,
          "perubahan_terakhir": 0.86,
          "rata_rata_perubahan": 0.65
        },
        {
          "kode_wilayah": 1218,
          "nama_wilayah": "Serdang Bedagai",
          "nilai_terbaru": 74.69,
          "perubahan_terakhir": 0.54,
          "rata_rata_perubahan": 0.66
        },
        {
          "kode_wilayah": 1219,
          "nama_wilayah": "Batu Bara",
          "nilai_terbaru": 73.92,
          "perubahan_terakhir": 0.78,
          "rata_rata_perubahan": 0.8
        },
        {
          "kode_wilayah": 1220,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai_terbaru": 75.12,
          "perubahan_terakhir": 0.96,
          "rata_rata_perubahan": 0.79
        },
        {
          "kode_wilayah": 1221,
          "nama_wilayah": "Padang Lawas",
          "nilai_terbaru": 73.9,
          "perubahan_terakhir": 0.8,
          "rata_rata_perubahan": 0.85
        },
        {
          "kode_wilayah": 1222,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai_terbaru": 75.74,
          "perubahan_terakhir": 0.63,
          "rata_rata_perubahan": 0.61
        },
        {
          "kode_wilayah": 1223,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai_terbaru": 76.71,
          "perubahan_terakhir": 0.51,
          "rata_rata_perubahan": 0.72
        },
        {
          "kode_wilayah": 1224,
          "nama_wilayah": "Nias Utara",
          "nilai_terbaru": 67.38,
          "perubahan_terakhir": 0.96,
          "rata_rata_perubahan": 0.79
        },
        {
          "kode_wilayah": 1225,
          "nama_wilayah": "Nias Barat",
          "nilai_terbaru": 66.65,
          "perubahan_terakhir": 0.99,
          "rata_rata_perubahan": 0.85
        },
        {
          "kode_wilayah": 1271,
          "nama_wilayah": "Sibolga",
          "nilai_terbaru": 78.11,
          "perubahan_terakhir": 0.59,
          "rata_rata_perubahan": 0.68
        },
        {
          "kode_wilayah": 1272,
          "nama_wilayah": "Tanjung Balai",
          "nilai_terbaru": 76.7,
          "perubahan_terakhir": 0.75,
          "rata_rata_perubahan": 1.07
        },
        {
          "kode_wilayah": 1273,
          "nama_wilayah": "Pematang Siantar",
          "nilai_terbaru": 81.71,
          "perubahan_terakhir": 0.54,
          "rata_rata_perubahan": 0.53
        },
        {
          "kode_wilayah": 1274,
          "nama_wilayah": "Tebing Tinggi",
          "nilai_terbaru": 79.26,
          "perubahan_terakhir": 0.58,
          "rata_rata_perubahan": 0.63
        },
        {
          "kode_wilayah": 1275,
          "nama_wilayah": "Medan",
          "nilai_terbaru": 83.74,
          "perubahan_terakhir": 0.51,
          "rata_rata_perubahan": 0.49
        },
        {
          "kode_wilayah": 1276,
          "nama_wilayah": "Binjai",
          "nilai_terbaru": 79.2,
          "perubahan_terakhir": 0.53,
          "rata_rata_perubahan": 0.57
        },
        {
          "kode_wilayah": 1277,
          "nama_wilayah": "Padangsidimpuan",
          "nilai_terbaru": 79.19,
          "perubahan_terakhir": 0.58,
          "rata_rata_perubahan": 0.64
        },
        {
          "kode_wilayah": 1278,
          "nama_wilayah": "Gunungsitoli",
          "nilai_terbaru": 73.29,
          "perubahan_terakhir": 0.99,
          "rata_rata_perubahan": 0.72
        }
      ],
      "stagnan": [],
      "berisiko": []
    }
  },
  "kemiskinan": {
    "label": "Persentase Kemiskinan",
    "satuan": "%",
    "arah_baik": "turun",
    "ringkasan": {
      "tumbuh": 23,
      "stagnan": 10,
      "berisiko": 0
    },
    "detail": {
      "tumbuh": [
        {
          "kode_wilayah": 1201,
          "nama_wilayah": "Nias",
          "nilai_terbaru": 14.51,
          "perubahan_terakhir": -0.38,
          "rata_rata_perubahan": -0.35
        },
        {
          "kode_wilayah": 1202,
          "nama_wilayah": "Mandailing Natal",
          "nilai_terbaru": 7.91,
          "perubahan_terakhir": -0.78,
          "rata_rata_perubahan": -0.34
        },
        {
          "kode_wilayah": 1203,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai_terbaru": 6.16,
          "perubahan_terakhir": -0.76,
          "rata_rata_perubahan": -0.55
        },
        {
          "kode_wilayah": 1204,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai_terbaru": 11.03,
          "perubahan_terakhir": -0.77,
          "rata_rata_perubahan": -0.39
        },
        {
          "kode_wilayah": 1205,
          "nama_wilayah": "Tapanuli Utara",
          "nilai_terbaru": 7.47,
          "perubahan_terakhir": -0.74,
          "rata_rata_perubahan": -0.42
        },
        {
          "kode_wilayah": 1206,
          "nama_wilayah": "Toba",
          "nilai_terbaru": 7.21,
          "perubahan_terakhir": -0.86,
          "rata_rata_perubahan": -0.32
        },
        {
          "kode_wilayah": 1208,
          "nama_wilayah": "Asahan",
          "nilai_terbaru": 7.18,
          "perubahan_terakhir": -0.94,
          "rata_rata_perubahan": -0.52
        },
        {
          "kode_wilayah": 1209,
          "nama_wilayah": "Simalungun",
          "nilai_terbaru": 6.91,
          "perubahan_terakhir": -0.81,
          "rata_rata_perubahan": -0.43
        },
        {
          "kode_wilayah": 1211,
          "nama_wilayah": "Karo",
          "nilai_terbaru": 6.66,
          "perubahan_terakhir": -0.71,
          "rata_rata_perubahan": -0.35
        },
        {
          "kode_wilayah": 1213,
          "nama_wilayah": "Langkat",
          "nilai_terbaru": 8.42,
          "perubahan_terakhir": -0.62,
          "rata_rata_perubahan": -0.33
        },
        {
          "kode_wilayah": 1216,
          "nama_wilayah": "Pakpak Bharat",
          "nilai_terbaru": 6.4,
          "perubahan_terakhir": -0.47,
          "rata_rata_perubahan": -0.48
        },
        {
          "kode_wilayah": 1217,
          "nama_wilayah": "Samosir",
          "nilai_terbaru": 10.79,
          "perubahan_terakhir": -0.84,
          "rata_rata_perubahan": -0.4
        },
        {
          "kode_wilayah": 1218,
          "nama_wilayah": "Serdang Bedagai",
          "nilai_terbaru": 6.18,
          "perubahan_terakhir": -0.79,
          "rata_rata_perubahan": -0.37
        },
        {
          "kode_wilayah": 1220,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai_terbaru": 8.04,
          "perubahan_terakhir": -0.93,
          "rata_rata_perubahan": -0.31
        },
        {
          "kode_wilayah": 1222,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai_terbaru": 6.8,
          "perubahan_terakhir": -0.93,
          "rata_rata_perubahan": -0.52
        },
        {
          "kode_wilayah": 1224,
          "nama_wilayah": "Nias Utara",
          "nilai_terbaru": 20.79,
          "perubahan_terakhir": -0.71,
          "rata_rata_perubahan": -1.13
        },
        {
          "kode_wilayah": 1225,
          "nama_wilayah": "Nias Barat",
          "nilai_terbaru": 22.47,
          "perubahan_terakhir": -0.21,
          "rata_rata_perubahan": -0.65
        },
        {
          "kode_wilayah": 1271,
          "nama_wilayah": "Sibolga",
          "nilai_terbaru": 10.28,
          "perubahan_terakhir": -1.11,
          "rata_rata_perubahan": -0.34
        },
        {
          "kode_wilayah": 1272,
          "nama_wilayah": "Tanjung Balai",
          "nilai_terbaru": 10.67,
          "perubahan_terakhir": -1.3,
          "rata_rata_perubahan": -0.42
        },
        {
          "kode_wilayah": 1273,
          "nama_wilayah": "Pematang Siantar",
          "nilai_terbaru": 6.24,
          "perubahan_terakhir": -0.96,
          "rata_rata_perubahan": -0.42
        },
        {
          "kode_wilayah": 1274,
          "nama_wilayah": "Tebing Tinggi",
          "nilai_terbaru": 8.74,
          "perubahan_terakhir": -0.05,
          "rata_rata_perubahan": -0.33
        },
        {
          "kode_wilayah": 1277,
          "nama_wilayah": "Padangsidimpuan",
          "nilai_terbaru": 5.61,
          "perubahan_terakhir": -0.62,
          "rata_rata_perubahan": -0.3
        },
        {
          "kode_wilayah": 1278,
          "nama_wilayah": "Gunungsitoli",
          "nilai_terbaru": 13.85,
          "perubahan_terakhir": -0.87,
          "rata_rata_perubahan": -1.06
        }
      ],
      "stagnan": [
        {
          "kode_wilayah": 1207,
          "nama_wilayah": "Labuhan Batu",
          "nilai_terbaru": 7.37,
          "perubahan_terakhir": -0.47,
          "rata_rata_perubahan": -0.18
        },
        {
          "kode_wilayah": 1210,
          "nama_wilayah": "Dairi",
          "nilai_terbaru": 6.98,
          "perubahan_terakhir": -0.12,
          "rata_rata_perubahan": -0.21
        },
        {
          "kode_wilayah": 1212,
          "nama_wilayah": "Deli Serdang",
          "nilai_terbaru": 3.11,
          "perubahan_terakhir": -0.33,
          "rata_rata_perubahan": -0.19
        },
        {
          "kode_wilayah": 1214,
          "nama_wilayah": "Nias Selatan",
          "nilai_terbaru": 16.16,
          "perubahan_terakhir": -0.16,
          "rata_rata_perubahan": -0.27
        },
        {
          "kode_wilayah": 1215,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai_terbaru": 7.8,
          "perubahan_terakhir": -0.64,
          "rata_rata_perubahan": -0.22
        },
        {
          "kode_wilayah": 1219,
          "nama_wilayah": "Batu Bara",
          "nilai_terbaru": 10.1,
          "perubahan_terakhir": -0.84,
          "rata_rata_perubahan": -0.24
        },
        {
          "kode_wilayah": 1221,
          "nama_wilayah": "Padang Lawas",
          "nilai_terbaru": 7.32,
          "perubahan_terakhir": -0.55,
          "rata_rata_perubahan": -0.15
        },
        {
          "kode_wilayah": 1223,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai_terbaru": 8.42,
          "perubahan_terakhir": -0.56,
          "rata_rata_perubahan": -0.28
        },
        {
          "kode_wilayah": 1275,
          "nama_wilayah": "Medan",
          "nilai_terbaru": 7.25,
          "perubahan_terakhir": -0.69,
          "rata_rata_perubahan": -0.23
        },
        {
          "kode_wilayah": 1276,
          "nama_wilayah": "Binjai",
          "nilai_terbaru": 4.71,
          "perubahan_terakhir": -0.04,
          "rata_rata_perubahan": -0.22
        }
      ],
      "berisiko": []
    }
  },
  "tpt": {
    "label": "Tingkat Pengangguran Terbuka (TPT)",
    "satuan": "%",
    "arah_baik": "turun",
    "ringkasan": {
      "tumbuh": 4,
      "stagnan": 24,
      "berisiko": 5
    },
    "detail": {
      "tumbuh": [
        {
          "kode_wilayah": 1222,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai_terbaru": 3.19,
          "perubahan_terakhir": -0.05,
          "rata_rata_perubahan": -0.3
        },
        {
          "kode_wilayah": 1271,
          "nama_wilayah": "Sibolga",
          "nilai_terbaru": 6.44,
          "perubahan_terakhir": -0.08,
          "rata_rata_perubahan": -0.36
        },
        {
          "kode_wilayah": 1274,
          "nama_wilayah": "Tebing Tinggi",
          "nilai_terbaru": 5.99,
          "perubahan_terakhir": -0.19,
          "rata_rata_perubahan": -0.46
        },
        {
          "kode_wilayah": 1278,
          "nama_wilayah": "Gunungsitoli",
          "nilai_terbaru": 3.29,
          "perubahan_terakhir": -0.01,
          "rata_rata_perubahan": -0.33
        }
      ],
      "stagnan": [
        {
          "kode_wilayah": 1201,
          "nama_wilayah": "Nias",
          "nilai_terbaru": 2.08,
          "perubahan_terakhir": -0.02,
          "rata_rata_perubahan": 0.09
        },
        {
          "kode_wilayah": 1203,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai_terbaru": 3.35,
          "perubahan_terakhir": -0.06,
          "rata_rata_perubahan": -0.3
        },
        {
          "kode_wilayah": 1204,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai_terbaru": 7.21,
          "perubahan_terakhir": -0.24,
          "rata_rata_perubahan": -0.06
        },
        {
          "kode_wilayah": 1205,
          "nama_wilayah": "Tapanuli Utara",
          "nilai_terbaru": 1.1,
          "perubahan_terakhir": -0.11,
          "rata_rata_perubahan": -0.1
        },
        {
          "kode_wilayah": 1206,
          "nama_wilayah": "Toba",
          "nilai_terbaru": 1.0,
          "perubahan_terakhir": -0.09,
          "rata_rata_perubahan": -0.14
        },
        {
          "kode_wilayah": 1207,
          "nama_wilayah": "Labuhan Batu",
          "nilai_terbaru": 5.53,
          "perubahan_terakhir": -0.37,
          "rata_rata_perubahan": -0.21
        },
        {
          "kode_wilayah": 1208,
          "nama_wilayah": "Asahan",
          "nilai_terbaru": 5.46,
          "perubahan_terakhir": -0.48,
          "rata_rata_perubahan": -0.08
        },
        {
          "kode_wilayah": 1209,
          "nama_wilayah": "Simalungun",
          "nilai_terbaru": 4.48,
          "perubahan_terakhir": -0.69,
          "rata_rata_perubahan": -0.15
        },
        {
          "kode_wilayah": 1210,
          "nama_wilayah": "Dairi",
          "nilai_terbaru": 1.21,
          "perubahan_terakhir": -0.22,
          "rata_rata_perubahan": -0.03
        },
        {
          "kode_wilayah": 1211,
          "nama_wilayah": "Karo",
          "nilai_terbaru": 1.93,
          "perubahan_terakhir": -0.47,
          "rata_rata_perubahan": 0.06
        },
        {
          "kode_wilayah": 1215,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai_terbaru": 0.72,
          "perubahan_terakhir": -0.2,
          "rata_rata_perubahan": 0.04
        },
        {
          "kode_wilayah": 1216,
          "nama_wilayah": "Pakpak Bharat",
          "nilai_terbaru": 0.91,
          "perubahan_terakhir": -0.06,
          "rata_rata_perubahan": 0.04
        },
        {
          "kode_wilayah": 1217,
          "nama_wilayah": "Samosir",
          "nilai_terbaru": 0.87,
          "perubahan_terakhir": -0.02,
          "rata_rata_perubahan": -0.05
        },
        {
          "kode_wilayah": 1218,
          "nama_wilayah": "Serdang Bedagai",
          "nilai_terbaru": 4.31,
          "perubahan_terakhir": -0.57,
          "rata_rata_perubahan": -0.21
        },
        {
          "kode_wilayah": 1219,
          "nama_wilayah": "Batu Bara",
          "nilai_terbaru": 5.44,
          "perubahan_terakhir": -0.31,
          "rata_rata_perubahan": 0.03
        },
        {
          "kode_wilayah": 1220,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai_terbaru": 3.73,
          "perubahan_terakhir": -0.26,
          "rata_rata_perubahan": 0.04
        },
        {
          "kode_wilayah": 1221,
          "nama_wilayah": "Padang Lawas",
          "nilai_terbaru": 5.03,
          "perubahan_terakhir": -0.44,
          "rata_rata_perubahan": 0.07
        },
        {
          "kode_wilayah": 1223,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai_terbaru": 4.21,
          "perubahan_terakhir": -0.39,
          "rata_rata_perubahan": -0.27
        },
        {
          "kode_wilayah": 1224,
          "nama_wilayah": "Nias Utara",
          "nilai_terbaru": 2.4,
          "perubahan_terakhir": -0.42,
          "rata_rata_perubahan": -0.04
        },
        {
          "kode_wilayah": 1225,
          "nama_wilayah": "Nias Barat",
          "nilai_terbaru": 0.97,
          "perubahan_terakhir": -0.03,
          "rata_rata_perubahan": -0.03
        },
        {
          "kode_wilayah": 1272,
          "nama_wilayah": "Tanjung Balai",
          "nilai_terbaru": 3.81,
          "perubahan_terakhir": -0.27,
          "rata_rata_perubahan": -0.21
        },
        {
          "kode_wilayah": 1273,
          "nama_wilayah": "Pematang Siantar",
          "nilai_terbaru": 7.74,
          "perubahan_terakhir": -0.26,
          "rata_rata_perubahan": -0.16
        },
        {
          "kode_wilayah": 1275,
          "nama_wilayah": "Medan",
          "nilai_terbaru": 7.99,
          "perubahan_terakhir": -0.14,
          "rata_rata_perubahan": -0.21
        },
        {
          "kode_wilayah": 1276,
          "nama_wilayah": "Binjai",
          "nilai_terbaru": 5.37,
          "perubahan_terakhir": -0.07,
          "rata_rata_perubahan": -0.09
        }
      ],
      "berisiko": [
        {
          "kode_wilayah": 1202,
          "nama_wilayah": "Mandailing Natal",
          "nilai_terbaru": 7.18,
          "perubahan_terakhir": -0.04,
          "rata_rata_perubahan": 0.13
        },
        {
          "kode_wilayah": 1212,
          "nama_wilayah": "Deli Serdang",
          "nilai_terbaru": 7.69,
          "perubahan_terakhir": -0.33,
          "rata_rata_perubahan": 0.14
        },
        {
          "kode_wilayah": 1213,
          "nama_wilayah": "Langkat",
          "nilai_terbaru": 5.85,
          "perubahan_terakhir": -0.23,
          "rata_rata_perubahan": 0.24
        },
        {
          "kode_wilayah": 1214,
          "nama_wilayah": "Nias Selatan",
          "nilai_terbaru": 2.98,
          "perubahan_terakhir": -0.05,
          "rata_rata_perubahan": 0.18
        },
        {
          "kode_wilayah": 1277,
          "nama_wilayah": "Padangsidimpuan",
          "nilai_terbaru": 7.0,
          "perubahan_terakhir": -0.17,
          "rata_rata_perubahan": 0.34
        }
      ]
    }
  },
  "tpak": {
    "label": "Tingkat Partisipasi Angkatan Kerja (TPAK)",
    "satuan": "%",
    "arah_baik": "naik",
    "ringkasan": {
      "tumbuh": 15,
      "stagnan": 5,
      "berisiko": 13
    },
    "detail": {
      "tumbuh": [
        {
          "kode_wilayah": 1204,
          "nama_wilayah": "Tapanuli Tengah",
          "nilai_terbaru": 77.51,
          "perubahan_terakhir": 1.79,
          "rata_rata_perubahan": 1.34
        },
        {
          "kode_wilayah": 1207,
          "nama_wilayah": "Labuhan Batu",
          "nilai_terbaru": 66.21,
          "perubahan_terakhir": 0.75,
          "rata_rata_perubahan": 1.38
        },
        {
          "kode_wilayah": 1208,
          "nama_wilayah": "Asahan",
          "nilai_terbaru": 69.12,
          "perubahan_terakhir": 1.48,
          "rata_rata_perubahan": 0.87
        },
        {
          "kode_wilayah": 1209,
          "nama_wilayah": "Simalungun",
          "nilai_terbaru": 74.52,
          "perubahan_terakhir": 3.21,
          "rata_rata_perubahan": 0.89
        },
        {
          "kode_wilayah": 1211,
          "nama_wilayah": "Karo",
          "nilai_terbaru": 86.04,
          "perubahan_terakhir": 1.91,
          "rata_rata_perubahan": 1.25
        },
        {
          "kode_wilayah": 1212,
          "nama_wilayah": "Deli Serdang",
          "nilai_terbaru": 70.13,
          "perubahan_terakhir": 2.56,
          "rata_rata_perubahan": 0.82
        },
        {
          "kode_wilayah": 1215,
          "nama_wilayah": "Humbang Hasundutan",
          "nilai_terbaru": 87.0,
          "perubahan_terakhir": 0.48,
          "rata_rata_perubahan": 0.33
        },
        {
          "kode_wilayah": 1218,
          "nama_wilayah": "Serdang Bedagai",
          "nilai_terbaru": 72.88,
          "perubahan_terakhir": 5.13,
          "rata_rata_perubahan": 0.97
        },
        {
          "kode_wilayah": 1221,
          "nama_wilayah": "Padang Lawas",
          "nilai_terbaru": 78.89,
          "perubahan_terakhir": 1.37,
          "rata_rata_perubahan": 1.29
        },
        {
          "kode_wilayah": 1223,
          "nama_wilayah": "Labuhan Batu Utara",
          "nilai_terbaru": 73.4,
          "perubahan_terakhir": 8.53,
          "rata_rata_perubahan": 1.46
        },
        {
          "kode_wilayah": 1272,
          "nama_wilayah": "Tanjung Balai",
          "nilai_terbaru": 73.02,
          "perubahan_terakhir": 3.45,
          "rata_rata_perubahan": 0.61
        },
        {
          "kode_wilayah": 1273,
          "nama_wilayah": "Pematang Siantar",
          "nilai_terbaru": 73.73,
          "perubahan_terakhir": 1.91,
          "rata_rata_perubahan": 1.05
        },
        {
          "kode_wilayah": 1274,
          "nama_wilayah": "Tebing Tinggi",
          "nilai_terbaru": 71.77,
          "perubahan_terakhir": 5.29,
          "rata_rata_perubahan": 1.23
        },
        {
          "kode_wilayah": 1276,
          "nama_wilayah": "Binjai",
          "nilai_terbaru": 64.86,
          "perubahan_terakhir": 0.64,
          "rata_rata_perubahan": 0.6
        },
        {
          "kode_wilayah": 1278,
          "nama_wilayah": "Gunungsitoli",
          "nilai_terbaru": 71.14,
          "perubahan_terakhir": 0.02,
          "rata_rata_perubahan": 0.39
        }
      ],
      "stagnan": [
        {
          "kode_wilayah": 1214,
          "nama_wilayah": "Nias Selatan",
          "nilai_terbaru": 78.78,
          "perubahan_terakhir": -0.05,
          "rata_rata_perubahan": 0.26
        },
        {
          "kode_wilayah": 1216,
          "nama_wilayah": "Pakpak Bharat",
          "nilai_terbaru": 87.28,
          "perubahan_terakhir": 1.85,
          "rata_rata_perubahan": 0.06
        },
        {
          "kode_wilayah": 1220,
          "nama_wilayah": "Padang Lawas Utara",
          "nilai_terbaru": 76.19,
          "perubahan_terakhir": 3.18,
          "rata_rata_perubahan": 0.14
        },
        {
          "kode_wilayah": 1225,
          "nama_wilayah": "Nias Barat",
          "nilai_terbaru": 82.6,
          "perubahan_terakhir": 1.42,
          "rata_rata_perubahan": 0.25
        },
        {
          "kode_wilayah": 1277,
          "nama_wilayah": "Padangsidimpuan",
          "nilai_terbaru": 69.78,
          "perubahan_terakhir": 1.25,
          "rata_rata_perubahan": 0.21
        }
      ],
      "berisiko": [
        {
          "kode_wilayah": 1201,
          "nama_wilayah": "Nias",
          "nilai_terbaru": 77.37,
          "perubahan_terakhir": -5.08,
          "rata_rata_perubahan": -0.07
        },
        {
          "kode_wilayah": 1202,
          "nama_wilayah": "Mandailing Natal",
          "nilai_terbaru": 71.49,
          "perubahan_terakhir": 7.07,
          "rata_rata_perubahan": -0.19
        },
        {
          "kode_wilayah": 1203,
          "nama_wilayah": "Tapanuli Selatan",
          "nilai_terbaru": 75.35,
          "perubahan_terakhir": -0.33,
          "rata_rata_perubahan": -0.01
        },
        {
          "kode_wilayah": 1205,
          "nama_wilayah": "Tapanuli Utara",
          "nilai_terbaru": 82.91,
          "perubahan_terakhir": -0.78,
          "rata_rata_perubahan": 0.17
        },
        {
          "kode_wilayah": 1206,
          "nama_wilayah": "Toba",
          "nilai_terbaru": 78.31,
          "perubahan_terakhir": -4.26,
          "rata_rata_perubahan": 0.15
        },
        {
          "kode_wilayah": 1210,
          "nama_wilayah": "Dairi",
          "nilai_terbaru": 83.24,
          "perubahan_terakhir": -0.56,
          "rata_rata_perubahan": 0.02
        },
        {
          "kode_wilayah": 1213,
          "nama_wilayah": "Langkat",
          "nilai_terbaru": 70.81,
          "perubahan_terakhir": -5.49,
          "rata_rata_perubahan": 0.66
        },
        {
          "kode_wilayah": 1217,
          "nama_wilayah": "Samosir",
          "nilai_terbaru": 84.8,
          "perubahan_terakhir": -0.79,
          "rata_rata_perubahan": -0.04
        },
        {
          "kode_wilayah": 1219,
          "nama_wilayah": "Batu Bara",
          "nilai_terbaru": 70.31,
          "perubahan_terakhir": -1.7,
          "rata_rata_perubahan": 0.78
        },
        {
          "kode_wilayah": 1222,
          "nama_wilayah": "Labuhan Batu Selatan",
          "nilai_terbaru": 69.62,
          "perubahan_terakhir": -2.3,
          "rata_rata_perubahan": 0.68
        },
        {
          "kode_wilayah": 1224,
          "nama_wilayah": "Nias Utara",
          "nilai_terbaru": 78.91,
          "perubahan_terakhir": -0.79,
          "rata_rata_perubahan": 0.93
        },
        {
          "kode_wilayah": 1271,
          "nama_wilayah": "Sibolga",
          "nilai_terbaru": 69.1,
          "perubahan_terakhir": -1.73,
          "rata_rata_perubahan": 0.07
        },
        {
          "kode_wilayah": 1275,
          "nama_wilayah": "Medan",
          "nilai_terbaru": 65.66,
          "perubahan_terakhir": -0.78,
          "rata_rata_perubahan": 0.45
        }
      ]
    }
  }
};

export const DEFAULT_PREDIKSI_STUDIO_DATA = {
  "split_strategy": "Time-Based Split (Train 2017-2023 / Test 2024-2025)",
  "train_ratio": 0.8,
  "test_ratio": 0.2,
  "total_samples": 330,
  "train_samples": 264,
  "test_samples": 66,
  "models_comparison": [
    {
      "algorithm": "Random Forest (Regularized)",
      "train_accuracy": 0.8447,
      "accuracy": 0.7879,
      "train_test_gap": 0.0568,
      "cv_score": 0.7818,
      "macro_f1": 0.7779,
      "recall_berisiko_melambat": 0.7308,
      "target_accuracy_achieved": false,
      "target_f1_achieved": true,
      "target_recall_achieved": true,
      "confusion_matrix": {
        "labels": [
          "Berisiko Melambat",
          "Tumbuh Resilien"
        ],
        "matrix": [
          [
            19,
            7
          ],
          [
            7,
            33
          ]
        ]
      },
      "per_class_metrics": {
        "Berisiko Melambat": {
          "precision": 0.731,
          "recall": 0.731,
          "f1_score": 0.731,
          "support": 26
        },
        "Tumbuh Resilien": {
          "precision": 0.825,
          "recall": 0.825,
          "f1_score": 0.825,
          "support": 40
        }
      }
    },
    {
      "algorithm": "HistGradientBoosting (Regularized)",
      "train_accuracy": 0.8523,
      "accuracy": 0.7576,
      "train_test_gap": 0.0947,
      "cv_score": 0.7606,
      "macro_f1": 0.7462,
      "recall_berisiko_melambat": 0.6923,
      "target_accuracy_achieved": false,
      "target_f1_achieved": true,
      "target_recall_achieved": false,
      "confusion_matrix": {
        "labels": [
          "Berisiko Melambat",
          "Tumbuh Resilien"
        ],
        "matrix": [
          [
            18,
            8
          ],
          [
            8,
            32
          ]
        ]
      },
      "per_class_metrics": {
        "Berisiko Melambat": {
          "precision": 0.692,
          "recall": 0.692,
          "f1_score": 0.692,
          "support": 26
        },
        "Tumbuh Resilien": {
          "precision": 0.8,
          "recall": 0.8,
          "f1_score": 0.8,
          "support": 40
        }
      }
    },
    {
      "algorithm": "Logistic Regression (Baseline)",
      "train_accuracy": 0.7841,
      "accuracy": 0.5909,
      "train_test_gap": 0.1932,
      "cv_score": 0.7606,
      "macro_f1": 0.5792,
      "recall_berisiko_melambat": 0.9615,
      "target_accuracy_achieved": false,
      "target_f1_achieved": false,
      "target_recall_achieved": true,
      "confusion_matrix": {
        "labels": [
          "Berisiko Melambat",
          "Tumbuh Resilien"
        ],
        "matrix": [
          [
            25,
            1
          ],
          [
            26,
            14
          ]
        ]
      },
      "per_class_metrics": {
        "Berisiko Melambat": {
          "precision": 0.49,
          "recall": 0.962,
          "f1_score": 0.649,
          "support": 26
        },
        "Tumbuh Resilien": {
          "precision": 0.933,
          "recall": 0.35,
          "f1_score": 0.509,
          "support": 40
        }
      }
    },
    {
      "algorithm": "Soft Voting Ensemble (RF+HGB+LR)",
      "train_accuracy": 0.822,
      "accuracy": 0.697,
      "train_test_gap": 0.125,
      "cv_score": 0.7727,
      "macro_f1": 0.697,
      "recall_berisiko_melambat": 0.8846,
      "target_accuracy_achieved": false,
      "target_f1_achieved": false,
      "target_recall_achieved": true,
      "confusion_matrix": {
        "labels": [
          "Berisiko Melambat",
          "Tumbuh Resilien"
        ],
        "matrix": [
          [
            23,
            3
          ],
          [
            17,
            23
          ]
        ]
      },
      "per_class_metrics": {
        "Berisiko Melambat": {
          "precision": 0.575,
          "recall": 0.885,
          "f1_score": 0.697,
          "support": 26
        },
        "Tumbuh Resilien": {
          "precision": 0.885,
          "recall": 0.575,
          "f1_score": 0.697,
          "support": 40
        }
      }
    }
  ],
  "log_loss_gd_optimization": {
    "algorithm": "Gradient Descent + Armijo Backtracking (Log-Loss NLL)",
    "train_accuracy": 0.7538,
    "test_accuracy": 0.7727,
    "train_test_gap": -0.0189,
    "macro_f1": 0.7662,
    "recall_berisiko_melambat": 0.7692,
    "iterations": 140,
    "converged": true,
    "total_backtracks": 0,
    "final_log_loss": 0.517857,
    "final_grad_norm": 1e-05,
    "loss_history": [
      0.693147,
      0.530954,
      0.524081,
      0.521011,
      0.519491,
      0.518715,
      0.518311,
      0.518099,
      0.517986,
      0.517926,
      0.517894,
      0.517877,
      0.517868,
      0.517863,
      0.51786,
      0.517859,
      0.517858,
      0.517858,
      0.517857,
      0.517857,
      0.517857,
      0.517857,
      0.517857,
      0.517857,
      0.517857,
      0.517857,
      0.517857,
      0.517857
    ]
  },
  "best_model": {
    "name": "Random Forest (Regularized)",
    "reason": "Generalisasi sehat tanpa overfitting: Train 84.5% vs Test 78.8% (gap +5.7 pp), Recall risiko 73.1%, Macro-F1 0.778.",
    "feature_importance": [
      {
        "feature": "pertumbuhan_lag1",
        "importance": 0.2592
      },
      {
        "feature": "pertumbuhan_tersier_lag1",
        "importance": 0.2173
      },
      {
        "feature": "pertumbuhan_primer_lag1",
        "importance": 0.1687
      },
      {
        "feature": "rel_lpe",
        "importance": 0.0781
      },
      {
        "feature": "ipm_lf",
        "importance": 0.0655
      },
      {
        "feature": "kemiskinan",
        "importance": 0.0428
      },
      {
        "feature": "rel_pov",
        "importance": 0.0331
      },
      {
        "feature": "ipm_kemiskinan_ratio",
        "importance": 0.0269
      },
      {
        "feature": "tpt",
        "importance": 0.0237
      },
      {
        "feature": "rel_ipm",
        "importance": 0.0228
      },
      {
        "feature": "pdrb_perkapita_log",
        "importance": 0.0209
      },
      {
        "feature": "tpak",
        "importance": 0.0146
      },
      {
        "feature": "share_primer_persen",
        "importance": 0.0102
      },
      {
        "feature": "pdrb_log",
        "importance": 0.0088
      },
      {
        "feature": "share_tersier_persen",
        "importance": 0.0074
      },
      {
        "feature": "high_poverty_zone",
        "importance": 0.0
      }
    ]
  }
};

export const DEFAULT_PREDIKSI_2026_DATA = {
  "tahun_prediksi": 2026,
  "model": "wma3 (Walk-Forward MAE 1.518 pp)",
  "statistik": {
    "rata_rata": 4.36,
    "median": 4.59,
    "minimum": 3.03,
    "maksimum": 5.26
  },
  "data": [
    {
      "kode_wilayah": 1216,
      "nama_wilayah": "Pakpak Bharat",
      "prediksi_pertumbuhan": 5.26,
      "prediksi_ols_2026": 4.03,
      "prediksi_wma3_2026": 5.26,
      "pertumbuhan_acuan_2025": 5.47,
      "skor_risiko": 11.8,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.324,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 58.5,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": -0.21
    },
    {
      "kode_wilayah": 1275,
      "nama_wilayah": "Medan",
      "prediksi_pertumbuhan": 5.08,
      "prediksi_ols_2026": 3.81,
      "prediksi_wma3_2026": 5.08,
      "pertumbuhan_acuan_2025": 5.1,
      "skor_risiko": 23.3,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.387,
      "kategori_klaster": "Klaster 1: Aglomerasi Industri & Output Tinggi",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 26.5,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": -0.02
    },
    {
      "kode_wilayah": 1218,
      "nama_wilayah": "Serdang Bedagai",
      "prediksi_pertumbuhan": 5.04,
      "prediksi_ols_2026": 4.22,
      "prediksi_wma3_2026": 5.04,
      "pertumbuhan_acuan_2025": 5.07,
      "skor_risiko": 17.0,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.275,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 45.2,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": -0.03
    },
    {
      "kode_wilayah": 1212,
      "nama_wilayah": "Deli Serdang",
      "prediksi_pertumbuhan": 4.95,
      "prediksi_ols_2026": 4.06,
      "prediksi_wma3_2026": 4.95,
      "pertumbuhan_acuan_2025": 4.55,
      "skor_risiko": 19.1,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.44,
      "kategori_klaster": "Klaster 1: Aglomerasi Industri & Output Tinggi",
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 28.5,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.4
    },
    {
      "kode_wilayah": 1277,
      "nama_wilayah": "Padangsidimpuan",
      "prediksi_pertumbuhan": 4.93,
      "prediksi_ols_2026": 4.1,
      "prediksi_wma3_2026": 4.93,
      "pertumbuhan_acuan_2025": 4.82,
      "skor_risiko": 21.6,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.307,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 24.1,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.11
    },
    {
      "kode_wilayah": 1209,
      "nama_wilayah": "Simalungun",
      "prediksi_pertumbuhan": 4.84,
      "prediksi_ols_2026": 4.26,
      "prediksi_wma3_2026": 4.84,
      "pertumbuhan_acuan_2025": 4.73,
      "skor_risiko": 20.7,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.296,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 58.6,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.11
    },
    {
      "kode_wilayah": 1272,
      "nama_wilayah": "Tanjung Balai",
      "prediksi_pertumbuhan": 4.83,
      "prediksi_ols_2026": 3.64,
      "prediksi_wma3_2026": 4.83,
      "pertumbuhan_acuan_2025": 4.76,
      "skor_risiko": 24.8,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.521,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 24.2,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.07
    },
    {
      "kode_wilayah": 1222,
      "nama_wilayah": "Labuhan Batu Selatan",
      "prediksi_pertumbuhan": 4.8,
      "prediksi_ols_2026": 4.27,
      "prediksi_wma3_2026": 4.8,
      "pertumbuhan_acuan_2025": 4.7,
      "skor_risiko": 19.2,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.329,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 38.7,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.1
    },
    {
      "kode_wilayah": 1210,
      "nama_wilayah": "Dairi",
      "prediksi_pertumbuhan": 4.76,
      "prediksi_ols_2026": 3.86,
      "prediksi_wma3_2026": 4.76,
      "pertumbuhan_acuan_2025": 4.52,
      "skor_risiko": 17.0,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.378,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.5,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.24
    },
    {
      "kode_wilayah": 1203,
      "nama_wilayah": "Tapanuli Selatan",
      "prediksi_pertumbuhan": 4.75,
      "prediksi_ols_2026": 4.17,
      "prediksi_wma3_2026": 4.75,
      "pertumbuhan_acuan_2025": 4.39,
      "skor_risiko": 19.3,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.291,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 47.5,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.36
    },
    {
      "kode_wilayah": 1205,
      "nama_wilayah": "Tapanuli Utara",
      "prediksi_pertumbuhan": 4.67,
      "prediksi_ols_2026": 4.44,
      "prediksi_wma3_2026": 4.67,
      "pertumbuhan_acuan_2025": 4.58,
      "skor_risiko": 18.8,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.386,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.7,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.09
    },
    {
      "kode_wilayah": 1208,
      "nama_wilayah": "Asahan",
      "prediksi_pertumbuhan": 4.67,
      "prediksi_ols_2026": 3.91,
      "prediksi_wma3_2026": 4.67,
      "pertumbuhan_acuan_2025": 4.6,
      "skor_risiko": 24.9,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.296,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 45.1,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.07
    },
    {
      "kode_wilayah": 1202,
      "nama_wilayah": "Mandailing Natal",
      "prediksi_pertumbuhan": 4.62,
      "prediksi_ols_2026": 3.47,
      "prediksi_wma3_2026": 4.62,
      "pertumbuhan_acuan_2025": 4.38,
      "skor_risiko": 29.2,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.331,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 49.7,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.24
    },
    {
      "kode_wilayah": 1220,
      "nama_wilayah": "Padang Lawas Utara",
      "prediksi_pertumbuhan": 4.62,
      "prediksi_ols_2026": 3.72,
      "prediksi_wma3_2026": 4.62,
      "pertumbuhan_acuan_2025": 4.27,
      "skor_risiko": 24.2,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.407,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 46.4,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.35
    },
    {
      "kode_wilayah": 1221,
      "nama_wilayah": "Padang Lawas",
      "prediksi_pertumbuhan": 4.62,
      "prediksi_ols_2026": 3.86,
      "prediksi_wma3_2026": 4.62,
      "pertumbuhan_acuan_2025": 4.19,
      "skor_risiko": 25.2,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.373,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 54.3,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.43
    },
    {
      "kode_wilayah": 1207,
      "nama_wilayah": "Labuhan Batu",
      "prediksi_pertumbuhan": 4.61,
      "prediksi_ols_2026": 4.16,
      "prediksi_wma3_2026": 4.61,
      "pertumbuhan_acuan_2025": 4.18,
      "skor_risiko": 26.1,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.515,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 30.8,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.43
    },
    {
      "kode_wilayah": 1276,
      "nama_wilayah": "Binjai",
      "prediksi_pertumbuhan": 4.59,
      "prediksi_ols_2026": 3.44,
      "prediksi_wma3_2026": 4.59,
      "pertumbuhan_acuan_2025": 4.5,
      "skor_risiko": 22.7,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.357,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 32.1,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.09
    },
    {
      "kode_wilayah": 1217,
      "nama_wilayah": "Samosir",
      "prediksi_pertumbuhan": 4.58,
      "prediksi_ols_2026": 3.74,
      "prediksi_wma3_2026": 4.58,
      "pertumbuhan_acuan_2025": 4.14,
      "skor_risiko": 24.0,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.584,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 49.4,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.44
    },
    {
      "kode_wilayah": 1213,
      "nama_wilayah": "Langkat",
      "prediksi_pertumbuhan": 4.53,
      "prediksi_ols_2026": 3.9,
      "prediksi_wma3_2026": 4.53,
      "pertumbuhan_acuan_2025": 4.1,
      "skor_risiko": 29.1,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.431,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.9,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.43
    },
    {
      "kode_wilayah": 1206,
      "nama_wilayah": "Toba",
      "prediksi_pertumbuhan": 4.48,
      "prediksi_ols_2026": 3.85,
      "prediksi_wma3_2026": 4.48,
      "pertumbuhan_acuan_2025": 4.1,
      "skor_risiko": 21.0,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.411,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 30.7,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.38
    },
    {
      "kode_wilayah": 1211,
      "nama_wilayah": "Karo",
      "prediksi_pertumbuhan": 4.37,
      "prediksi_ols_2026": 3.51,
      "prediksi_wma3_2026": 4.37,
      "pertumbuhan_acuan_2025": 4.23,
      "skor_risiko": 23.2,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.488,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 53.4,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.14
    },
    {
      "kode_wilayah": 1273,
      "nama_wilayah": "Pematang Siantar",
      "prediksi_pertumbuhan": 4.29,
      "prediksi_ols_2026": 3.15,
      "prediksi_wma3_2026": 4.29,
      "pertumbuhan_acuan_2025": 4.09,
      "skor_risiko": 32.5,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.408,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 29.9,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.2
    },
    {
      "kode_wilayah": 1223,
      "nama_wilayah": "Labuhan Batu Utara",
      "prediksi_pertumbuhan": 4.28,
      "prediksi_ols_2026": 3.72,
      "prediksi_wma3_2026": 4.28,
      "pertumbuhan_acuan_2025": 4.14,
      "skor_risiko": 30.1,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.467,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 42.2,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.14
    },
    {
      "kode_wilayah": 1215,
      "nama_wilayah": "Humbang Hasundutan",
      "prediksi_pertumbuhan": 4.23,
      "prediksi_ols_2026": 3.38,
      "prediksi_wma3_2026": 4.23,
      "pertumbuhan_acuan_2025": 3.8,
      "skor_risiko": 24.8,
      "kategori_risiko": "Rendah",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.431,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 43.3,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.43
    },
    {
      "kode_wilayah": 1201,
      "nama_wilayah": "Nias",
      "prediksi_pertumbuhan": 3.75,
      "prediksi_ols_2026": 2.79,
      "prediksi_wma3_2026": 3.75,
      "pertumbuhan_acuan_2025": 3.63,
      "skor_risiko": 42.3,
      "kategori_risiko": "Sedang",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.464,
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 50.6,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.12
    },
    {
      "kode_wilayah": 1219,
      "nama_wilayah": "Batu Bara",
      "prediksi_pertumbuhan": 3.75,
      "prediksi_ols_2026": 3.2,
      "prediksi_wma3_2026": 3.75,
      "pertumbuhan_acuan_2025": 3.39,
      "skor_risiko": 41.6,
      "kategori_risiko": "Sedang",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.64,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 44.7,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.36
    },
    {
      "kode_wilayah": 1204,
      "nama_wilayah": "Tapanuli Tengah",
      "prediksi_pertumbuhan": 3.71,
      "prediksi_ols_2026": 2.87,
      "prediksi_wma3_2026": 3.71,
      "pertumbuhan_acuan_2025": 3.25,
      "skor_risiko": 46.0,
      "kategori_risiko": "Sedang",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.576,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 48.7,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.46
    },
    {
      "kode_wilayah": 1278,
      "nama_wilayah": "Gunungsitoli",
      "prediksi_pertumbuhan": 3.61,
      "prediksi_ols_2026": 2.17,
      "prediksi_wma3_2026": 3.61,
      "pertumbuhan_acuan_2025": 3.43,
      "skor_risiko": 45.2,
      "kategori_risiko": "Sedang",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.629,
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 30.5,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.18
    },
    {
      "kode_wilayah": 1224,
      "nama_wilayah": "Nias Utara",
      "prediksi_pertumbuhan": 3.54,
      "prediksi_ols_2026": 2.76,
      "prediksi_wma3_2026": 3.54,
      "pertumbuhan_acuan_2025": 3.4,
      "skor_risiko": 46.8,
      "kategori_risiko": "Sedang",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.595,
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 54.7,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.14
    },
    {
      "kode_wilayah": 1271,
      "nama_wilayah": "Sibolga",
      "prediksi_pertumbuhan": 3.52,
      "prediksi_ols_2026": 2.58,
      "prediksi_wma3_2026": 3.52,
      "pertumbuhan_acuan_2025": 3.03,
      "skor_risiko": 46.5,
      "kategori_risiko": "Sedang",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.652,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 28.8,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.49
    },
    {
      "kode_wilayah": 1214,
      "nama_wilayah": "Nias Selatan",
      "prediksi_pertumbuhan": 3.4,
      "prediksi_ols_2026": 2.56,
      "prediksi_wma3_2026": 3.4,
      "pertumbuhan_acuan_2025": 3.04,
      "skor_risiko": 49.7,
      "kategori_risiko": "Sedang",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.679,
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 46.5,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.36
    },
    {
      "kode_wilayah": 1274,
      "nama_wilayah": "Tebing Tinggi",
      "prediksi_pertumbuhan": 3.32,
      "prediksi_ols_2026": 2.45,
      "prediksi_wma3_2026": 3.32,
      "pertumbuhan_acuan_2025": 3.07,
      "skor_risiko": 46.7,
      "kategori_risiko": "Sedang",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.648,
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah",
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 25.7,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.25
    },
    {
      "kode_wilayah": 1225,
      "nama_wilayah": "Nias Barat",
      "prediksi_pertumbuhan": 3.03,
      "prediksi_ols_2026": 2.27,
      "prediksi_wma3_2026": 3.03,
      "pertumbuhan_acuan_2025": 2.23,
      "skor_risiko": 51.8,
      "kategori_risiko": "Sedang",
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.862,
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi",
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 57.2,
      "model_prediksi": "wma3 (Walk-Forward MAE 1.518 pp)",
      "selisih": 0.8
    }
  ]
};

export const DEFAULT_TREN_PERTUMBUHAN = {
  "indikator": "pertumbuhan",
  "label": "Pertumbuhan Ekonomi",
  "satuan": "%",
  "yoy_unit": "pp",
  "arah_baik": "naik",
  "provinsi_trend": {
    "nama_wilayah": "Rata-rata Provinsi Sumatera Utara",
    "tingkat_wilayah": "Provinsi",
    "indikator": "pertumbuhan",
    "label": "Pertumbuhan Ekonomi",
    "satuan": "%",
    "yoy_unit": "pp",
    "data": [
      {
        "tahun": 2016,
        "nilai": 5.24
      },
      {
        "tahun": 2017,
        "nilai": 5.16
      },
      {
        "tahun": 2018,
        "nilai": 5.22
      },
      {
        "tahun": 2019,
        "nilai": 5.22
      },
      {
        "tahun": 2020,
        "nilai": -0.13
      },
      {
        "tahun": 2021,
        "nilai": 2.73
      },
      {
        "tahun": 2022,
        "nilai": 4.18
      },
      {
        "tahun": 2023,
        "nilai": 4.65
      },
      {
        "tahun": 2024,
        "nilai": 4.59
      },
      {
        "tahun": 2025,
        "nilai": 4.12
      }
    ],
    "yoy_data": [
      {
        "tahun": 2017,
        "nilai": -0.08
      },
      {
        "tahun": 2018,
        "nilai": 0.06
      },
      {
        "tahun": 2019,
        "nilai": 0.0
      },
      {
        "tahun": 2020,
        "nilai": -5.35
      },
      {
        "tahun": 2021,
        "nilai": 2.86
      },
      {
        "tahun": 2022,
        "nilai": 1.45
      },
      {
        "tahun": 2023,
        "nilai": 0.47
      },
      {
        "tahun": 2024,
        "nilai": -0.06
      },
      {
        "tahun": 2025,
        "nilai": -0.47
      },
      {
        "tahun": 2026,
        "nilai": 0.24,
        "is_forecast": true
      }
    ],
    "fitted_data": [
      {
        "tahun": 2016,
        "nilai": 4.5
      },
      {
        "tahun": 2017,
        "nilai": 4.39
      },
      {
        "tahun": 2018,
        "nilai": 4.29
      },
      {
        "tahun": 2019,
        "nilai": 4.19
      },
      {
        "tahun": 2020,
        "nilai": 4.08
      },
      {
        "tahun": 2021,
        "nilai": 3.98
      },
      {
        "tahun": 2022,
        "nilai": 3.87
      },
      {
        "tahun": 2023,
        "nilai": 3.77
      },
      {
        "tahun": 2024,
        "nilai": 3.67
      },
      {
        "tahun": 2025,
        "nilai": 3.56
      },
      {
        "tahun": 2026,
        "nilai": 4.36
      }
    ],
    "slope": -0.104,
    "r2_score": 0.0353,
    "status_tren_ml": "Berisiko Melambat",
    "proyeksi_linear_2026": 3.53,
    "proyeksi_wma3_2026": 4.37,
    "proyeksi_dataset_2026": 4.36
  },
  "wilayah": [
    {
      "kode_wilayah": 1205,
      "nama_wilayah": "Tapanuli Utara",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 4.12
        },
        {
          "tahun": 2017,
          "nilai": 4.15
        },
        {
          "tahun": 2018,
          "nilai": 4.35
        },
        {
          "tahun": 2019,
          "nilai": 4.62
        },
        {
          "tahun": 2020,
          "nilai": 1.5
        },
        {
          "tahun": 2021,
          "nilai": 3.54
        },
        {
          "tahun": 2022,
          "nilai": 4.25
        },
        {
          "tahun": 2023,
          "nilai": 4.75
        },
        {
          "tahun": 2024,
          "nilai": 4.77
        },
        {
          "tahun": 2025,
          "nilai": 4.58
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.03
        },
        {
          "tahun": 2018,
          "nilai": 0.2
        },
        {
          "tahun": 2019,
          "nilai": 0.27
        },
        {
          "tahun": 2020,
          "nilai": -3.12
        },
        {
          "tahun": 2021,
          "nilai": 2.04
        },
        {
          "tahun": 2022,
          "nilai": 0.71
        },
        {
          "tahun": 2023,
          "nilai": 0.5
        },
        {
          "tahun": 2024,
          "nilai": 0.02
        },
        {
          "tahun": 2025,
          "nilai": -0.19
        },
        {
          "tahun": 2026,
          "nilai": 0.09,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 3.85
        },
        {
          "tahun": 2017,
          "nilai": 3.92
        },
        {
          "tahun": 2018,
          "nilai": 3.99
        },
        {
          "tahun": 2019,
          "nilai": 4.06
        },
        {
          "tahun": 2020,
          "nilai": 4.13
        },
        {
          "tahun": 2021,
          "nilai": 4.2
        },
        {
          "tahun": 2022,
          "nilai": 4.26
        },
        {
          "tahun": 2023,
          "nilai": 4.33
        },
        {
          "tahun": 2024,
          "nilai": 4.4
        },
        {
          "tahun": 2025,
          "nilai": 4.47
        },
        {
          "tahun": 2026,
          "nilai": 4.67
        }
      ],
      "slope": 0.0692,
      "intercept": -135.66,
      "r2_score": 0.0463,
      "mse": 0.8126,
      "status_tren_ml": "Stagnan",
      "arah_tren": "Meningkat",
      "rata_rata_perubahan": 0.05,
      "perubahan_terakhir": -0.19,
      "proyeksi_linear_2026": 4.44,
      "proyeksi_wma3_2026": 4.67,
      "proyeksi_dataset_2026": 4.67,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.386,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = 0.069·t + (-135.66)"
    },
    {
      "kode_wilayah": 1218,
      "nama_wilayah": "Serdang Bedagai",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.14
        },
        {
          "tahun": 2017,
          "nilai": 5.16
        },
        {
          "tahun": 2018,
          "nilai": 5.17
        },
        {
          "tahun": 2019,
          "nilai": 5.28
        },
        {
          "tahun": 2020,
          "nilai": -0.44
        },
        {
          "tahun": 2021,
          "nilai": 2.87
        },
        {
          "tahun": 2022,
          "nilai": 4.46
        },
        {
          "tahun": 2023,
          "nilai": 5.03
        },
        {
          "tahun": 2024,
          "nilai": 5.01
        },
        {
          "tahun": 2025,
          "nilai": 5.07
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.02
        },
        {
          "tahun": 2018,
          "nilai": 0.01
        },
        {
          "tahun": 2019,
          "nilai": 0.11
        },
        {
          "tahun": 2020,
          "nilai": -5.72
        },
        {
          "tahun": 2021,
          "nilai": 3.31
        },
        {
          "tahun": 2022,
          "nilai": 1.59
        },
        {
          "tahun": 2023,
          "nilai": 0.57
        },
        {
          "tahun": 2024,
          "nilai": -0.02
        },
        {
          "tahun": 2025,
          "nilai": 0.06
        },
        {
          "tahun": 2026,
          "nilai": -0.03,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.26
        },
        {
          "tahun": 2017,
          "nilai": 4.25
        },
        {
          "tahun": 2018,
          "nilai": 4.24
        },
        {
          "tahun": 2019,
          "nilai": 4.23
        },
        {
          "tahun": 2020,
          "nilai": 4.22
        },
        {
          "tahun": 2021,
          "nilai": 4.22
        },
        {
          "tahun": 2022,
          "nilai": 4.21
        },
        {
          "tahun": 2023,
          "nilai": 4.2
        },
        {
          "tahun": 2024,
          "nilai": 4.19
        },
        {
          "tahun": 2025,
          "nilai": 4.18
        },
        {
          "tahun": 2026,
          "nilai": 5.04
        }
      ],
      "slope": -0.0093,
      "intercept": 23.01,
      "r2_score": 0.0002,
      "mse": 2.9317,
      "status_tren_ml": "Stagnan",
      "arah_tren": "Stabil",
      "rata_rata_perubahan": -0.01,
      "perubahan_terakhir": 0.06,
      "proyeksi_linear_2026": 4.22,
      "proyeksi_wma3_2026": 5.04,
      "proyeksi_dataset_2026": 5.04,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.275,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.009·t + (23.01)"
    },
    {
      "kode_wilayah": 1212,
      "nama_wilayah": "Deli Serdang",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.32
        },
        {
          "tahun": 2017,
          "nilai": 5.1
        },
        {
          "tahun": 2018,
          "nilai": 5.15
        },
        {
          "tahun": 2019,
          "nilai": 5.18
        },
        {
          "tahun": 2020,
          "nilai": -1.78
        },
        {
          "tahun": 2021,
          "nilai": 2.23
        },
        {
          "tahun": 2022,
          "nilai": 4.7
        },
        {
          "tahun": 2023,
          "nilai": 5.34
        },
        {
          "tahun": 2024,
          "nilai": 5.36
        },
        {
          "tahun": 2025,
          "nilai": 4.55
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.22
        },
        {
          "tahun": 2018,
          "nilai": 0.05
        },
        {
          "tahun": 2019,
          "nilai": 0.03
        },
        {
          "tahun": 2020,
          "nilai": -6.96
        },
        {
          "tahun": 2021,
          "nilai": 4.01
        },
        {
          "tahun": 2022,
          "nilai": 2.47
        },
        {
          "tahun": 2023,
          "nilai": 0.64
        },
        {
          "tahun": 2024,
          "nilai": 0.02
        },
        {
          "tahun": 2025,
          "nilai": -0.81
        },
        {
          "tahun": 2026,
          "nilai": 0.4,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.23
        },
        {
          "tahun": 2017,
          "nilai": 4.22
        },
        {
          "tahun": 2018,
          "nilai": 4.21
        },
        {
          "tahun": 2019,
          "nilai": 4.2
        },
        {
          "tahun": 2020,
          "nilai": 4.19
        },
        {
          "tahun": 2021,
          "nilai": 4.18
        },
        {
          "tahun": 2022,
          "nilai": 4.17
        },
        {
          "tahun": 2023,
          "nilai": 4.16
        },
        {
          "tahun": 2024,
          "nilai": 4.15
        },
        {
          "tahun": 2025,
          "nilai": 4.15
        },
        {
          "tahun": 2026,
          "nilai": 4.95
        }
      ],
      "slope": -0.0096,
      "intercept": 23.59,
      "r2_score": 0.0002,
      "mse": 4.6506,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Stabil",
      "rata_rata_perubahan": -0.09,
      "perubahan_terakhir": -0.81,
      "proyeksi_linear_2026": 4.06,
      "proyeksi_wma3_2026": 4.95,
      "proyeksi_dataset_2026": 4.95,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.44,
      "sektor_dominan_nama": "Industri Pengolahan",
      "persamaan_regresi": "y = -0.01·t + (23.59)"
    },
    {
      "kode_wilayah": 1210,
      "nama_wilayah": "Dairi",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.07
        },
        {
          "tahun": 2017,
          "nilai": 4.93
        },
        {
          "tahun": 2018,
          "nilai": 5.01
        },
        {
          "tahun": 2019,
          "nilai": 4.82
        },
        {
          "tahun": 2020,
          "nilai": -0.94
        },
        {
          "tahun": 2021,
          "nilai": 2.05
        },
        {
          "tahun": 2022,
          "nilai": 4.21
        },
        {
          "tahun": 2023,
          "nilai": 5.04
        },
        {
          "tahun": 2024,
          "nilai": 4.97
        },
        {
          "tahun": 2025,
          "nilai": 4.52
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.14
        },
        {
          "tahun": 2018,
          "nilai": 0.08
        },
        {
          "tahun": 2019,
          "nilai": -0.19
        },
        {
          "tahun": 2020,
          "nilai": -5.76
        },
        {
          "tahun": 2021,
          "nilai": 2.99
        },
        {
          "tahun": 2022,
          "nilai": 2.16
        },
        {
          "tahun": 2023,
          "nilai": 0.83
        },
        {
          "tahun": 2024,
          "nilai": -0.07
        },
        {
          "tahun": 2025,
          "nilai": -0.45
        },
        {
          "tahun": 2026,
          "nilai": 0.24,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 3.99
        },
        {
          "tahun": 2017,
          "nilai": 3.97
        },
        {
          "tahun": 2018,
          "nilai": 3.95
        },
        {
          "tahun": 2019,
          "nilai": 3.93
        },
        {
          "tahun": 2020,
          "nilai": 3.9
        },
        {
          "tahun": 2021,
          "nilai": 3.88
        },
        {
          "tahun": 2022,
          "nilai": 3.86
        },
        {
          "tahun": 2023,
          "nilai": 3.84
        },
        {
          "tahun": 2024,
          "nilai": 3.82
        },
        {
          "tahun": 2025,
          "nilai": 3.8
        },
        {
          "tahun": 2026,
          "nilai": 4.76
        }
      ],
      "slope": -0.0204,
      "intercept": 45.11,
      "r2_score": 0.001,
      "mse": 3.4201,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Stabil",
      "rata_rata_perubahan": -0.06,
      "perubahan_terakhir": -0.45,
      "proyeksi_linear_2026": 3.86,
      "proyeksi_wma3_2026": 4.76,
      "proyeksi_dataset_2026": 4.76,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.378,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.02·t + (45.11)"
    },
    {
      "kode_wilayah": 1207,
      "nama_wilayah": "Labuhan Batu",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.06
        },
        {
          "tahun": 2017,
          "nilai": 5.0
        },
        {
          "tahun": 2018,
          "nilai": 5.06
        },
        {
          "tahun": 2019,
          "nilai": 5.07
        },
        {
          "tahun": 2020,
          "nilai": 0.09
        },
        {
          "tahun": 2021,
          "nilai": 3.85
        },
        {
          "tahun": 2022,
          "nilai": 4.8
        },
        {
          "tahun": 2023,
          "nilai": 5.03
        },
        {
          "tahun": 2024,
          "nilai": 5.06
        },
        {
          "tahun": 2025,
          "nilai": 4.18
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.06
        },
        {
          "tahun": 2018,
          "nilai": 0.06
        },
        {
          "tahun": 2019,
          "nilai": 0.01
        },
        {
          "tahun": 2020,
          "nilai": -4.98
        },
        {
          "tahun": 2021,
          "nilai": 3.76
        },
        {
          "tahun": 2022,
          "nilai": 0.95
        },
        {
          "tahun": 2023,
          "nilai": 0.23
        },
        {
          "tahun": 2024,
          "nilai": 0.03
        },
        {
          "tahun": 2025,
          "nilai": -0.88
        },
        {
          "tahun": 2026,
          "nilai": 0.43,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.42
        },
        {
          "tahun": 2017,
          "nilai": 4.39
        },
        {
          "tahun": 2018,
          "nilai": 4.36
        },
        {
          "tahun": 2019,
          "nilai": 4.33
        },
        {
          "tahun": 2020,
          "nilai": 4.3
        },
        {
          "tahun": 2021,
          "nilai": 4.28
        },
        {
          "tahun": 2022,
          "nilai": 4.25
        },
        {
          "tahun": 2023,
          "nilai": 4.22
        },
        {
          "tahun": 2024,
          "nilai": 4.19
        },
        {
          "tahun": 2025,
          "nilai": 4.16
        },
        {
          "tahun": 2026,
          "nilai": 4.61
        }
      ],
      "slope": -0.0285,
      "intercept": 61.87,
      "r2_score": 0.0031,
      "mse": 2.1469,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Stabil",
      "rata_rata_perubahan": -0.1,
      "perubahan_terakhir": -0.88,
      "proyeksi_linear_2026": 4.16,
      "proyeksi_wma3_2026": 4.62,
      "proyeksi_dataset_2026": 4.61,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.515,
      "sektor_dominan_nama": "Industri Pengolahan",
      "persamaan_regresi": "y = -0.029·t + (61.87)"
    },
    {
      "kode_wilayah": 1206,
      "nama_wilayah": "Toba",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 4.76
        },
        {
          "tahun": 2017,
          "nilai": 4.9
        },
        {
          "tahun": 2018,
          "nilai": 4.96
        },
        {
          "tahun": 2019,
          "nilai": 4.85
        },
        {
          "tahun": 2020,
          "nilai": -0.27
        },
        {
          "tahun": 2021,
          "nilai": 2.92
        },
        {
          "tahun": 2022,
          "nilai": 4.24
        },
        {
          "tahun": 2023,
          "nilai": 4.93
        },
        {
          "tahun": 2024,
          "nilai": 4.84
        },
        {
          "tahun": 2025,
          "nilai": 4.1
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.14
        },
        {
          "tahun": 2018,
          "nilai": 0.06
        },
        {
          "tahun": 2019,
          "nilai": -0.11
        },
        {
          "tahun": 2020,
          "nilai": -5.12
        },
        {
          "tahun": 2021,
          "nilai": 3.19
        },
        {
          "tahun": 2022,
          "nilai": 1.32
        },
        {
          "tahun": 2023,
          "nilai": 0.69
        },
        {
          "tahun": 2024,
          "nilai": -0.09
        },
        {
          "tahun": 2025,
          "nilai": -0.74
        },
        {
          "tahun": 2026,
          "nilai": 0.38,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.19
        },
        {
          "tahun": 2017,
          "nilai": 4.16
        },
        {
          "tahun": 2018,
          "nilai": 4.13
        },
        {
          "tahun": 2019,
          "nilai": 4.09
        },
        {
          "tahun": 2020,
          "nilai": 4.06
        },
        {
          "tahun": 2021,
          "nilai": 4.03
        },
        {
          "tahun": 2022,
          "nilai": 4.0
        },
        {
          "tahun": 2023,
          "nilai": 3.97
        },
        {
          "tahun": 2024,
          "nilai": 3.94
        },
        {
          "tahun": 2025,
          "nilai": 3.91
        },
        {
          "tahun": 2026,
          "nilai": 4.48
        }
      ],
      "slope": -0.0312,
      "intercept": 67.09,
      "r2_score": 0.0033,
      "mse": 2.3983,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Stabil",
      "rata_rata_perubahan": -0.07,
      "perubahan_terakhir": -0.74,
      "proyeksi_linear_2026": 3.85,
      "proyeksi_wma3_2026": 4.48,
      "proyeksi_dataset_2026": 4.48,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.411,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.031·t + (67.09)"
    },
    {
      "kode_wilayah": 1213,
      "nama_wilayah": "Langkat",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 4.98
        },
        {
          "tahun": 2017,
          "nilai": 5.05
        },
        {
          "tahun": 2018,
          "nilai": 5.02
        },
        {
          "tahun": 2019,
          "nilai": 5.07
        },
        {
          "tahun": 2020,
          "nilai": -0.86
        },
        {
          "tahun": 2021,
          "nilai": 3.08
        },
        {
          "tahun": 2022,
          "nilai": 4.69
        },
        {
          "tahun": 2023,
          "nilai": 4.93
        },
        {
          "tahun": 2024,
          "nilai": 4.98
        },
        {
          "tahun": 2025,
          "nilai": 4.1
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.07
        },
        {
          "tahun": 2018,
          "nilai": -0.03
        },
        {
          "tahun": 2019,
          "nilai": 0.05
        },
        {
          "tahun": 2020,
          "nilai": -5.93
        },
        {
          "tahun": 2021,
          "nilai": 3.94
        },
        {
          "tahun": 2022,
          "nilai": 1.61
        },
        {
          "tahun": 2023,
          "nilai": 0.24
        },
        {
          "tahun": 2024,
          "nilai": 0.05
        },
        {
          "tahun": 2025,
          "nilai": -0.88
        },
        {
          "tahun": 2026,
          "nilai": 0.43,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.32
        },
        {
          "tahun": 2017,
          "nilai": 4.29
        },
        {
          "tahun": 2018,
          "nilai": 4.25
        },
        {
          "tahun": 2019,
          "nilai": 4.21
        },
        {
          "tahun": 2020,
          "nilai": 4.18
        },
        {
          "tahun": 2021,
          "nilai": 4.14
        },
        {
          "tahun": 2022,
          "nilai": 4.1
        },
        {
          "tahun": 2023,
          "nilai": 4.07
        },
        {
          "tahun": 2024,
          "nilai": 4.03
        },
        {
          "tahun": 2025,
          "nilai": 3.99
        },
        {
          "tahun": 2026,
          "nilai": 4.53
        }
      ],
      "slope": -0.0367,
      "intercept": 78.31,
      "r2_score": 0.0036,
      "mse": 3.0806,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Stabil",
      "rata_rata_perubahan": -0.1,
      "perubahan_terakhir": -0.88,
      "proyeksi_linear_2026": 3.9,
      "proyeksi_wma3_2026": 4.53,
      "proyeksi_dataset_2026": 4.53,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.431,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.037·t + (78.31)"
    },
    {
      "kode_wilayah": 1203,
      "nama_wilayah": "Tapanuli Selatan",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.12
        },
        {
          "tahun": 2017,
          "nilai": 5.21
        },
        {
          "tahun": 2018,
          "nilai": 5.19
        },
        {
          "tahun": 2019,
          "nilai": 5.23
        },
        {
          "tahun": 2020,
          "nilai": 0.39
        },
        {
          "tahun": 2021,
          "nilai": 3.24
        },
        {
          "tahun": 2022,
          "nilai": 4.78
        },
        {
          "tahun": 2023,
          "nilai": 5.11
        },
        {
          "tahun": 2024,
          "nilai": 5.12
        },
        {
          "tahun": 2025,
          "nilai": 4.39
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.09
        },
        {
          "tahun": 2018,
          "nilai": -0.02
        },
        {
          "tahun": 2019,
          "nilai": 0.04
        },
        {
          "tahun": 2020,
          "nilai": -4.84
        },
        {
          "tahun": 2021,
          "nilai": 2.85
        },
        {
          "tahun": 2022,
          "nilai": 1.54
        },
        {
          "tahun": 2023,
          "nilai": 0.33
        },
        {
          "tahun": 2024,
          "nilai": 0.01
        },
        {
          "tahun": 2025,
          "nilai": -0.73
        },
        {
          "tahun": 2026,
          "nilai": 0.36,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.48
        },
        {
          "tahun": 2017,
          "nilai": 4.45
        },
        {
          "tahun": 2018,
          "nilai": 4.41
        },
        {
          "tahun": 2019,
          "nilai": 4.37
        },
        {
          "tahun": 2020,
          "nilai": 4.34
        },
        {
          "tahun": 2021,
          "nilai": 4.3
        },
        {
          "tahun": 2022,
          "nilai": 4.26
        },
        {
          "tahun": 2023,
          "nilai": 4.22
        },
        {
          "tahun": 2024,
          "nilai": 4.19
        },
        {
          "tahun": 2025,
          "nilai": 4.15
        },
        {
          "tahun": 2026,
          "nilai": 4.75
        }
      ],
      "slope": -0.037,
      "intercept": 79.08,
      "r2_score": 0.0054,
      "mse": 2.0963,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Stabil",
      "rata_rata_perubahan": -0.08,
      "perubahan_terakhir": -0.73,
      "proyeksi_linear_2026": 4.17,
      "proyeksi_wma3_2026": 4.75,
      "proyeksi_dataset_2026": 4.75,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.291,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.037·t + (79.08)"
    },
    {
      "kode_wilayah": 1222,
      "nama_wilayah": "Labuhan Batu Selatan",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.19
        },
        {
          "tahun": 2017,
          "nilai": 5.09
        },
        {
          "tahun": 2018,
          "nilai": 5.27
        },
        {
          "tahun": 2019,
          "nilai": 5.35
        },
        {
          "tahun": 2020,
          "nilai": 0.8
        },
        {
          "tahun": 2021,
          "nilai": 3.82
        },
        {
          "tahun": 2022,
          "nilai": 4.74
        },
        {
          "tahun": 2023,
          "nilai": 4.94
        },
        {
          "tahun": 2024,
          "nilai": 4.89
        },
        {
          "tahun": 2025,
          "nilai": 4.7
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.1
        },
        {
          "tahun": 2018,
          "nilai": 0.18
        },
        {
          "tahun": 2019,
          "nilai": 0.08
        },
        {
          "tahun": 2020,
          "nilai": -4.55
        },
        {
          "tahun": 2021,
          "nilai": 3.02
        },
        {
          "tahun": 2022,
          "nilai": 0.92
        },
        {
          "tahun": 2023,
          "nilai": 0.2
        },
        {
          "tahun": 2024,
          "nilai": -0.05
        },
        {
          "tahun": 2025,
          "nilai": -0.19
        },
        {
          "tahun": 2026,
          "nilai": 0.1,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.65
        },
        {
          "tahun": 2017,
          "nilai": 4.61
        },
        {
          "tahun": 2018,
          "nilai": 4.57
        },
        {
          "tahun": 2019,
          "nilai": 4.54
        },
        {
          "tahun": 2020,
          "nilai": 4.5
        },
        {
          "tahun": 2021,
          "nilai": 4.46
        },
        {
          "tahun": 2022,
          "nilai": 4.42
        },
        {
          "tahun": 2023,
          "nilai": 4.38
        },
        {
          "tahun": 2024,
          "nilai": 4.35
        },
        {
          "tahun": 2025,
          "nilai": 4.31
        },
        {
          "tahun": 2026,
          "nilai": 4.8
        }
      ],
      "slope": -0.038,
      "intercept": 81.26,
      "r2_score": 0.0071,
      "mse": 1.6612,
      "status_tren_ml": "Stagnan",
      "arah_tren": "Stabil",
      "rata_rata_perubahan": -0.05,
      "perubahan_terakhir": -0.19,
      "proyeksi_linear_2026": 4.27,
      "proyeksi_wma3_2026": 4.8,
      "proyeksi_dataset_2026": 4.8,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.329,
      "sektor_dominan_nama": "Industri Pengolahan",
      "persamaan_regresi": "y = -0.038·t + (81.26)"
    },
    {
      "kode_wilayah": 1277,
      "nama_wilayah": "Padangsidimpuan",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.29
        },
        {
          "tahun": 2017,
          "nilai": 5.32
        },
        {
          "tahun": 2018,
          "nilai": 5.45
        },
        {
          "tahun": 2019,
          "nilai": 5.51
        },
        {
          "tahun": 2020,
          "nilai": -0.73
        },
        {
          "tahun": 2021,
          "nilai": 2.75
        },
        {
          "tahun": 2022,
          "nilai": 4.77
        },
        {
          "tahun": 2023,
          "nilai": 5.09
        },
        {
          "tahun": 2024,
          "nilai": 5.01
        },
        {
          "tahun": 2025,
          "nilai": 4.82
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.03
        },
        {
          "tahun": 2018,
          "nilai": 0.13
        },
        {
          "tahun": 2019,
          "nilai": 0.06
        },
        {
          "tahun": 2020,
          "nilai": -6.24
        },
        {
          "tahun": 2021,
          "nilai": 3.48
        },
        {
          "tahun": 2022,
          "nilai": 2.02
        },
        {
          "tahun": 2023,
          "nilai": 0.32
        },
        {
          "tahun": 2024,
          "nilai": -0.08
        },
        {
          "tahun": 2025,
          "nilai": -0.19
        },
        {
          "tahun": 2026,
          "nilai": 0.11,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.44
        },
        {
          "tahun": 2017,
          "nilai": 4.4
        },
        {
          "tahun": 2018,
          "nilai": 4.35
        },
        {
          "tahun": 2019,
          "nilai": 4.31
        },
        {
          "tahun": 2020,
          "nilai": 4.27
        },
        {
          "tahun": 2021,
          "nilai": 4.23
        },
        {
          "tahun": 2022,
          "nilai": 4.19
        },
        {
          "tahun": 2023,
          "nilai": 4.14
        },
        {
          "tahun": 2024,
          "nilai": 4.1
        },
        {
          "tahun": 2025,
          "nilai": 4.06
        },
        {
          "tahun": 2026,
          "nilai": 4.93
        }
      ],
      "slope": -0.0421,
      "intercept": 89.31,
      "r2_score": 0.0043,
      "mse": 3.3976,
      "status_tren_ml": "Stagnan",
      "arah_tren": "Stabil",
      "rata_rata_perubahan": -0.05,
      "perubahan_terakhir": -0.19,
      "proyeksi_linear_2026": 4.1,
      "proyeksi_wma3_2026": 4.93,
      "proyeksi_dataset_2026": 4.93,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.307,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "persamaan_regresi": "y = -0.042·t + (89.31)"
    },
    {
      "kode_wilayah": 1209,
      "nama_wilayah": "Simalungun",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.4
        },
        {
          "tahun": 2017,
          "nilai": 5.13
        },
        {
          "tahun": 2018,
          "nilai": 5.18
        },
        {
          "tahun": 2019,
          "nilai": 5.2
        },
        {
          "tahun": 2020,
          "nilai": 1.01
        },
        {
          "tahun": 2021,
          "nilai": 3.7
        },
        {
          "tahun": 2022,
          "nilai": 4.68
        },
        {
          "tahun": 2023,
          "nilai": 5.07
        },
        {
          "tahun": 2024,
          "nilai": 4.89
        },
        {
          "tahun": 2025,
          "nilai": 4.73
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.27
        },
        {
          "tahun": 2018,
          "nilai": 0.05
        },
        {
          "tahun": 2019,
          "nilai": 0.02
        },
        {
          "tahun": 2020,
          "nilai": -4.19
        },
        {
          "tahun": 2021,
          "nilai": 2.69
        },
        {
          "tahun": 2022,
          "nilai": 0.98
        },
        {
          "tahun": 2023,
          "nilai": 0.39
        },
        {
          "tahun": 2024,
          "nilai": -0.18
        },
        {
          "tahun": 2025,
          "nilai": -0.16
        },
        {
          "tahun": 2026,
          "nilai": 0.11,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.72
        },
        {
          "tahun": 2017,
          "nilai": 4.67
        },
        {
          "tahun": 2018,
          "nilai": 4.63
        },
        {
          "tahun": 2019,
          "nilai": 4.59
        },
        {
          "tahun": 2020,
          "nilai": 4.55
        },
        {
          "tahun": 2021,
          "nilai": 4.5
        },
        {
          "tahun": 2022,
          "nilai": 4.46
        },
        {
          "tahun": 2023,
          "nilai": 4.42
        },
        {
          "tahun": 2024,
          "nilai": 4.37
        },
        {
          "tahun": 2025,
          "nilai": 4.33
        },
        {
          "tahun": 2026,
          "nilai": 4.84
        }
      ],
      "slope": -0.0432,
      "intercept": 91.81,
      "r2_score": 0.0099,
      "mse": 1.5388,
      "status_tren_ml": "Stagnan",
      "arah_tren": "Stabil",
      "rata_rata_perubahan": -0.07,
      "perubahan_terakhir": -0.16,
      "proyeksi_linear_2026": 4.26,
      "proyeksi_wma3_2026": 4.84,
      "proyeksi_dataset_2026": 4.84,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.296,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.043·t + (91.81)"
    },
    {
      "kode_wilayah": 1219,
      "nama_wilayah": "Batu Bara",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 4.44
        },
        {
          "tahun": 2017,
          "nilai": 4.11
        },
        {
          "tahun": 2018,
          "nilai": 4.38
        },
        {
          "tahun": 2019,
          "nilai": 4.35
        },
        {
          "tahun": 2020,
          "nilai": -0.31
        },
        {
          "tahun": 2021,
          "nilai": 2.35
        },
        {
          "tahun": 2022,
          "nilai": 4.07
        },
        {
          "tahun": 2023,
          "nilai": 4.08
        },
        {
          "tahun": 2024,
          "nilai": 4.12
        },
        {
          "tahun": 2025,
          "nilai": 3.39
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.33
        },
        {
          "tahun": 2018,
          "nilai": 0.27
        },
        {
          "tahun": 2019,
          "nilai": -0.03
        },
        {
          "tahun": 2020,
          "nilai": -4.66
        },
        {
          "tahun": 2021,
          "nilai": 2.66
        },
        {
          "tahun": 2022,
          "nilai": 1.72
        },
        {
          "tahun": 2023,
          "nilai": 0.01
        },
        {
          "tahun": 2024,
          "nilai": 0.04
        },
        {
          "tahun": 2025,
          "nilai": -0.73
        },
        {
          "tahun": 2026,
          "nilai": 0.36,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 3.76
        },
        {
          "tahun": 2017,
          "nilai": 3.71
        },
        {
          "tahun": 2018,
          "nilai": 3.65
        },
        {
          "tahun": 2019,
          "nilai": 3.6
        },
        {
          "tahun": 2020,
          "nilai": 3.54
        },
        {
          "tahun": 2021,
          "nilai": 3.49
        },
        {
          "tahun": 2022,
          "nilai": 3.43
        },
        {
          "tahun": 2023,
          "nilai": 3.38
        },
        {
          "tahun": 2024,
          "nilai": 3.32
        },
        {
          "tahun": 2025,
          "nilai": 3.27
        },
        {
          "tahun": 2026,
          "nilai": 3.75
        }
      ],
      "slope": -0.0549,
      "intercept": 114.44,
      "r2_score": 0.0127,
      "mse": 1.94,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.12,
      "perubahan_terakhir": -0.73,
      "proyeksi_linear_2026": 3.2,
      "proyeksi_wma3_2026": 3.75,
      "proyeksi_dataset_2026": 3.75,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.64,
      "sektor_dominan_nama": "Industri Pengolahan",
      "persamaan_regresi": "y = -0.055·t + (114.44)"
    },
    {
      "kode_wilayah": 1273,
      "nama_wilayah": "Pematang Siantar",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 4.86
        },
        {
          "tahun": 2017,
          "nilai": 4.41
        },
        {
          "tahun": 2018,
          "nilai": 4.8
        },
        {
          "tahun": 2019,
          "nilai": 4.82
        },
        {
          "tahun": 2020,
          "nilai": -1.89
        },
        {
          "tahun": 2021,
          "nilai": 1.25
        },
        {
          "tahun": 2022,
          "nilai": 3.47
        },
        {
          "tahun": 2023,
          "nilai": 4.22
        },
        {
          "tahun": 2024,
          "nilai": 4.61
        },
        {
          "tahun": 2025,
          "nilai": 4.09
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.45
        },
        {
          "tahun": 2018,
          "nilai": 0.39
        },
        {
          "tahun": 2019,
          "nilai": 0.02
        },
        {
          "tahun": 2020,
          "nilai": -6.71
        },
        {
          "tahun": 2021,
          "nilai": 3.14
        },
        {
          "tahun": 2022,
          "nilai": 2.22
        },
        {
          "tahun": 2023,
          "nilai": 0.75
        },
        {
          "tahun": 2024,
          "nilai": 0.39
        },
        {
          "tahun": 2025,
          "nilai": -0.52
        },
        {
          "tahun": 2026,
          "nilai": 0.2,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 3.73
        },
        {
          "tahun": 2017,
          "nilai": 3.67
        },
        {
          "tahun": 2018,
          "nilai": 3.62
        },
        {
          "tahun": 2019,
          "nilai": 3.56
        },
        {
          "tahun": 2020,
          "nilai": 3.5
        },
        {
          "tahun": 2021,
          "nilai": 3.45
        },
        {
          "tahun": 2022,
          "nilai": 3.39
        },
        {
          "tahun": 2023,
          "nilai": 3.33
        },
        {
          "tahun": 2024,
          "nilai": 3.28
        },
        {
          "tahun": 2025,
          "nilai": 3.22
        },
        {
          "tahun": 2026,
          "nilai": 4.29
        }
      ],
      "slope": -0.0566,
      "intercept": 117.84,
      "r2_score": 0.0062,
      "mse": 4.2047,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.09,
      "perubahan_terakhir": -0.52,
      "proyeksi_linear_2026": 3.15,
      "proyeksi_wma3_2026": 4.29,
      "proyeksi_dataset_2026": 4.29,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.408,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "persamaan_regresi": "y = -0.057·t + (117.84)"
    },
    {
      "kode_wilayah": 1211,
      "nama_wilayah": "Karo",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.17
        },
        {
          "tahun": 2017,
          "nilai": 5.21
        },
        {
          "tahun": 2018,
          "nilai": 4.55
        },
        {
          "tahun": 2019,
          "nilai": 4.6
        },
        {
          "tahun": 2020,
          "nilai": -0.8
        },
        {
          "tahun": 2021,
          "nilai": 2.25
        },
        {
          "tahun": 2022,
          "nilai": 4.22
        },
        {
          "tahun": 2023,
          "nilai": 5.06
        },
        {
          "tahun": 2024,
          "nilai": 4.22
        },
        {
          "tahun": 2025,
          "nilai": 4.23
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.04
        },
        {
          "tahun": 2018,
          "nilai": -0.66
        },
        {
          "tahun": 2019,
          "nilai": 0.05
        },
        {
          "tahun": 2020,
          "nilai": -5.4
        },
        {
          "tahun": 2021,
          "nilai": 3.05
        },
        {
          "tahun": 2022,
          "nilai": 1.97
        },
        {
          "tahun": 2023,
          "nilai": 0.84
        },
        {
          "tahun": 2024,
          "nilai": -0.84
        },
        {
          "tahun": 2025,
          "nilai": 0.01
        },
        {
          "tahun": 2026,
          "nilai": 0.14,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.25
        },
        {
          "tahun": 2017,
          "nilai": 4.19
        },
        {
          "tahun": 2018,
          "nilai": 4.12
        },
        {
          "tahun": 2019,
          "nilai": 4.06
        },
        {
          "tahun": 2020,
          "nilai": 3.99
        },
        {
          "tahun": 2021,
          "nilai": 3.92
        },
        {
          "tahun": 2022,
          "nilai": 3.86
        },
        {
          "tahun": 2023,
          "nilai": 3.79
        },
        {
          "tahun": 2024,
          "nilai": 3.72
        },
        {
          "tahun": 2025,
          "nilai": 3.66
        },
        {
          "tahun": 2026,
          "nilai": 4.37
        }
      ],
      "slope": -0.0662,
      "intercept": 137.71,
      "r2_score": 0.0118,
      "mse": 3.0343,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.1,
      "perubahan_terakhir": 0.01,
      "proyeksi_linear_2026": 3.51,
      "proyeksi_wma3_2026": 4.37,
      "proyeksi_dataset_2026": 4.37,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.488,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.066·t + (137.71)"
    },
    {
      "kode_wilayah": 1217,
      "nama_wilayah": "Samosir",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.27
        },
        {
          "tahun": 2017,
          "nilai": 5.35
        },
        {
          "tahun": 2018,
          "nilai": 5.58
        },
        {
          "tahun": 2019,
          "nilai": 5.7
        },
        {
          "tahun": 2020,
          "nilai": -0.59
        },
        {
          "tahun": 2021,
          "nilai": 2.65
        },
        {
          "tahun": 2022,
          "nilai": 4.48
        },
        {
          "tahun": 2023,
          "nilai": 5.03
        },
        {
          "tahun": 2024,
          "nilai": 5.02
        },
        {
          "tahun": 2025,
          "nilai": 4.14
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.08
        },
        {
          "tahun": 2018,
          "nilai": 0.23
        },
        {
          "tahun": 2019,
          "nilai": 0.12
        },
        {
          "tahun": 2020,
          "nilai": -6.29
        },
        {
          "tahun": 2021,
          "nilai": 3.24
        },
        {
          "tahun": 2022,
          "nilai": 1.83
        },
        {
          "tahun": 2023,
          "nilai": 0.55
        },
        {
          "tahun": 2024,
          "nilai": -0.01
        },
        {
          "tahun": 2025,
          "nilai": -0.88
        },
        {
          "tahun": 2026,
          "nilai": 0.44,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.79
        },
        {
          "tahun": 2017,
          "nilai": 4.69
        },
        {
          "tahun": 2018,
          "nilai": 4.6
        },
        {
          "tahun": 2019,
          "nilai": 4.5
        },
        {
          "tahun": 2020,
          "nilai": 4.41
        },
        {
          "tahun": 2021,
          "nilai": 4.31
        },
        {
          "tahun": 2022,
          "nilai": 4.22
        },
        {
          "tahun": 2023,
          "nilai": 4.12
        },
        {
          "tahun": 2024,
          "nilai": 4.03
        },
        {
          "tahun": 2025,
          "nilai": 3.93
        },
        {
          "tahun": 2026,
          "nilai": 4.58
        }
      ],
      "slope": -0.0948,
      "intercept": 195.9,
      "r2_score": 0.0222,
      "mse": 3.263,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.13,
      "perubahan_terakhir": -0.88,
      "proyeksi_linear_2026": 3.74,
      "proyeksi_wma3_2026": 4.58,
      "proyeksi_dataset_2026": 4.58,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.584,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.095·t + (195.9)"
    },
    {
      "kode_wilayah": 1215,
      "nama_wilayah": "Humbang Hasundutan",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.0
        },
        {
          "tahun": 2017,
          "nilai": 5.02
        },
        {
          "tahun": 2018,
          "nilai": 5.04
        },
        {
          "tahun": 2019,
          "nilai": 4.94
        },
        {
          "tahun": 2020,
          "nilai": -0.13
        },
        {
          "tahun": 2021,
          "nilai": 2.02
        },
        {
          "tahun": 2022,
          "nilai": 4.21
        },
        {
          "tahun": 2023,
          "nilai": 4.38
        },
        {
          "tahun": 2024,
          "nilai": 4.79
        },
        {
          "tahun": 2025,
          "nilai": 3.8
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.02
        },
        {
          "tahun": 2018,
          "nilai": 0.02
        },
        {
          "tahun": 2019,
          "nilai": -0.1
        },
        {
          "tahun": 2020,
          "nilai": -5.07
        },
        {
          "tahun": 2021,
          "nilai": 2.15
        },
        {
          "tahun": 2022,
          "nilai": 2.19
        },
        {
          "tahun": 2023,
          "nilai": 0.17
        },
        {
          "tahun": 2024,
          "nilai": 0.41
        },
        {
          "tahun": 2025,
          "nilai": -0.99
        },
        {
          "tahun": 2026,
          "nilai": 0.43,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.24
        },
        {
          "tahun": 2017,
          "nilai": 4.15
        },
        {
          "tahun": 2018,
          "nilai": 4.05
        },
        {
          "tahun": 2019,
          "nilai": 3.96
        },
        {
          "tahun": 2020,
          "nilai": 3.86
        },
        {
          "tahun": 2021,
          "nilai": 3.77
        },
        {
          "tahun": 2022,
          "nilai": 3.67
        },
        {
          "tahun": 2023,
          "nilai": 3.58
        },
        {
          "tahun": 2024,
          "nilai": 3.48
        },
        {
          "tahun": 2025,
          "nilai": 3.39
        },
        {
          "tahun": 2026,
          "nilai": 4.23
        }
      ],
      "slope": -0.0955,
      "intercept": 196.77,
      "r2_score": 0.0292,
      "mse": 2.4997,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.13,
      "perubahan_terakhir": -0.99,
      "proyeksi_linear_2026": 3.38,
      "proyeksi_wma3_2026": 4.23,
      "proyeksi_dataset_2026": 4.23,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.431,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.096·t + (196.77)"
    },
    {
      "kode_wilayah": 1223,
      "nama_wilayah": "Labuhan Batu Utara",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.21
        },
        {
          "tahun": 2017,
          "nilai": 5.11
        },
        {
          "tahun": 2018,
          "nilai": 5.2
        },
        {
          "tahun": 2019,
          "nilai": 5.15
        },
        {
          "tahun": 2020,
          "nilai": 0.27
        },
        {
          "tahun": 2021,
          "nilai": 3.83
        },
        {
          "tahun": 2022,
          "nilai": 4.62
        },
        {
          "tahun": 2023,
          "nilai": 4.76
        },
        {
          "tahun": 2024,
          "nilai": 4.24
        },
        {
          "tahun": 2025,
          "nilai": 4.14
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.1
        },
        {
          "tahun": 2018,
          "nilai": 0.09
        },
        {
          "tahun": 2019,
          "nilai": -0.05
        },
        {
          "tahun": 2020,
          "nilai": -4.88
        },
        {
          "tahun": 2021,
          "nilai": 3.56
        },
        {
          "tahun": 2022,
          "nilai": 0.79
        },
        {
          "tahun": 2023,
          "nilai": 0.14
        },
        {
          "tahun": 2024,
          "nilai": -0.52
        },
        {
          "tahun": 2025,
          "nilai": -0.1
        },
        {
          "tahun": 2026,
          "nilai": 0.14,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.62
        },
        {
          "tahun": 2017,
          "nilai": 4.52
        },
        {
          "tahun": 2018,
          "nilai": 4.43
        },
        {
          "tahun": 2019,
          "nilai": 4.33
        },
        {
          "tahun": 2020,
          "nilai": 4.23
        },
        {
          "tahun": 2021,
          "nilai": 4.14
        },
        {
          "tahun": 2022,
          "nilai": 4.04
        },
        {
          "tahun": 2023,
          "nilai": 3.94
        },
        {
          "tahun": 2024,
          "nilai": 3.85
        },
        {
          "tahun": 2025,
          "nilai": 3.75
        },
        {
          "tahun": 2026,
          "nilai": 4.28
        }
      ],
      "slope": -0.0967,
      "intercept": 199.57,
      "r2_score": 0.0389,
      "mse": 1.9029,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.12,
      "perubahan_terakhir": -0.1,
      "proyeksi_linear_2026": 3.72,
      "proyeksi_wma3_2026": 4.28,
      "proyeksi_dataset_2026": 4.28,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.467,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.097·t + (199.57)"
    },
    {
      "kode_wilayah": 1216,
      "nama_wilayah": "Pakpak Bharat",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.97
        },
        {
          "tahun": 2017,
          "nilai": 5.94
        },
        {
          "tahun": 2018,
          "nilai": 5.85
        },
        {
          "tahun": 2019,
          "nilai": 5.87
        },
        {
          "tahun": 2020,
          "nilai": -0.18
        },
        {
          "tahun": 2021,
          "nilai": 2.54
        },
        {
          "tahun": 2022,
          "nilai": 4.27
        },
        {
          "tahun": 2023,
          "nilai": 5.1
        },
        {
          "tahun": 2024,
          "nilai": 5.02
        },
        {
          "tahun": 2025,
          "nilai": 5.47
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.03
        },
        {
          "tahun": 2018,
          "nilai": -0.09
        },
        {
          "tahun": 2019,
          "nilai": 0.02
        },
        {
          "tahun": 2020,
          "nilai": -6.05
        },
        {
          "tahun": 2021,
          "nilai": 2.72
        },
        {
          "tahun": 2022,
          "nilai": 1.73
        },
        {
          "tahun": 2023,
          "nilai": 0.83
        },
        {
          "tahun": 2024,
          "nilai": -0.08
        },
        {
          "tahun": 2025,
          "nilai": 0.45
        },
        {
          "tahun": 2026,
          "nilai": -0.21,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 5.12
        },
        {
          "tahun": 2017,
          "nilai": 5.01
        },
        {
          "tahun": 2018,
          "nilai": 4.91
        },
        {
          "tahun": 2019,
          "nilai": 4.81
        },
        {
          "tahun": 2020,
          "nilai": 4.71
        },
        {
          "tahun": 2021,
          "nilai": 4.61
        },
        {
          "tahun": 2022,
          "nilai": 4.51
        },
        {
          "tahun": 2023,
          "nilai": 4.4
        },
        {
          "tahun": 2024,
          "nilai": 4.3
        },
        {
          "tahun": 2025,
          "nilai": 4.2
        },
        {
          "tahun": 2026,
          "nilai": 5.26
        }
      ],
      "slope": -0.1016,
      "intercept": 209.94,
      "r2_score": 0.0242,
      "mse": 3.4378,
      "status_tren_ml": "Stagnan",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.06,
      "perubahan_terakhir": 0.45,
      "proyeksi_linear_2026": 4.03,
      "proyeksi_wma3_2026": 5.26,
      "proyeksi_dataset_2026": 5.26,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.324,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.102·t + (209.94)"
    },
    {
      "kode_wilayah": 1208,
      "nama_wilayah": "Asahan",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.62
        },
        {
          "tahun": 2017,
          "nilai": 5.48
        },
        {
          "tahun": 2018,
          "nilai": 5.61
        },
        {
          "tahun": 2019,
          "nilai": 5.64
        },
        {
          "tahun": 2020,
          "nilai": 0.21
        },
        {
          "tahun": 2021,
          "nilai": 3.73
        },
        {
          "tahun": 2022,
          "nilai": 4.66
        },
        {
          "tahun": 2023,
          "nilai": 4.87
        },
        {
          "tahun": 2024,
          "nilai": 4.68
        },
        {
          "tahun": 2025,
          "nilai": 4.6
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.14
        },
        {
          "tahun": 2018,
          "nilai": 0.13
        },
        {
          "tahun": 2019,
          "nilai": 0.03
        },
        {
          "tahun": 2020,
          "nilai": -5.43
        },
        {
          "tahun": 2021,
          "nilai": 3.52
        },
        {
          "tahun": 2022,
          "nilai": 0.93
        },
        {
          "tahun": 2023,
          "nilai": 0.21
        },
        {
          "tahun": 2024,
          "nilai": -0.19
        },
        {
          "tahun": 2025,
          "nilai": -0.08
        },
        {
          "tahun": 2026,
          "nilai": 0.07,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.97
        },
        {
          "tahun": 2017,
          "nilai": 4.86
        },
        {
          "tahun": 2018,
          "nilai": 4.75
        },
        {
          "tahun": 2019,
          "nilai": 4.64
        },
        {
          "tahun": 2020,
          "nilai": 4.53
        },
        {
          "tahun": 2021,
          "nilai": 4.43
        },
        {
          "tahun": 2022,
          "nilai": 4.32
        },
        {
          "tahun": 2023,
          "nilai": 4.21
        },
        {
          "tahun": 2024,
          "nilai": 4.1
        },
        {
          "tahun": 2025,
          "nilai": 3.99
        },
        {
          "tahun": 2026,
          "nilai": 4.67
        }
      ],
      "slope": -0.1085,
      "intercept": 223.7,
      "r2_score": 0.0405,
      "mse": 2.2976,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.11,
      "perubahan_terakhir": -0.08,
      "proyeksi_linear_2026": 3.91,
      "proyeksi_wma3_2026": 4.67,
      "proyeksi_dataset_2026": 4.67,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.296,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.108·t + (223.7)"
    },
    {
      "kode_wilayah": 1276,
      "nama_wilayah": "Binjai",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.54
        },
        {
          "tahun": 2017,
          "nilai": 5.39
        },
        {
          "tahun": 2018,
          "nilai": 5.46
        },
        {
          "tahun": 2019,
          "nilai": 5.51
        },
        {
          "tahun": 2020,
          "nilai": -1.83
        },
        {
          "tahun": 2021,
          "nilai": 2.23
        },
        {
          "tahun": 2022,
          "nilai": 4.18
        },
        {
          "tahun": 2023,
          "nilai": 4.75
        },
        {
          "tahun": 2024,
          "nilai": 4.66
        },
        {
          "tahun": 2025,
          "nilai": 4.5
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.15
        },
        {
          "tahun": 2018,
          "nilai": 0.07
        },
        {
          "tahun": 2019,
          "nilai": 0.05
        },
        {
          "tahun": 2020,
          "nilai": -7.34
        },
        {
          "tahun": 2021,
          "nilai": 4.06
        },
        {
          "tahun": 2022,
          "nilai": 1.95
        },
        {
          "tahun": 2023,
          "nilai": 0.57
        },
        {
          "tahun": 2024,
          "nilai": -0.09
        },
        {
          "tahun": 2025,
          "nilai": -0.16
        },
        {
          "tahun": 2026,
          "nilai": 0.09,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.5
        },
        {
          "tahun": 2017,
          "nilai": 4.4
        },
        {
          "tahun": 2018,
          "nilai": 4.29
        },
        {
          "tahun": 2019,
          "nilai": 4.18
        },
        {
          "tahun": 2020,
          "nilai": 4.07
        },
        {
          "tahun": 2021,
          "nilai": 3.96
        },
        {
          "tahun": 2022,
          "nilai": 3.85
        },
        {
          "tahun": 2023,
          "nilai": 3.74
        },
        {
          "tahun": 2024,
          "nilai": 3.63
        },
        {
          "tahun": 2025,
          "nilai": 3.52
        },
        {
          "tahun": 2026,
          "nilai": 4.59
        }
      ],
      "slope": -0.1088,
      "intercept": 223.84,
      "r2_score": 0.0207,
      "mse": 4.6126,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.12,
      "perubahan_terakhir": -0.16,
      "proyeksi_linear_2026": 3.44,
      "proyeksi_wma3_2026": 4.59,
      "proyeksi_dataset_2026": 4.59,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.357,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "persamaan_regresi": "y = -0.109·t + (223.84)"
    },
    {
      "kode_wilayah": 1275,
      "nama_wilayah": "Medan",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 6.27
        },
        {
          "tahun": 2017,
          "nilai": 5.81
        },
        {
          "tahun": 2018,
          "nilai": 5.92
        },
        {
          "tahun": 2019,
          "nilai": 5.93
        },
        {
          "tahun": 2020,
          "nilai": -1.98
        },
        {
          "tahun": 2021,
          "nilai": 2.62
        },
        {
          "tahun": 2022,
          "nilai": 4.71
        },
        {
          "tahun": 2023,
          "nilai": 5.04
        },
        {
          "tahun": 2024,
          "nilai": 5.07
        },
        {
          "tahun": 2025,
          "nilai": 5.1
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.46
        },
        {
          "tahun": 2018,
          "nilai": 0.11
        },
        {
          "tahun": 2019,
          "nilai": 0.01
        },
        {
          "tahun": 2020,
          "nilai": -7.91
        },
        {
          "tahun": 2021,
          "nilai": 4.6
        },
        {
          "tahun": 2022,
          "nilai": 2.09
        },
        {
          "tahun": 2023,
          "nilai": 0.33
        },
        {
          "tahun": 2024,
          "nilai": 0.03
        },
        {
          "tahun": 2025,
          "nilai": 0.03
        },
        {
          "tahun": 2026,
          "nilai": -0.02,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.94
        },
        {
          "tahun": 2017,
          "nilai": 4.82
        },
        {
          "tahun": 2018,
          "nilai": 4.7
        },
        {
          "tahun": 2019,
          "nilai": 4.59
        },
        {
          "tahun": 2020,
          "nilai": 4.47
        },
        {
          "tahun": 2021,
          "nilai": 4.35
        },
        {
          "tahun": 2022,
          "nilai": 4.24
        },
        {
          "tahun": 2023,
          "nilai": 4.12
        },
        {
          "tahun": 2024,
          "nilai": 4.01
        },
        {
          "tahun": 2025,
          "nilai": 3.89
        },
        {
          "tahun": 2026,
          "nilai": 5.08
        }
      ],
      "slope": -0.1162,
      "intercept": 239.19,
      "r2_score": 0.0201,
      "mse": 5.4316,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.13,
      "perubahan_terakhir": 0.03,
      "proyeksi_linear_2026": 3.81,
      "proyeksi_wma3_2026": 5.08,
      "proyeksi_dataset_2026": 5.08,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.387,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "persamaan_regresi": "y = -0.116·t + (239.19)"
    },
    {
      "kode_wilayah": 1272,
      "nama_wilayah": "Tanjung Balai",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.76
        },
        {
          "tahun": 2017,
          "nilai": 5.51
        },
        {
          "tahun": 2018,
          "nilai": 5.77
        },
        {
          "tahun": 2019,
          "nilai": 5.79
        },
        {
          "tahun": 2020,
          "nilai": -0.47
        },
        {
          "tahun": 2021,
          "nilai": 2.35
        },
        {
          "tahun": 2022,
          "nilai": 3.94
        },
        {
          "tahun": 2023,
          "nilai": 4.86
        },
        {
          "tahun": 2024,
          "nilai": 4.91
        },
        {
          "tahun": 2025,
          "nilai": 4.76
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.25
        },
        {
          "tahun": 2018,
          "nilai": 0.26
        },
        {
          "tahun": 2019,
          "nilai": 0.02
        },
        {
          "tahun": 2020,
          "nilai": -6.26
        },
        {
          "tahun": 2021,
          "nilai": 2.82
        },
        {
          "tahun": 2022,
          "nilai": 1.59
        },
        {
          "tahun": 2023,
          "nilai": 0.92
        },
        {
          "tahun": 2024,
          "nilai": 0.05
        },
        {
          "tahun": 2025,
          "nilai": -0.15
        },
        {
          "tahun": 2026,
          "nilai": 0.07,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.92
        },
        {
          "tahun": 2017,
          "nilai": 4.8
        },
        {
          "tahun": 2018,
          "nilai": 4.67
        },
        {
          "tahun": 2019,
          "nilai": 4.55
        },
        {
          "tahun": 2020,
          "nilai": 4.42
        },
        {
          "tahun": 2021,
          "nilai": 4.3
        },
        {
          "tahun": 2022,
          "nilai": 4.17
        },
        {
          "tahun": 2023,
          "nilai": 4.05
        },
        {
          "tahun": 2024,
          "nilai": 3.93
        },
        {
          "tahun": 2025,
          "nilai": 3.8
        },
        {
          "tahun": 2026,
          "nilai": 4.83
        }
      ],
      "slope": -0.1241,
      "intercept": 255.1,
      "r2_score": 0.0357,
      "mse": 3.4285,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.11,
      "perubahan_terakhir": -0.15,
      "proyeksi_linear_2026": 3.64,
      "proyeksi_wma3_2026": 4.83,
      "proyeksi_dataset_2026": 4.83,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.521,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "persamaan_regresi": "y = -0.124·t + (255.1)"
    },
    {
      "kode_wilayah": 1224,
      "nama_wilayah": "Nias Utara",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 4.59
        },
        {
          "tahun": 2017,
          "nilai": 4.43
        },
        {
          "tahun": 2018,
          "nilai": 4.42
        },
        {
          "tahun": 2019,
          "nilai": 4.65
        },
        {
          "tahun": 2020,
          "nilai": 1.58
        },
        {
          "tahun": 2021,
          "nilai": 2.02
        },
        {
          "tahun": 2022,
          "nilai": 3.03
        },
        {
          "tahun": 2023,
          "nilai": 3.79
        },
        {
          "tahun": 2024,
          "nilai": 3.64
        },
        {
          "tahun": 2025,
          "nilai": 3.4
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.16
        },
        {
          "tahun": 2018,
          "nilai": -0.01
        },
        {
          "tahun": 2019,
          "nilai": 0.23
        },
        {
          "tahun": 2020,
          "nilai": -3.07
        },
        {
          "tahun": 2021,
          "nilai": 0.44
        },
        {
          "tahun": 2022,
          "nilai": 1.01
        },
        {
          "tahun": 2023,
          "nilai": 0.76
        },
        {
          "tahun": 2024,
          "nilai": -0.15
        },
        {
          "tahun": 2025,
          "nilai": -0.24
        },
        {
          "tahun": 2026,
          "nilai": 0.14,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.21
        },
        {
          "tahun": 2017,
          "nilai": 4.07
        },
        {
          "tahun": 2018,
          "nilai": 3.92
        },
        {
          "tahun": 2019,
          "nilai": 3.78
        },
        {
          "tahun": 2020,
          "nilai": 3.63
        },
        {
          "tahun": 2021,
          "nilai": 3.49
        },
        {
          "tahun": 2022,
          "nilai": 3.34
        },
        {
          "tahun": 2023,
          "nilai": 3.2
        },
        {
          "tahun": 2024,
          "nilai": 3.06
        },
        {
          "tahun": 2025,
          "nilai": 2.91
        },
        {
          "tahun": 2026,
          "nilai": 3.54
        }
      ],
      "slope": -0.1443,
      "intercept": 295.12,
      "r2_score": 0.1651,
      "mse": 0.8685,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.13,
      "perubahan_terakhir": -0.24,
      "proyeksi_linear_2026": 2.76,
      "proyeksi_wma3_2026": 3.54,
      "proyeksi_dataset_2026": 3.54,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.595,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.144·t + (295.12)"
    },
    {
      "kode_wilayah": 1220,
      "nama_wilayah": "Padang Lawas Utara",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.96
        },
        {
          "tahun": 2017,
          "nilai": 5.54
        },
        {
          "tahun": 2018,
          "nilai": 5.58
        },
        {
          "tahun": 2019,
          "nilai": 5.61
        },
        {
          "tahun": 2020,
          "nilai": 1.14
        },
        {
          "tahun": 2021,
          "nilai": 3.26
        },
        {
          "tahun": 2022,
          "nilai": 4.12
        },
        {
          "tahun": 2023,
          "nilai": 4.92
        },
        {
          "tahun": 2024,
          "nilai": 4.99
        },
        {
          "tahun": 2025,
          "nilai": 4.27
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.42
        },
        {
          "tahun": 2018,
          "nilai": 0.04
        },
        {
          "tahun": 2019,
          "nilai": 0.03
        },
        {
          "tahun": 2020,
          "nilai": -4.47
        },
        {
          "tahun": 2021,
          "nilai": 2.12
        },
        {
          "tahun": 2022,
          "nilai": 0.86
        },
        {
          "tahun": 2023,
          "nilai": 0.8
        },
        {
          "tahun": 2024,
          "nilai": 0.07
        },
        {
          "tahun": 2025,
          "nilai": -0.72
        },
        {
          "tahun": 2026,
          "nilai": 0.35,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 5.13
        },
        {
          "tahun": 2017,
          "nilai": 4.98
        },
        {
          "tahun": 2018,
          "nilai": 4.83
        },
        {
          "tahun": 2019,
          "nilai": 4.68
        },
        {
          "tahun": 2020,
          "nilai": 4.53
        },
        {
          "tahun": 2021,
          "nilai": 4.38
        },
        {
          "tahun": 2022,
          "nilai": 4.23
        },
        {
          "tahun": 2023,
          "nilai": 4.08
        },
        {
          "tahun": 2024,
          "nilai": 3.93
        },
        {
          "tahun": 2025,
          "nilai": 3.78
        },
        {
          "tahun": 2026,
          "nilai": 4.62
        }
      ],
      "slope": -0.1498,
      "intercept": 307.12,
      "r2_score": 0.0972,
      "mse": 1.7187,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.19,
      "perubahan_terakhir": -0.72,
      "proyeksi_linear_2026": 3.72,
      "proyeksi_wma3_2026": 4.62,
      "proyeksi_dataset_2026": 4.62,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.407,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.15·t + (307.12)"
    },
    {
      "kode_wilayah": 1221,
      "nama_wilayah": "Padang Lawas",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 6.06
        },
        {
          "tahun": 2017,
          "nilai": 5.71
        },
        {
          "tahun": 2018,
          "nilai": 5.96
        },
        {
          "tahun": 2019,
          "nilai": 5.64
        },
        {
          "tahun": 2020,
          "nilai": 1.18
        },
        {
          "tahun": 2021,
          "nilai": 3.83
        },
        {
          "tahun": 2022,
          "nilai": 4.61
        },
        {
          "tahun": 2023,
          "nilai": 5.14
        },
        {
          "tahun": 2024,
          "nilai": 5.02
        },
        {
          "tahun": 2025,
          "nilai": 4.19
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.35
        },
        {
          "tahun": 2018,
          "nilai": 0.25
        },
        {
          "tahun": 2019,
          "nilai": -0.32
        },
        {
          "tahun": 2020,
          "nilai": -4.46
        },
        {
          "tahun": 2021,
          "nilai": 2.65
        },
        {
          "tahun": 2022,
          "nilai": 0.78
        },
        {
          "tahun": 2023,
          "nilai": 0.53
        },
        {
          "tahun": 2024,
          "nilai": -0.12
        },
        {
          "tahun": 2025,
          "nilai": -0.83
        },
        {
          "tahun": 2026,
          "nilai": 0.43,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 5.42
        },
        {
          "tahun": 2017,
          "nilai": 5.27
        },
        {
          "tahun": 2018,
          "nilai": 5.11
        },
        {
          "tahun": 2019,
          "nilai": 4.95
        },
        {
          "tahun": 2020,
          "nilai": 4.79
        },
        {
          "tahun": 2021,
          "nilai": 4.63
        },
        {
          "tahun": 2022,
          "nilai": 4.47
        },
        {
          "tahun": 2023,
          "nilai": 4.31
        },
        {
          "tahun": 2024,
          "nilai": 4.15
        },
        {
          "tahun": 2025,
          "nilai": 3.99
        },
        {
          "tahun": 2026,
          "nilai": 4.62
        }
      ],
      "slope": -0.1588,
      "intercept": 325.56,
      "r2_score": 0.1092,
      "mse": 1.6961,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.21,
      "perubahan_terakhir": -0.83,
      "proyeksi_linear_2026": 3.86,
      "proyeksi_wma3_2026": 4.62,
      "proyeksi_dataset_2026": 4.62,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.373,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.159·t + (325.56)"
    },
    {
      "kode_wilayah": 1202,
      "nama_wilayah": "Mandailing Natal",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 6.18
        },
        {
          "tahun": 2017,
          "nilai": 6.09
        },
        {
          "tahun": 2018,
          "nilai": 5.79
        },
        {
          "tahun": 2019,
          "nilai": 5.3
        },
        {
          "tahun": 2020,
          "nilai": -0.94
        },
        {
          "tahun": 2021,
          "nilai": 3.2
        },
        {
          "tahun": 2022,
          "nilai": 4.34
        },
        {
          "tahun": 2023,
          "nilai": 4.93
        },
        {
          "tahun": 2024,
          "nilai": 4.83
        },
        {
          "tahun": 2025,
          "nilai": 4.38
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.09
        },
        {
          "tahun": 2018,
          "nilai": -0.3
        },
        {
          "tahun": 2019,
          "nilai": -0.49
        },
        {
          "tahun": 2020,
          "nilai": -6.24
        },
        {
          "tahun": 2021,
          "nilai": 4.14
        },
        {
          "tahun": 2022,
          "nilai": 1.14
        },
        {
          "tahun": 2023,
          "nilai": 0.59
        },
        {
          "tahun": 2024,
          "nilai": -0.1
        },
        {
          "tahun": 2025,
          "nilai": -0.45
        },
        {
          "tahun": 2026,
          "nilai": 0.24,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 5.1
        },
        {
          "tahun": 2017,
          "nilai": 4.93
        },
        {
          "tahun": 2018,
          "nilai": 4.76
        },
        {
          "tahun": 2019,
          "nilai": 4.59
        },
        {
          "tahun": 2020,
          "nilai": 4.42
        },
        {
          "tahun": 2021,
          "nilai": 4.25
        },
        {
          "tahun": 2022,
          "nilai": 4.08
        },
        {
          "tahun": 2023,
          "nilai": 3.91
        },
        {
          "tahun": 2024,
          "nilai": 3.74
        },
        {
          "tahun": 2025,
          "nilai": 3.56
        },
        {
          "tahun": 2026,
          "nilai": 4.62
        }
      ],
      "slope": -0.1701,
      "intercept": 348.02,
      "r2_score": 0.0609,
      "mse": 3.6805,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.2,
      "perubahan_terakhir": -0.45,
      "proyeksi_linear_2026": 3.47,
      "proyeksi_wma3_2026": 4.62,
      "proyeksi_dataset_2026": 4.62,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.331,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.17·t + (348.02)"
    },
    {
      "kode_wilayah": 1214,
      "nama_wilayah": "Nias Selatan",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 4.41
        },
        {
          "tahun": 2017,
          "nilai": 4.56
        },
        {
          "tahun": 2018,
          "nilai": 5.02
        },
        {
          "tahun": 2019,
          "nilai": 5.03
        },
        {
          "tahun": 2020,
          "nilai": 0.61
        },
        {
          "tahun": 2021,
          "nilai": 2.02
        },
        {
          "tahun": 2022,
          "nilai": 3.08
        },
        {
          "tahun": 2023,
          "nilai": 3.65
        },
        {
          "tahun": 2024,
          "nilai": 3.82
        },
        {
          "tahun": 2025,
          "nilai": 3.04
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.15
        },
        {
          "tahun": 2018,
          "nilai": 0.46
        },
        {
          "tahun": 2019,
          "nilai": 0.01
        },
        {
          "tahun": 2020,
          "nilai": -4.42
        },
        {
          "tahun": 2021,
          "nilai": 1.41
        },
        {
          "tahun": 2022,
          "nilai": 1.06
        },
        {
          "tahun": 2023,
          "nilai": 0.57
        },
        {
          "tahun": 2024,
          "nilai": 0.17
        },
        {
          "tahun": 2025,
          "nilai": -0.78
        },
        {
          "tahun": 2026,
          "nilai": 0.36,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.4
        },
        {
          "tahun": 2017,
          "nilai": 4.23
        },
        {
          "tahun": 2018,
          "nilai": 4.05
        },
        {
          "tahun": 2019,
          "nilai": 3.88
        },
        {
          "tahun": 2020,
          "nilai": 3.7
        },
        {
          "tahun": 2021,
          "nilai": 3.53
        },
        {
          "tahun": 2022,
          "nilai": 3.35
        },
        {
          "tahun": 2023,
          "nilai": 3.18
        },
        {
          "tahun": 2024,
          "nilai": 3.01
        },
        {
          "tahun": 2025,
          "nilai": 2.83
        },
        {
          "tahun": 2026,
          "nilai": 3.4
        }
      ],
      "slope": -0.1745,
      "intercept": 356.19,
      "r2_score": 0.1424,
      "mse": 1.5139,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.15,
      "perubahan_terakhir": -0.78,
      "proyeksi_linear_2026": 2.56,
      "proyeksi_wma3_2026": 3.4,
      "proyeksi_dataset_2026": 3.4,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.679,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.174·t + (356.19)"
    },
    {
      "kode_wilayah": 1204,
      "nama_wilayah": "Tapanuli Tengah",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.12
        },
        {
          "tahun": 2017,
          "nilai": 5.24
        },
        {
          "tahun": 2018,
          "nilai": 5.2
        },
        {
          "tahun": 2019,
          "nilai": 5.18
        },
        {
          "tahun": 2020,
          "nilai": -0.76
        },
        {
          "tahun": 2021,
          "nilai": 2.56
        },
        {
          "tahun": 2022,
          "nilai": 4.18
        },
        {
          "tahun": 2023,
          "nilai": 4.23
        },
        {
          "tahun": 2024,
          "nilai": 4.15
        },
        {
          "tahun": 2025,
          "nilai": 3.25
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.12
        },
        {
          "tahun": 2018,
          "nilai": -0.04
        },
        {
          "tahun": 2019,
          "nilai": -0.02
        },
        {
          "tahun": 2020,
          "nilai": -5.94
        },
        {
          "tahun": 2021,
          "nilai": 3.32
        },
        {
          "tahun": 2022,
          "nilai": 1.62
        },
        {
          "tahun": 2023,
          "nilai": 0.05
        },
        {
          "tahun": 2024,
          "nilai": -0.08
        },
        {
          "tahun": 2025,
          "nilai": -0.9
        },
        {
          "tahun": 2026,
          "nilai": 0.46,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.62
        },
        {
          "tahun": 2017,
          "nilai": 4.44
        },
        {
          "tahun": 2018,
          "nilai": 4.27
        },
        {
          "tahun": 2019,
          "nilai": 4.09
        },
        {
          "tahun": 2020,
          "nilai": 3.92
        },
        {
          "tahun": 2021,
          "nilai": 3.74
        },
        {
          "tahun": 2022,
          "nilai": 3.57
        },
        {
          "tahun": 2023,
          "nilai": 3.39
        },
        {
          "tahun": 2024,
          "nilai": 3.21
        },
        {
          "tahun": 2025,
          "nilai": 3.04
        },
        {
          "tahun": 2026,
          "nilai": 3.71
        }
      ],
      "slope": -0.1757,
      "intercept": 358.83,
      "r2_score": 0.0828,
      "mse": 2.8207,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.21,
      "perubahan_terakhir": -0.9,
      "proyeksi_linear_2026": 2.87,
      "proyeksi_wma3_2026": 3.71,
      "proyeksi_dataset_2026": 3.71,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.576,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.176·t + (358.83)"
    },
    {
      "kode_wilayah": 1201,
      "nama_wilayah": "Nias",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.03
        },
        {
          "tahun": 2017,
          "nilai": 5.01
        },
        {
          "tahun": 2018,
          "nilai": 4.95
        },
        {
          "tahun": 2019,
          "nilai": 5.04
        },
        {
          "tahun": 2020,
          "nilai": 1.8
        },
        {
          "tahun": 2021,
          "nilai": 2.21
        },
        {
          "tahun": 2022,
          "nilai": 3.06
        },
        {
          "tahun": 2023,
          "nilai": 3.82
        },
        {
          "tahun": 2024,
          "nilai": 3.89
        },
        {
          "tahun": 2025,
          "nilai": 3.63
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.02
        },
        {
          "tahun": 2018,
          "nilai": -0.06
        },
        {
          "tahun": 2019,
          "nilai": 0.09
        },
        {
          "tahun": 2020,
          "nilai": -3.24
        },
        {
          "tahun": 2021,
          "nilai": 0.41
        },
        {
          "tahun": 2022,
          "nilai": 0.85
        },
        {
          "tahun": 2023,
          "nilai": 0.76
        },
        {
          "tahun": 2024,
          "nilai": 0.07
        },
        {
          "tahun": 2025,
          "nilai": -0.26
        },
        {
          "tahun": 2026,
          "nilai": 0.12,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.78
        },
        {
          "tahun": 2017,
          "nilai": 4.59
        },
        {
          "tahun": 2018,
          "nilai": 4.4
        },
        {
          "tahun": 2019,
          "nilai": 4.2
        },
        {
          "tahun": 2020,
          "nilai": 4.01
        },
        {
          "tahun": 2021,
          "nilai": 3.82
        },
        {
          "tahun": 2022,
          "nilai": 3.63
        },
        {
          "tahun": 2023,
          "nilai": 3.44
        },
        {
          "tahun": 2024,
          "nilai": 3.25
        },
        {
          "tahun": 2025,
          "nilai": 3.06
        },
        {
          "tahun": 2026,
          "nilai": 3.75
        }
      ],
      "slope": -0.1916,
      "intercept": 391.05,
      "r2_score": 0.2343,
      "mse": 0.9901,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.16,
      "perubahan_terakhir": -0.26,
      "proyeksi_linear_2026": 2.79,
      "proyeksi_wma3_2026": 3.75,
      "proyeksi_dataset_2026": 3.75,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.464,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.192·t + (391.05)"
    },
    {
      "kode_wilayah": 1271,
      "nama_wilayah": "Sibolga",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.15
        },
        {
          "tahun": 2017,
          "nilai": 5.27
        },
        {
          "tahun": 2018,
          "nilai": 5.25
        },
        {
          "tahun": 2019,
          "nilai": 5.2
        },
        {
          "tahun": 2020,
          "nilai": -1.36
        },
        {
          "tahun": 2021,
          "nilai": 2.1
        },
        {
          "tahun": 2022,
          "nilai": 4.15
        },
        {
          "tahun": 2023,
          "nilai": 4.2
        },
        {
          "tahun": 2024,
          "nilai": 3.92
        },
        {
          "tahun": 2025,
          "nilai": 3.03
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.12
        },
        {
          "tahun": 2018,
          "nilai": -0.02
        },
        {
          "tahun": 2019,
          "nilai": -0.05
        },
        {
          "tahun": 2020,
          "nilai": -6.56
        },
        {
          "tahun": 2021,
          "nilai": 3.46
        },
        {
          "tahun": 2022,
          "nilai": 2.05
        },
        {
          "tahun": 2023,
          "nilai": 0.05
        },
        {
          "tahun": 2024,
          "nilai": -0.28
        },
        {
          "tahun": 2025,
          "nilai": -0.89
        },
        {
          "tahun": 2026,
          "nilai": 0.49,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.7
        },
        {
          "tahun": 2017,
          "nilai": 4.5
        },
        {
          "tahun": 2018,
          "nilai": 4.3
        },
        {
          "tahun": 2019,
          "nilai": 4.09
        },
        {
          "tahun": 2020,
          "nilai": 3.89
        },
        {
          "tahun": 2021,
          "nilai": 3.69
        },
        {
          "tahun": 2022,
          "nilai": 3.48
        },
        {
          "tahun": 2023,
          "nilai": 3.28
        },
        {
          "tahun": 2024,
          "nilai": 3.08
        },
        {
          "tahun": 2025,
          "nilai": 2.88
        },
        {
          "tahun": 2026,
          "nilai": 3.52
        }
      ],
      "slope": -0.2028,
      "intercept": 413.55,
      "r2_score": 0.0886,
      "mse": 3.4938,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.24,
      "perubahan_terakhir": -0.89,
      "proyeksi_linear_2026": 2.58,
      "proyeksi_wma3_2026": 3.52,
      "proyeksi_dataset_2026": 3.52,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.652,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "persamaan_regresi": "y = -0.203·t + (413.55)"
    },
    {
      "kode_wilayah": 1274,
      "nama_wilayah": "Tebing Tinggi",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 5.11
        },
        {
          "tahun": 2017,
          "nilai": 5.14
        },
        {
          "tahun": 2018,
          "nilai": 5.17
        },
        {
          "tahun": 2019,
          "nilai": 5.15
        },
        {
          "tahun": 2020,
          "nilai": -0.7
        },
        {
          "tahun": 2021,
          "nilai": 2.51
        },
        {
          "tahun": 2022,
          "nilai": 4.01
        },
        {
          "tahun": 2023,
          "nilai": 3.98
        },
        {
          "tahun": 2024,
          "nilai": 3.37
        },
        {
          "tahun": 2025,
          "nilai": 3.07
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": 0.03
        },
        {
          "tahun": 2018,
          "nilai": 0.03
        },
        {
          "tahun": 2019,
          "nilai": -0.02
        },
        {
          "tahun": 2020,
          "nilai": -5.85
        },
        {
          "tahun": 2021,
          "nilai": 3.21
        },
        {
          "tahun": 2022,
          "nilai": 1.5
        },
        {
          "tahun": 2023,
          "nilai": -0.03
        },
        {
          "tahun": 2024,
          "nilai": -0.61
        },
        {
          "tahun": 2025,
          "nilai": -0.3
        },
        {
          "tahun": 2026,
          "nilai": 0.25,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.68
        },
        {
          "tahun": 2017,
          "nilai": 4.46
        },
        {
          "tahun": 2018,
          "nilai": 4.23
        },
        {
          "tahun": 2019,
          "nilai": 4.01
        },
        {
          "tahun": 2020,
          "nilai": 3.79
        },
        {
          "tahun": 2021,
          "nilai": 3.56
        },
        {
          "tahun": 2022,
          "nilai": 3.34
        },
        {
          "tahun": 2023,
          "nilai": 3.12
        },
        {
          "tahun": 2024,
          "nilai": 2.89
        },
        {
          "tahun": 2025,
          "nilai": 2.67
        },
        {
          "tahun": 2026,
          "nilai": 3.32
        }
      ],
      "slope": -0.2237,
      "intercept": 455.66,
      "r2_score": 0.1386,
      "mse": 2.565,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.23,
      "perubahan_terakhir": -0.3,
      "proyeksi_linear_2026": 2.45,
      "proyeksi_wma3_2026": 3.32,
      "proyeksi_dataset_2026": 3.32,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.648,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "persamaan_regresi": "y = -0.224·t + (455.66)"
    },
    {
      "kode_wilayah": 1225,
      "nama_wilayah": "Nias Barat",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 4.83
        },
        {
          "tahun": 2017,
          "nilai": 4.81
        },
        {
          "tahun": 2018,
          "nilai": 4.77
        },
        {
          "tahun": 2019,
          "nilai": 4.82
        },
        {
          "tahun": 2020,
          "nilai": 1.66
        },
        {
          "tahun": 2021,
          "nilai": 2.26
        },
        {
          "tahun": 2022,
          "nilai": 3.01
        },
        {
          "tahun": 2023,
          "nilai": 3.72
        },
        {
          "tahun": 2024,
          "nilai": 3.89
        },
        {
          "tahun": 2025,
          "nilai": 2.23
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.02
        },
        {
          "tahun": 2018,
          "nilai": -0.04
        },
        {
          "tahun": 2019,
          "nilai": 0.05
        },
        {
          "tahun": 2020,
          "nilai": -3.16
        },
        {
          "tahun": 2021,
          "nilai": 0.6
        },
        {
          "tahun": 2022,
          "nilai": 0.75
        },
        {
          "tahun": 2023,
          "nilai": 0.71
        },
        {
          "tahun": 2024,
          "nilai": 0.17
        },
        {
          "tahun": 2025,
          "nilai": -1.66
        },
        {
          "tahun": 2026,
          "nilai": 0.8,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 4.77
        },
        {
          "tahun": 2017,
          "nilai": 4.53
        },
        {
          "tahun": 2018,
          "nilai": 4.28
        },
        {
          "tahun": 2019,
          "nilai": 4.04
        },
        {
          "tahun": 2020,
          "nilai": 3.8
        },
        {
          "tahun": 2021,
          "nilai": 3.56
        },
        {
          "tahun": 2022,
          "nilai": 3.32
        },
        {
          "tahun": 2023,
          "nilai": 3.07
        },
        {
          "tahun": 2024,
          "nilai": 2.83
        },
        {
          "tahun": 2025,
          "nilai": 2.59
        },
        {
          "tahun": 2026,
          "nilai": 3.03
        }
      ],
      "slope": -0.2419,
      "intercept": 492.44,
      "r2_score": 0.3521,
      "mse": 0.8888,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.29,
      "perubahan_terakhir": -1.66,
      "proyeksi_linear_2026": 2.27,
      "proyeksi_wma3_2026": 3.03,
      "proyeksi_dataset_2026": 3.03,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.862,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "persamaan_regresi": "y = -0.242·t + (492.44)"
    },
    {
      "kode_wilayah": 1278,
      "nama_wilayah": "Gunungsitoli",
      "tingkat_wilayah": "Kabupaten/Kota",
      "indikator": "pertumbuhan",
      "label": "Pertumbuhan Ekonomi",
      "satuan": "%",
      "yoy_unit": "pp",
      "data": [
        {
          "tahun": 2016,
          "nilai": 6.03
        },
        {
          "tahun": 2017,
          "nilai": 6.01
        },
        {
          "tahun": 2018,
          "nilai": 6.03
        },
        {
          "tahun": 2019,
          "nilai": 6.05
        },
        {
          "tahun": 2020,
          "nilai": 0.38
        },
        {
          "tahun": 2021,
          "nilai": 2.25
        },
        {
          "tahun": 2022,
          "nilai": 3.11
        },
        {
          "tahun": 2023,
          "nilai": 3.69
        },
        {
          "tahun": 2024,
          "nilai": 3.84
        },
        {
          "tahun": 2025,
          "nilai": 3.43
        }
      ],
      "yoy_data": [
        {
          "tahun": 2017,
          "nilai": -0.02
        },
        {
          "tahun": 2018,
          "nilai": 0.02
        },
        {
          "tahun": 2019,
          "nilai": 0.02
        },
        {
          "tahun": 2020,
          "nilai": -5.67
        },
        {
          "tahun": 2021,
          "nilai": 1.87
        },
        {
          "tahun": 2022,
          "nilai": 0.86
        },
        {
          "tahun": 2023,
          "nilai": 0.58
        },
        {
          "tahun": 2024,
          "nilai": 0.15
        },
        {
          "tahun": 2025,
          "nilai": -0.41
        },
        {
          "tahun": 2026,
          "nilai": 0.18,
          "is_forecast": true
        }
      ],
      "fitted_data": [
        {
          "tahun": 2016,
          "nilai": 5.66
        },
        {
          "tahun": 2017,
          "nilai": 5.31
        },
        {
          "tahun": 2018,
          "nilai": 4.97
        },
        {
          "tahun": 2019,
          "nilai": 4.62
        },
        {
          "tahun": 2020,
          "nilai": 4.27
        },
        {
          "tahun": 2021,
          "nilai": 3.93
        },
        {
          "tahun": 2022,
          "nilai": 3.58
        },
        {
          "tahun": 2023,
          "nilai": 3.23
        },
        {
          "tahun": 2024,
          "nilai": 2.89
        },
        {
          "tahun": 2025,
          "nilai": 2.54
        },
        {
          "tahun": 2026,
          "nilai": 3.61
        }
      ],
      "slope": -0.3469,
      "intercept": 705.01,
      "r2_score": 0.2935,
      "mse": 2.3894,
      "status_tren_ml": "Berisiko Melambat",
      "arah_tren": "Menurun",
      "rata_rata_perubahan": -0.29,
      "perubahan_terakhir": -0.41,
      "proyeksi_linear_2026": 2.17,
      "proyeksi_wma3_2026": 3.61,
      "proyeksi_dataset_2026": 3.61,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.629,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "persamaan_regresi": "y = -0.347·t + (705.01)"
    }
  ]
};

export const REGIONS_DETAIL_2025 = {
  "1201": {
    "kode_wilayah": 1201,
    "nama_wilayah": "Nias",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 3.63,
      "pdrb_adhk": 3072.05,
      "pdrb_adhb": 5668.82,
      "pdrb_perkapita_adhk": 19503.0,
      "ipm_lf": 66.79,
      "kemiskinan": 14.51,
      "tpt": 2.08,
      "tpak": 77.37,
      "share_primer_persen": 60.08,
      "share_sekunder_persen": 9.96,
      "share_tersier_persen": 29.96,
      "pertumbuhan_primer": 3.87,
      "pertumbuhan_sekunder": -1.89,
      "pertumbuhan_tersier": 5.13,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 50.6
    },
    "proyeksi_2026": {
      "rata_rata_3": 3.75,
      "ols": 2.79,
      "wma3": 3.75,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.464,
      "kategori_risiko": "Sedang",
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.03,
        "pdrb_adhk": 2214.15,
        "pdrb_perkapita_adhk": 16174.0,
        "ipm_lf": 59.75,
        "kemiskinan": 17.64,
        "tpt": 1.24,
        "tpak": 78.02
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.01,
        "pdrb_adhk": 2325.01,
        "pdrb_perkapita_adhk": 16898.0,
        "ipm_lf": 60.21,
        "kemiskinan": 18.11,
        "tpt": 1.19,
        "tpak": 81.44
      },
      {
        "tahun": 2018,
        "pertumbuhan": 4.95,
        "pdrb_adhk": 2440.16,
        "pdrb_perkapita_adhk": 17643.0,
        "ipm_lf": 60.82,
        "kemiskinan": 16.37,
        "tpt": 1.61,
        "tpak": 81.63
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.04,
        "pdrb_adhk": 2563.03,
        "pdrb_perkapita_adhk": 17832.0,
        "ipm_lf": 61.65,
        "kemiskinan": 15.94,
        "tpt": 1.09,
        "tpak": 84.79
      },
      {
        "tahun": 2020,
        "pertumbuhan": 1.8,
        "pdrb_adhk": 2609.14,
        "pdrb_perkapita_adhk": 17833.32,
        "ipm_lf": 62.55,
        "kemiskinan": 16.6,
        "tpt": 3.49,
        "tpak": 81.16
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.21,
        "pdrb_adhk": 2666.86,
        "pdrb_perkapita_adhk": 17838.5,
        "ipm_lf": 63.37,
        "kemiskinan": 16.82,
        "tpt": 3.12,
        "tpak": 81.79
      },
      {
        "tahun": 2022,
        "pertumbuhan": 3.06,
        "pdrb_adhk": 2748.38,
        "pdrb_perkapita_adhk": 18128.21,
        "ipm_lf": 64.3,
        "kemiskinan": 16.0,
        "tpt": 2.81,
        "tpak": 84.5
      },
      {
        "tahun": 2023,
        "pertumbuhan": 3.82,
        "pdrb_adhk": 2853.24,
        "pdrb_perkapita_adhk": 18568.76,
        "ipm_lf": 65.15,
        "kemiskinan": 15.1,
        "tpt": 2.31,
        "tpak": 81.68
      },
      {
        "tahun": 2024,
        "pertumbuhan": 3.89,
        "pdrb_adhk": 2964.34,
        "pdrb_perkapita_adhk": 19047.48,
        "ipm_lf": 66.13,
        "kemiskinan": 14.89,
        "tpt": 2.1,
        "tpak": 82.45
      },
      {
        "tahun": 2025,
        "pertumbuhan": 3.63,
        "pdrb_adhk": 3072.05,
        "pdrb_perkapita_adhk": 19503.0,
        "ipm_lf": 66.79,
        "kemiskinan": 14.51,
        "tpt": 2.08,
        "tpak": 77.37
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 1554.99,
        "share_persen": 50.62,
        "pertumbuhan": 3.71
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 372.82,
        "share_persen": 12.14,
        "pertumbuhan": 6.01
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 296.6,
        "share_persen": 9.65,
        "pertumbuhan": -2.03
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 290.56,
        "share_persen": 9.46,
        "pertumbuhan": 4.73
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 268.77,
        "share_persen": 8.75,
        "pertumbuhan": 4.86
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 55.67,
        "share_persen": 1.81,
        "pertumbuhan": 6.29
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 54.88,
        "share_persen": 1.79,
        "pertumbuhan": 4.9
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 43.5,
        "share_persen": 1.42,
        "pertumbuhan": 4.23
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 43.1,
        "share_persen": 1.4,
        "pertumbuhan": 3.17
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 42.69,
        "share_persen": 1.39,
        "pertumbuhan": 4.16
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 22.51,
        "share_persen": 0.73,
        "pertumbuhan": 2.55
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 8.56,
        "share_persen": 0.28,
        "pertumbuhan": -1.99
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 5.97,
        "share_persen": 0.19,
        "pertumbuhan": 3.02
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 5.94,
        "share_persen": 0.19,
        "pertumbuhan": 4.06
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 3.11,
        "share_persen": 0.1,
        "pertumbuhan": 1.07
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 1.97,
        "share_persen": 0.06,
        "pertumbuhan": 2.41
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 0.42,
        "share_persen": 0.01,
        "pertumbuhan": 3.16
      }
    ]
  },
  "1202": {
    "kode_wilayah": 1202,
    "nama_wilayah": "Mandailing Natal",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.38,
      "pdrb_adhk": 11483.69,
      "pdrb_adhb": 22043.92,
      "pdrb_perkapita_adhk": 22362.0,
      "ipm_lf": 74.26,
      "kemiskinan": 7.91,
      "tpt": 7.18,
      "tpak": 71.49,
      "share_primer_persen": 50.47,
      "share_sekunder_persen": 21.18,
      "share_tersier_persen": 28.35,
      "pertumbuhan_primer": 4.48,
      "pertumbuhan_sekunder": 2.56,
      "pertumbuhan_tersier": 5.61,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 49.7
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.62,
      "ols": 3.47,
      "wma3": 4.62,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.331,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 6.18,
        "pdrb_adhk": 7933.13,
        "pdrb_perkapita_adhk": 18224.0,
        "ipm_lf": 64.55,
        "kemiskinan": 10.98,
        "tpt": 6.0,
        "tpak": 73.23
      },
      {
        "tahun": 2017,
        "pertumbuhan": 6.09,
        "pdrb_adhk": 8416.5,
        "pdrb_perkapita_adhk": 19150.0,
        "ipm_lf": 65.13,
        "kemiskinan": 11.02,
        "tpt": 5.75,
        "tpak": 76.44
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.79,
        "pdrb_adhk": 8904.14,
        "pdrb_perkapita_adhk": 20077.0,
        "ipm_lf": 65.83,
        "kemiskinan": 9.58,
        "tpt": 4.44,
        "tpak": 73.64
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.3,
        "pdrb_adhk": 9376.46,
        "pdrb_perkapita_adhk": 20885.0,
        "ipm_lf": 66.52,
        "kemiskinan": 9.11,
        "tpt": 6.35,
        "tpak": 71.35
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.94,
        "pdrb_adhk": 9288.65,
        "pdrb_perkapita_adhk": 19713.55,
        "ipm_lf": 70.89,
        "kemiskinan": 9.18,
        "tpt": 6.5,
        "tpak": 65.94
      },
      {
        "tahun": 2021,
        "pertumbuhan": 3.2,
        "pdrb_adhk": 9585.9,
        "pdrb_perkapita_adhk": 19984.28,
        "ipm_lf": 71.31,
        "kemiskinan": 9.49,
        "tpt": 6.12,
        "tpak": 69.79
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.34,
        "pdrb_adhk": 10001.97,
        "pdrb_perkapita_adhk": 20478.25,
        "ipm_lf": 72.17,
        "kemiskinan": 8.92,
        "tpt": 7.64,
        "tpak": 71.15
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.93,
        "pdrb_adhk": 10494.85,
        "pdrb_perkapita_adhk": 21117.45,
        "ipm_lf": 72.65,
        "kemiskinan": 8.86,
        "tpt": 7.45,
        "tpak": 63.07
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.83,
        "pdrb_adhk": 11001.61,
        "pdrb_perkapita_adhk": 21769.85,
        "ipm_lf": 73.44,
        "kemiskinan": 8.69,
        "tpt": 7.22,
        "tpak": 64.42
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.38,
        "pdrb_adhk": 11483.69,
        "pdrb_perkapita_adhk": 22362.0,
        "ipm_lf": 74.26,
        "kemiskinan": 7.91,
        "tpt": 7.18,
        "tpak": 71.49
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 5704.83,
        "share_persen": 49.68,
        "pertumbuhan": 4.47
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1452.75,
        "share_persen": 12.65,
        "pertumbuhan": 5.99
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 1243.08,
        "share_persen": 10.82,
        "pertumbuhan": -0.11
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 1160.77,
        "share_persen": 10.11,
        "pertumbuhan": 4.1
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 723.03,
        "share_persen": 6.3,
        "pertumbuhan": 4.41
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 244.58,
        "share_persen": 2.13,
        "pertumbuhan": 7.84
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 224.65,
        "share_persen": 1.96,
        "pertumbuhan": 11.41
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 148.35,
        "share_persen": 1.29,
        "pertumbuhan": -2.49
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 145.98,
        "share_persen": 1.27,
        "pertumbuhan": 3.24
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 110.07,
        "share_persen": 0.96,
        "pertumbuhan": 7.61
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 95.39,
        "share_persen": 0.83,
        "pertumbuhan": 7.96
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 95.27,
        "share_persen": 0.83,
        "pertumbuhan": 3.34
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 90.9,
        "share_persen": 0.79,
        "pertumbuhan": 5.23
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 26.29,
        "share_persen": 0.23,
        "pertumbuhan": 164.93
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 11.34,
        "share_persen": 0.1,
        "pertumbuhan": 4.23
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 4.26,
        "share_persen": 0.04,
        "pertumbuhan": 8.47
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 2.14,
        "share_persen": 0.02,
        "pertumbuhan": -0.13
      }
    ]
  },
  "1203": {
    "kode_wilayah": 1203,
    "nama_wilayah": "Tapanuli Selatan",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.39,
      "pdrb_adhk": 12129.95,
      "pdrb_adhb": 23638.0,
      "pdrb_perkapita_adhk": 37867.0,
      "ipm_lf": 75.78,
      "kemiskinan": 6.16,
      "tpt": 3.35,
      "tpak": 75.35,
      "share_primer_persen": 57.32,
      "share_sekunder_persen": 16.52,
      "share_tersier_persen": 26.16,
      "pertumbuhan_primer": 4.65,
      "pertumbuhan_sekunder": 1.91,
      "pertumbuhan_tersier": 5.42,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 47.5
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.75,
      "ols": 4.17,
      "wma3": 4.75,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.291,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.12,
        "pdrb_adhk": 8314.69,
        "pdrb_perkapita_adhk": 30029.0,
        "ipm_lf": 68.04,
        "kemiskinan": 11.15,
        "tpt": 6.05,
        "tpak": 75.43
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.21,
        "pdrb_adhk": 8748.18,
        "pdrb_perkapita_adhk": 31402.0,
        "ipm_lf": 68.69,
        "kemiskinan": 10.6,
        "tpt": 5.8,
        "tpak": 78.73
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.19,
        "pdrb_adhk": 9201.96,
        "pdrb_perkapita_adhk": 32831.0,
        "ipm_lf": 69.1,
        "kemiskinan": 9.16,
        "tpt": 5.27,
        "tpak": 76.93
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.23,
        "pdrb_adhk": 9683.66,
        "pdrb_perkapita_adhk": 34333.0,
        "ipm_lf": 69.75,
        "kemiskinan": 8.6,
        "tpt": 4.17,
        "tpak": 75.34
      },
      {
        "tahun": 2020,
        "pertumbuhan": 0.39,
        "pdrb_adhk": 9721.77,
        "pdrb_perkapita_adhk": 32405.69,
        "ipm_lf": 73.16,
        "kemiskinan": 8.47,
        "tpt": 4.42,
        "tpak": 78.54
      },
      {
        "tahun": 2021,
        "pertumbuhan": 3.24,
        "pdrb_adhk": 10036.71,
        "pdrb_perkapita_adhk": 32975.91,
        "ipm_lf": 73.37,
        "kemiskinan": 8.8,
        "tpt": 4.0,
        "tpak": 74.38
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.78,
        "pdrb_adhk": 10516.04,
        "pdrb_perkapita_adhk": 34088.97,
        "ipm_lf": 73.96,
        "kemiskinan": 8.07,
        "tpt": 3.65,
        "tpak": 74.53
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.11,
        "pdrb_adhk": 11053.87,
        "pdrb_perkapita_adhk": 35367.85,
        "ipm_lf": 74.58,
        "kemiskinan": 7.01,
        "tpt": 3.49,
        "tpak": 75.64
      },
      {
        "tahun": 2024,
        "pertumbuhan": 5.12,
        "pdrb_adhk": 11620.33,
        "pdrb_perkapita_adhk": 36716.74,
        "ipm_lf": 75.18,
        "kemiskinan": 6.92,
        "tpt": 3.41,
        "tpak": 75.68
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.39,
        "pdrb_adhk": 12129.95,
        "pdrb_perkapita_adhk": 37867.0,
        "ipm_lf": 75.78,
        "kemiskinan": 6.16,
        "tpt": 3.35,
        "tpak": 75.35
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 5757.04,
        "share_persen": 47.46,
        "pertumbuhan": 5.69
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1466.92,
        "share_persen": 12.09,
        "pertumbuhan": 6.29
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 1262.53,
        "share_persen": 10.41,
        "pertumbuhan": 0.68
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 1195.76,
        "share_persen": 9.86,
        "pertumbuhan": -0.1
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 722.62,
        "share_persen": 5.96,
        "pertumbuhan": 4.1
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 653.28,
        "share_persen": 5.39,
        "pertumbuhan": 0.95
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 242.63,
        "share_persen": 2.0,
        "pertumbuhan": 8.26
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 215.2,
        "share_persen": 1.77,
        "pertumbuhan": 10.82
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 186.02,
        "share_persen": 1.53,
        "pertumbuhan": 6.07
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 102.83,
        "share_persen": 0.85,
        "pertumbuhan": 7.87
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 99.57,
        "share_persen": 0.82,
        "pertumbuhan": 1.82
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 100.03,
        "share_persen": 0.82,
        "pertumbuhan": 7.53
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 96.32,
        "share_persen": 0.79,
        "pertumbuhan": 3.11
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 10.63,
        "share_persen": 0.09,
        "pertumbuhan": 5.17
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 8.37,
        "share_persen": 0.07,
        "pertumbuhan": 0.95
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 6.14,
        "share_persen": 0.05,
        "pertumbuhan": 10.39
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 4.05,
        "share_persen": 0.03,
        "pertumbuhan": 4.05
      }
    ]
  },
  "1204": {
    "kode_wilayah": 1204,
    "nama_wilayah": "Tapanuli Tengah",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 3.25,
      "pdrb_adhk": 8347.56,
      "pdrb_adhb": 14559.65,
      "pdrb_perkapita_adhk": 20718.0,
      "ipm_lf": 73.97,
      "kemiskinan": 11.03,
      "tpt": 7.21,
      "tpak": 77.51,
      "share_primer_persen": 48.98,
      "share_sekunder_persen": 21.14,
      "share_tersier_persen": 29.88,
      "pertumbuhan_primer": 4.61,
      "pertumbuhan_sekunder": 0.92,
      "pertumbuhan_tersier": 2.76,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 48.7
    },
    "proyeksi_2026": {
      "rata_rata_3": 3.71,
      "ols": 2.87,
      "wma3": 3.71,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.576,
      "kategori_risiko": "Sedang",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.12,
        "pdrb_adhk": 6032.21,
        "pdrb_perkapita_adhk": 16901.0,
        "ipm_lf": 67.27,
        "kemiskinan": 14.58,
        "tpt": 7.71,
        "tpak": 65.47
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.24,
        "pdrb_adhk": 6348.44,
        "pdrb_perkapita_adhk": 17455.0,
        "ipm_lf": 67.96,
        "kemiskinan": 14.66,
        "tpt": 7.39,
        "tpak": 68.34
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.2,
        "pdrb_adhk": 6678.25,
        "pdrb_perkapita_adhk": 18041.0,
        "ipm_lf": 68.27,
        "kemiskinan": 13.17,
        "tpt": 6.42,
        "tpak": 75.56
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.18,
        "pdrb_adhk": 7024.15,
        "pdrb_perkapita_adhk": 18426.0,
        "ipm_lf": 68.86,
        "kemiskinan": 12.53,
        "tpt": 7.29,
        "tpak": 71.67
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.76,
        "pdrb_adhk": 6970.58,
        "pdrb_perkapita_adhk": 19159.57,
        "ipm_lf": 71.1,
        "kemiskinan": 12.38,
        "tpt": 7.54,
        "tpak": 70.91
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.56,
        "pdrb_adhk": 7149.28,
        "pdrb_perkapita_adhk": 19280.7,
        "ipm_lf": 71.48,
        "kemiskinan": 12.67,
        "tpt": 7.24,
        "tpak": 75.05
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.18,
        "pdrb_adhk": 7447.83,
        "pdrb_perkapita_adhk": 19658.95,
        "ipm_lf": 72.18,
        "kemiskinan": 11.71,
        "tpt": 7.97,
        "tpak": 76.51
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.23,
        "pdrb_adhk": 7762.58,
        "pdrb_perkapita_adhk": 20063.78,
        "ipm_lf": 72.77,
        "kemiskinan": 11.5,
        "tpt": 7.81,
        "tpak": 74.52
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.15,
        "pdrb_adhk": 8084.42,
        "pdrb_perkapita_adhk": 20471.54,
        "ipm_lf": 73.34,
        "kemiskinan": 11.8,
        "tpt": 7.45,
        "tpak": 75.72
      },
      {
        "tahun": 2025,
        "pertumbuhan": 3.25,
        "pdrb_adhk": 8347.56,
        "pdrb_perkapita_adhk": 20718.0,
        "ipm_lf": 73.97,
        "kemiskinan": 11.03,
        "tpt": 7.21,
        "tpak": 77.51
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 4064.47,
        "share_persen": 48.69,
        "pertumbuhan": 4.62
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1051.29,
        "share_persen": 12.59,
        "pertumbuhan": 3.97
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 871.22,
        "share_persen": 10.44,
        "pertumbuhan": 1.88
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 838.63,
        "share_persen": 10.05,
        "pertumbuhan": -0.01
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 613.11,
        "share_persen": 7.34,
        "pertumbuhan": -0.36
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 190.35,
        "share_persen": 2.28,
        "pertumbuhan": 1.03
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 185.49,
        "share_persen": 2.22,
        "pertumbuhan": 6.89
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 133.54,
        "share_persen": 1.6,
        "pertumbuhan": 4.61
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 95.63,
        "share_persen": 1.15,
        "pertumbuhan": 1.52
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 84.02,
        "share_persen": 1.01,
        "pertumbuhan": 1.49
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 74.23,
        "share_persen": 0.89,
        "pertumbuhan": 3.65
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 45.33,
        "share_persen": 0.54,
        "pertumbuhan": 0.28
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 31.27,
        "share_persen": 0.37,
        "pertumbuhan": 8.44
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 26.78,
        "share_persen": 0.32,
        "pertumbuhan": 5.56
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 24.38,
        "share_persen": 0.29,
        "pertumbuhan": 2.86
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 9.4,
        "share_persen": 0.11,
        "pertumbuhan": -0.07
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 8.43,
        "share_persen": 0.1,
        "pertumbuhan": 1.9
      }
    ]
  },
  "1205": {
    "kode_wilayah": 1205,
    "nama_wilayah": "Tapanuli Utara",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.58,
      "pdrb_adhk": 7248.51,
      "pdrb_adhb": 12051.74,
      "pdrb_perkapita_adhk": 21908.0,
      "ipm_lf": 78.09,
      "kemiskinan": 7.47,
      "tpt": 1.1,
      "tpak": 82.91,
      "share_primer_persen": 44.81,
      "share_sekunder_persen": 15.14,
      "share_tersier_persen": 40.06,
      "pertumbuhan_primer": 3.84,
      "pertumbuhan_sekunder": 0.94,
      "pertumbuhan_tersier": 6.88,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.7
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.67,
      "ols": 4.44,
      "wma3": 4.67,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.386,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 4.12,
        "pdrb_adhk": 5070.19,
        "pdrb_perkapita_adhk": 17151.0,
        "ipm_lf": 71.96,
        "kemiskinan": 11.25,
        "tpt": 1.97,
        "tpak": 81.37
      },
      {
        "tahun": 2017,
        "pertumbuhan": 4.15,
        "pdrb_adhk": 5280.69,
        "pdrb_perkapita_adhk": 17732.0,
        "ipm_lf": 72.38,
        "kemiskinan": 11.35,
        "tpt": 1.89,
        "tpak": 84.93
      },
      {
        "tahun": 2018,
        "pertumbuhan": 4.35,
        "pdrb_adhk": 5510.19,
        "pdrb_perkapita_adhk": 18375.0,
        "ipm_lf": 72.91,
        "kemiskinan": 9.75,
        "tpt": 1.43,
        "tpak": 83.82
      },
      {
        "tahun": 2019,
        "pertumbuhan": 4.62,
        "pdrb_adhk": 5764.94,
        "pdrb_perkapita_adhk": 19052.0,
        "ipm_lf": 73.33,
        "kemiskinan": 9.48,
        "tpt": 1.34,
        "tpak": 81.74
      },
      {
        "tahun": 2020,
        "pertumbuhan": 1.5,
        "pdrb_adhk": 5851.4,
        "pdrb_perkapita_adhk": 18757.26,
        "ipm_lf": 75.77,
        "kemiskinan": 9.37,
        "tpt": 2.94,
        "tpak": 82.18
      },
      {
        "tahun": 2021,
        "pertumbuhan": 3.54,
        "pdrb_adhk": 6058.35,
        "pdrb_perkapita_adhk": 19214.31,
        "ipm_lf": 76.06,
        "kemiskinan": 9.72,
        "tpt": 1.54,
        "tpak": 82.63
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.25,
        "pdrb_adhk": 6315.72,
        "pdrb_perkapita_adhk": 19784.98,
        "ipm_lf": 76.43,
        "kemiskinan": 8.93,
        "tpt": 1.07,
        "tpak": 81.07
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.75,
        "pdrb_adhk": 6615.95,
        "pdrb_perkapita_adhk": 20476.34,
        "ipm_lf": 76.86,
        "kemiskinan": 8.54,
        "tpt": 1.03,
        "tpak": 81.2
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.77,
        "pdrb_adhk": 6931.24,
        "pdrb_perkapita_adhk": 21196.91,
        "ipm_lf": 77.48,
        "kemiskinan": 8.21,
        "tpt": 1.21,
        "tpak": 83.69
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.58,
        "pdrb_adhk": 7248.51,
        "pdrb_perkapita_adhk": 21908.0,
        "ipm_lf": 78.09,
        "kemiskinan": 7.47,
        "tpt": 1.1,
        "tpak": 82.91
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 3241.99,
        "share_persen": 44.73,
        "pertumbuhan": 3.84
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1105.43,
        "share_persen": 15.25,
        "pertumbuhan": 7.62
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 923.64,
        "share_persen": 12.74,
        "pertumbuhan": 0.01
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 668.36,
        "share_persen": 9.22,
        "pertumbuhan": 2.72
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 397.53,
        "share_persen": 5.48,
        "pertumbuhan": 14.01
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 189.12,
        "share_persen": 2.61,
        "pertumbuhan": 8.49
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 156.5,
        "share_persen": 2.16,
        "pertumbuhan": 6.06
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 143.6,
        "share_persen": 1.98,
        "pertumbuhan": 3.63
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 130.73,
        "share_persen": 1.8,
        "pertumbuhan": 7.79
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 108.65,
        "share_persen": 1.5,
        "pertumbuhan": 3.14
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 74.26,
        "share_persen": 1.02,
        "pertumbuhan": 6.46
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 54.42,
        "share_persen": 0.75,
        "pertumbuhan": 7.09
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 21.63,
        "share_persen": 0.3,
        "pertumbuhan": 5.72
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 9.79,
        "share_persen": 0.14,
        "pertumbuhan": 15.03
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 9.75,
        "share_persen": 0.13,
        "pertumbuhan": 3.77
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 7.2,
        "share_persen": 0.1,
        "pertumbuhan": 1.23
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 5.92,
        "share_persen": 0.08,
        "pertumbuhan": 4.38
      }
    ]
  },
  "1206": {
    "kode_wilayah": 1206,
    "nama_wilayah": "Toba",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.1,
      "pdrb_adhk": 6743.59,
      "pdrb_adhb": 10831.86,
      "pdrb_perkapita_adhk": 30711.0,
      "ipm_lf": 79.17,
      "kemiskinan": 7.21,
      "tpt": 1.0,
      "tpak": 78.31,
      "share_primer_persen": 31.03,
      "share_sekunder_persen": 24.29,
      "share_tersier_persen": 44.68,
      "pertumbuhan_primer": 4.41,
      "pertumbuhan_sekunder": -0.88,
      "pertumbuhan_tersier": 6.79,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 30.7
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.48,
      "ols": 3.85,
      "wma3": 4.48,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.411,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 4.76,
        "pdrb_adhk": 4767.98,
        "pdrb_perkapita_adhk": 26387.0,
        "ipm_lf": 73.61,
        "kemiskinan": 10.08,
        "tpt": 2.27,
        "tpak": 76.93
      },
      {
        "tahun": 2017,
        "pertumbuhan": 4.9,
        "pdrb_adhk": 5001.43,
        "pdrb_perkapita_adhk": 27512.0,
        "ipm_lf": 73.87,
        "kemiskinan": 10.19,
        "tpt": 2.18,
        "tpak": 80.3
      },
      {
        "tahun": 2018,
        "pertumbuhan": 4.96,
        "pdrb_adhk": 5249.25,
        "pdrb_perkapita_adhk": 28736.0,
        "ipm_lf": 74.48,
        "kemiskinan": 8.67,
        "tpt": 2.14,
        "tpak": 79.97
      },
      {
        "tahun": 2019,
        "pertumbuhan": 4.85,
        "pdrb_adhk": 5503.76,
        "pdrb_perkapita_adhk": 29982.0,
        "ipm_lf": 74.92,
        "kemiskinan": 8.6,
        "tpt": 1.26,
        "tpak": 82.06
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.27,
        "pdrb_adhk": 5488.92,
        "pdrb_perkapita_adhk": 26728.92,
        "ipm_lf": 76.81,
        "kemiskinan": 8.71,
        "tpt": 2.5,
        "tpak": 81.21
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.92,
        "pdrb_adhk": 5649.1,
        "pdrb_perkapita_adhk": 27153.27,
        "ipm_lf": 77.03,
        "kemiskinan": 8.99,
        "tpt": 0.83,
        "tpak": 80.38
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.24,
        "pdrb_adhk": 5888.38,
        "pdrb_perkapita_adhk": 27912.29,
        "ipm_lf": 77.58,
        "kemiskinan": 8.89,
        "tpt": 1.39,
        "tpak": 79.04
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.93,
        "pdrb_adhk": 6178.95,
        "pdrb_perkapita_adhk": 28893.85,
        "ipm_lf": 77.83,
        "kemiskinan": 8.04,
        "tpt": 1.3,
        "tpak": 80.87
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.84,
        "pdrb_adhk": 6478.13,
        "pdrb_perkapita_adhk": 29891.69,
        "ipm_lf": 78.44,
        "kemiskinan": 8.07,
        "tpt": 1.09,
        "tpak": 82.57
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.1,
        "pdrb_adhk": 6743.59,
        "pdrb_perkapita_adhk": 30711.0,
        "ipm_lf": 79.17,
        "kemiskinan": 7.21,
        "tpt": 1.0,
        "tpak": 78.31
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 2071.57,
        "share_persen": 30.72,
        "pertumbuhan": 4.41
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1283.27,
        "share_persen": 19.03,
        "pertumbuhan": 10.91
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 929.46,
        "share_persen": 13.78,
        "pertumbuhan": -0.02
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 698.78,
        "share_persen": 10.36,
        "pertumbuhan": -2.06
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 559.76,
        "share_persen": 8.3,
        "pertumbuhan": -0.02
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 210.54,
        "share_persen": 3.12,
        "pertumbuhan": 5.52
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 210.72,
        "share_persen": 3.12,
        "pertumbuhan": 9.81
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 197.1,
        "share_persen": 2.92,
        "pertumbuhan": 5.48
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 192.56,
        "share_persen": 2.86,
        "pertumbuhan": 3.63
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 119.2,
        "share_persen": 1.77,
        "pertumbuhan": 6.59
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 119.23,
        "share_persen": 1.77,
        "pertumbuhan": 5.26
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 55.66,
        "share_persen": 0.83,
        "pertumbuhan": 3.82
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 54.77,
        "share_persen": 0.81,
        "pertumbuhan": 5.52
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 20.75,
        "share_persen": 0.31,
        "pertumbuhan": 4.3
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 10.3,
        "share_persen": 0.15,
        "pertumbuhan": 4.06
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 6.4,
        "share_persen": 0.09,
        "pertumbuhan": 3.3
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 3.51,
        "share_persen": 0.05,
        "pertumbuhan": 4.45
      }
    ]
  },
  "1207": {
    "kode_wilayah": 1207,
    "nama_wilayah": "Labuhan Batu",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.18,
      "pdrb_adhk": 29092.77,
      "pdrb_adhb": 54829.28,
      "pdrb_perkapita_adhk": 55200.0,
      "ipm_lf": 75.79,
      "kemiskinan": 7.37,
      "tpt": 5.53,
      "tpak": 66.21,
      "share_primer_persen": 31.41,
      "share_sekunder_persen": 38.09,
      "share_tersier_persen": 30.5,
      "pertumbuhan_primer": 2.44,
      "pertumbuhan_sekunder": 4.0,
      "pertumbuhan_tersier": 6.29,
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 30.8
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.61,
      "ols": 4.16,
      "wma3": 4.61,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.515,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.06,
        "pdrb_adhk": 20046.02,
        "pdrb_perkapita_adhk": 42605.0,
        "ipm_lf": 70.5,
        "kemiskinan": 8.95,
        "tpt": 7.39,
        "tpak": 53.79
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.0,
        "pdrb_adhk": 21048.17,
        "pdrb_perkapita_adhk": 43979.0,
        "ipm_lf": 71.0,
        "kemiskinan": 8.89,
        "tpt": 7.09,
        "tpak": 56.15
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.06,
        "pdrb_adhk": 22112.34,
        "pdrb_perkapita_adhk": 45454.0,
        "ipm_lf": 71.39,
        "kemiskinan": 8.61,
        "tpt": 7.0,
        "tpak": 68.11
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.07,
        "pdrb_adhk": 23232.71,
        "pdrb_perkapita_adhk": 46517.0,
        "ipm_lf": 71.94,
        "kemiskinan": 8.44,
        "tpt": 5.71,
        "tpak": 62.69
      },
      {
        "tahun": 2020,
        "pertumbuhan": 0.09,
        "pdrb_adhk": 23252.75,
        "pdrb_perkapita_adhk": 47272.34,
        "ipm_lf": 73.08,
        "kemiskinan": 8.44,
        "tpt": 6.05,
        "tpak": 64.91
      },
      {
        "tahun": 2021,
        "pertumbuhan": 3.85,
        "pdrb_adhk": 24147.56,
        "pdrb_perkapita_adhk": 48315.51,
        "ipm_lf": 73.16,
        "kemiskinan": 8.74,
        "tpt": 5.66,
        "tpak": 61.84
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.8,
        "pdrb_adhk": 25305.99,
        "pdrb_perkapita_adhk": 49923.23,
        "ipm_lf": 73.96,
        "kemiskinan": 8.26,
        "tpt": 6.9,
        "tpak": 63.51
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.03,
        "pdrb_adhk": 26579.28,
        "pdrb_perkapita_adhk": 51728.18,
        "ipm_lf": 74.7,
        "kemiskinan": 7.99,
        "tpt": 5.99,
        "tpak": 64.84
      },
      {
        "tahun": 2024,
        "pertumbuhan": 5.06,
        "pdrb_adhk": 27924.86,
        "pdrb_perkapita_adhk": 53645.43,
        "ipm_lf": 75.2,
        "kemiskinan": 7.84,
        "tpt": 5.9,
        "tpak": 65.46
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.18,
        "pdrb_adhk": 29092.77,
        "pdrb_perkapita_adhk": 55200.0,
        "ipm_lf": 75.79,
        "kemiskinan": 7.37,
        "tpt": 5.53,
        "tpak": 66.21
      }
    ],
    "sektor_17": [
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 8962.45,
        "share_persen": 30.81,
        "pertumbuhan": 4.97
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 8926.66,
        "share_persen": 30.68,
        "pertumbuhan": 2.4
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 5187.21,
        "share_persen": 17.83,
        "pertumbuhan": 7.32
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 2086.48,
        "share_persen": 7.17,
        "pertumbuhan": -0.04
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 725.64,
        "share_persen": 2.49,
        "pertumbuhan": 11.02
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 681.2,
        "share_persen": 2.34,
        "pertumbuhan": -6.93
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 539.19,
        "share_persen": 1.85,
        "pertumbuhan": 4.65
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 533.01,
        "share_persen": 1.83,
        "pertumbuhan": 9.78
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 413.87,
        "share_persen": 1.42,
        "pertumbuhan": 8.07
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 320.65,
        "share_persen": 1.1,
        "pertumbuhan": 5.3
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 281.59,
        "share_persen": 0.97,
        "pertumbuhan": 7.69
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 211.55,
        "share_persen": 0.73,
        "pertumbuhan": 3.86
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 118.25,
        "share_persen": 0.41,
        "pertumbuhan": 6.12
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 43.3,
        "share_persen": 0.15,
        "pertumbuhan": 6.02
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 28.75,
        "share_persen": 0.1,
        "pertumbuhan": 5.97
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 22.68,
        "share_persen": 0.08,
        "pertumbuhan": 4.91
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 10.29,
        "share_persen": 0.04,
        "pertumbuhan": 9.19
      }
    ]
  },
  "1208": {
    "kode_wilayah": 1208,
    "nama_wilayah": "Asahan",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.6,
      "pdrb_adhk": 32783.93,
      "pdrb_adhb": 63144.24,
      "pdrb_perkapita_adhk": 39758.0,
      "ipm_lf": 75.13,
      "kemiskinan": 7.18,
      "tpt": 5.46,
      "tpak": 69.12,
      "share_primer_persen": 45.33,
      "share_sekunder_persen": 24.64,
      "share_tersier_persen": 30.03,
      "pertumbuhan_primer": 4.6,
      "pertumbuhan_sekunder": 3.13,
      "pertumbuhan_tersier": 5.84,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 45.1
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.67,
      "ols": 3.91,
      "wma3": 4.67,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.296,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.62,
        "pdrb_adhk": 22302.7,
        "pdrb_perkapita_adhk": 31294.0,
        "ipm_lf": 68.71,
        "kemiskinan": 11.86,
        "tpt": 6.21,
        "tpak": 61.31
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.48,
        "pdrb_adhk": 23525.35,
        "pdrb_perkapita_adhk": 32732.0,
        "ipm_lf": 69.1,
        "kemiskinan": 11.67,
        "tpt": 5.95,
        "tpak": 64.0
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.61,
        "pdrb_adhk": 24844.87,
        "pdrb_perkapita_adhk": 34298.0,
        "ipm_lf": 69.49,
        "kemiskinan": 10.25,
        "tpt": 5.2,
        "tpak": 67.8
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.64,
        "pdrb_adhk": 26245.24,
        "pdrb_perkapita_adhk": 35853.0,
        "ipm_lf": 69.92,
        "kemiskinan": 9.68,
        "tpt": 6.8,
        "tpak": 65.08
      },
      {
        "tahun": 2020,
        "pertumbuhan": 0.21,
        "pdrb_adhk": 26299.57,
        "pdrb_perkapita_adhk": 34269.17,
        "ipm_lf": 72.35,
        "kemiskinan": 9.04,
        "tpt": 7.24,
        "tpak": 59.62
      },
      {
        "tahun": 2021,
        "pertumbuhan": 3.73,
        "pdrb_adhk": 27279.59,
        "pdrb_perkapita_adhk": 34997.02,
        "ipm_lf": 72.55,
        "kemiskinan": 9.35,
        "tpt": 6.39,
        "tpak": 63.02
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.66,
        "pdrb_adhk": 28550.81,
        "pdrb_perkapita_adhk": 36088.56,
        "ipm_lf": 73.18,
        "kemiskinan": 8.64,
        "tpt": 6.26,
        "tpak": 65.68
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.87,
        "pdrb_adhk": 29941.33,
        "pdrb_perkapita_adhk": 37307.14,
        "ipm_lf": 73.59,
        "kemiskinan": 8.21,
        "tpt": 6.12,
        "tpak": 69.53
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.68,
        "pdrb_adhk": 31341.3,
        "pdrb_perkapita_adhk": 38516.07,
        "ipm_lf": 74.17,
        "kemiskinan": 8.12,
        "tpt": 5.94,
        "tpak": 67.64
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.6,
        "pdrb_adhk": 32783.93,
        "pdrb_perkapita_adhk": 39758.0,
        "ipm_lf": 75.13,
        "kemiskinan": 7.18,
        "tpt": 5.46,
        "tpak": 69.12
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 14800.3,
        "share_persen": 45.14,
        "pertumbuhan": 4.62
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 6256.26,
        "share_persen": 19.08,
        "pertumbuhan": 4.05
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 5670.1,
        "share_persen": 17.3,
        "pertumbuhan": 5.95
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 1775.9,
        "share_persen": 5.42,
        "pertumbuhan": 0.11
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 1256.15,
        "share_persen": 3.83,
        "pertumbuhan": 10.61
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 857.79,
        "share_persen": 2.62,
        "pertumbuhan": 2.31
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 494.8,
        "share_persen": 1.51,
        "pertumbuhan": 2.96
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 428.45,
        "share_persen": 1.31,
        "pertumbuhan": 3.47
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 284.67,
        "share_persen": 0.87,
        "pertumbuhan": 5.96
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 278.55,
        "share_persen": 0.85,
        "pertumbuhan": 7.39
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 194.27,
        "share_persen": 0.59,
        "pertumbuhan": 5.18
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 186.42,
        "share_persen": 0.57,
        "pertumbuhan": 2.01
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 182.21,
        "share_persen": 0.56,
        "pertumbuhan": 4.0
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 59.96,
        "share_persen": 0.18,
        "pertumbuhan": 1.8
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 29.57,
        "share_persen": 0.09,
        "pertumbuhan": 0.62
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 16.13,
        "share_persen": 0.05,
        "pertumbuhan": 0.14
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 12.38,
        "share_persen": 0.04,
        "pertumbuhan": 5.86
      }
    ]
  },
  "1209": {
    "kode_wilayah": 1209,
    "nama_wilayah": "Simalungun",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.73,
      "pdrb_adhk": 34616.99,
      "pdrb_adhb": 64810.17,
      "pdrb_perkapita_adhk": 32428.0,
      "ipm_lf": 76.48,
      "kemiskinan": 6.91,
      "tpt": 4.48,
      "tpak": 74.52,
      "share_primer_persen": 58.78,
      "share_sekunder_persen": 17.35,
      "share_tersier_persen": 23.87,
      "pertumbuhan_primer": 4.09,
      "pertumbuhan_sekunder": 6.45,
      "pertumbuhan_tersier": 5.1,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 58.6
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.84,
      "ols": 4.26,
      "wma3": 4.84,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.296,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.4,
        "pdrb_adhk": 23508.97,
        "pdrb_perkapita_adhk": 27512.0,
        "ipm_lf": 71.48,
        "kemiskinan": 10.81,
        "tpt": 5.86,
        "tpak": 66.52
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.13,
        "pdrb_adhk": 24715.67,
        "pdrb_perkapita_adhk": 28765.0,
        "ipm_lf": 71.83,
        "kemiskinan": 10.65,
        "tpt": 5.62,
        "tpak": 69.43
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.18,
        "pdrb_adhk": 25996.21,
        "pdrb_perkapita_adhk": 30099.0,
        "ipm_lf": 72.49,
        "kemiskinan": 9.31,
        "tpt": 5.11,
        "tpak": 73.21
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.2,
        "pdrb_adhk": 27348.7,
        "pdrb_perkapita_adhk": 31499.0,
        "ipm_lf": 72.98,
        "kemiskinan": 8.81,
        "tpt": 4.36,
        "tpak": 71.52
      },
      {
        "tahun": 2020,
        "pertumbuhan": 1.01,
        "pdrb_adhk": 27625.7,
        "pdrb_perkapita_adhk": 28024.2,
        "ipm_lf": 74.19,
        "kemiskinan": 8.46,
        "tpt": 4.58,
        "tpak": 71.83
      },
      {
        "tahun": 2021,
        "pertumbuhan": 3.7,
        "pdrb_adhk": 28648.78,
        "pdrb_perkapita_adhk": 28552.27,
        "ipm_lf": 74.33,
        "kemiskinan": 8.81,
        "tpt": 4.17,
        "tpak": 72.55
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.68,
        "pdrb_adhk": 29990.35,
        "pdrb_perkapita_adhk": 29409.77,
        "ipm_lf": 74.68,
        "kemiskinan": 8.26,
        "tpt": 5.51,
        "tpak": 69.91
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.07,
        "pdrb_adhk": 31510.63,
        "pdrb_perkapita_adhk": 30418.01,
        "ipm_lf": 75.17,
        "kemiskinan": 7.87,
        "tpt": 5.35,
        "tpak": 72.15
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.89,
        "pdrb_adhk": 33052.35,
        "pdrb_perkapita_adhk": 31423.21,
        "ipm_lf": 75.88,
        "kemiskinan": 7.72,
        "tpt": 5.17,
        "tpak": 71.31
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.73,
        "pdrb_adhk": 34616.99,
        "pdrb_perkapita_adhk": 32428.0,
        "ipm_lf": 76.48,
        "kemiskinan": 6.91,
        "tpt": 4.48,
        "tpak": 74.52
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 20273.93,
        "share_persen": 58.57,
        "pertumbuhan": 4.09
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 4816.21,
        "share_persen": 13.91,
        "pertumbuhan": 6.11
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 3245.99,
        "share_persen": 9.38,
        "pertumbuhan": 8.03
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 2706.27,
        "share_persen": 7.82,
        "pertumbuhan": 4.69
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 1111.85,
        "share_persen": 3.21,
        "pertumbuhan": -0.27
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 620.48,
        "share_persen": 1.79,
        "pertumbuhan": 8.37
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 350.3,
        "share_persen": 1.01,
        "pertumbuhan": 5.18
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 305.83,
        "share_persen": 0.88,
        "pertumbuhan": 3.97
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 301.57,
        "share_persen": 0.87,
        "pertumbuhan": 1.31
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 292.93,
        "share_persen": 0.85,
        "pertumbuhan": 8.04
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 270.82,
        "share_persen": 0.78,
        "pertumbuhan": 5.84
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 129.91,
        "share_persen": 0.38,
        "pertumbuhan": 5.97
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 75.22,
        "share_persen": 0.22,
        "pertumbuhan": 3.31
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 35.1,
        "share_persen": 0.1,
        "pertumbuhan": 1.53
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 27.55,
        "share_persen": 0.08,
        "pertumbuhan": 2.78
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 27.27,
        "share_persen": 0.08,
        "pertumbuhan": 4.41
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 25.76,
        "share_persen": 0.07,
        "pertumbuhan": 3.46
      }
    ]
  },
  "1210": {
    "kode_wilayah": 1210,
    "nama_wilayah": "Dairi",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.52,
      "pdrb_adhk": 7976.35,
      "pdrb_adhb": 13617.06,
      "pdrb_perkapita_adhk": 23711.0,
      "ipm_lf": 76.68,
      "kemiskinan": 6.98,
      "tpt": 1.21,
      "tpak": 83.24,
      "share_primer_persen": 44.57,
      "share_sekunder_persen": 12.26,
      "share_tersier_persen": 43.17,
      "pertumbuhan_primer": 3.72,
      "pertumbuhan_sekunder": 0.15,
      "pertumbuhan_tersier": 6.69,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.5
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.76,
      "ols": 3.86,
      "wma3": 4.76,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.378,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.07,
        "pdrb_adhk": 5688.45,
        "pdrb_perkapita_adhk": 20272.0,
        "ipm_lf": 69.61,
        "kemiskinan": 8.9,
        "tpt": 1.48,
        "tpak": 83.06
      },
      {
        "tahun": 2017,
        "pertumbuhan": 4.93,
        "pdrb_adhk": 5968.81,
        "pdrb_perkapita_adhk": 21175.0,
        "ipm_lf": 70.36,
        "kemiskinan": 8.87,
        "tpt": 1.42,
        "tpak": 86.7
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.01,
        "pdrb_adhk": 6267.82,
        "pdrb_perkapita_adhk": 22132.0,
        "ipm_lf": 70.89,
        "kemiskinan": 8.2,
        "tpt": 1.66,
        "tpak": 88.51
      },
      {
        "tahun": 2019,
        "pertumbuhan": 4.82,
        "pdrb_adhk": 6569.81,
        "pdrb_perkapita_adhk": 23130.0,
        "ipm_lf": 71.42,
        "kemiskinan": 7.7,
        "tpt": 1.59,
        "tpak": 87.01
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.94,
        "pdrb_adhk": 6508.05,
        "pdrb_perkapita_adhk": 21142.88,
        "ipm_lf": 73.63,
        "kemiskinan": 8.04,
        "tpt": 1.75,
        "tpak": 70.22
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.05,
        "pdrb_adhk": 6641.67,
        "pdrb_perkapita_adhk": 21211.34,
        "ipm_lf": 73.89,
        "kemiskinan": 8.31,
        "tpt": 1.49,
        "tpak": 85.73
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.21,
        "pdrb_adhk": 6921.48,
        "pdrb_perkapita_adhk": 21702.73,
        "ipm_lf": 74.6,
        "kemiskinan": 7.88,
        "tpt": 0.88,
        "tpak": 85.01
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.04,
        "pdrb_adhk": 7270.26,
        "pdrb_perkapita_adhk": 22387.47,
        "ipm_lf": 75.18,
        "kemiskinan": 7.47,
        "tpt": 1.23,
        "tpak": 84.81
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.97,
        "pdrb_adhk": 7631.31,
        "pdrb_perkapita_adhk": 23084.18,
        "ipm_lf": 75.88,
        "kemiskinan": 7.1,
        "tpt": 1.43,
        "tpak": 83.8
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.52,
        "pdrb_adhk": 7976.35,
        "pdrb_perkapita_adhk": 23711.0,
        "ipm_lf": 76.68,
        "kemiskinan": 6.98,
        "tpt": 1.21,
        "tpak": 83.24
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 3550.06,
        "share_persen": 44.51,
        "pertumbuhan": 3.72
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1520.53,
        "share_persen": 19.06,
        "pertumbuhan": 10.41
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 938.75,
        "share_persen": 11.77,
        "pertumbuhan": 0.01
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 661.72,
        "share_persen": 8.3,
        "pertumbuhan": -0.03
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 332.33,
        "share_persen": 4.17,
        "pertumbuhan": 9.05
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 236.76,
        "share_persen": 2.97,
        "pertumbuhan": 7.44
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 208.66,
        "share_persen": 2.62,
        "pertumbuhan": 4.8
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 165.21,
        "share_persen": 2.07,
        "pertumbuhan": 5.11
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 158.26,
        "share_persen": 1.98,
        "pertumbuhan": 3.29
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 104.07,
        "share_persen": 1.3,
        "pertumbuhan": 2.85
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 49.6,
        "share_persen": 0.62,
        "pertumbuhan": 6.75
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 25.53,
        "share_persen": 0.32,
        "pertumbuhan": 4.68
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 7.25,
        "share_persen": 0.09,
        "pertumbuhan": 3.34
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 6.53,
        "share_persen": 0.08,
        "pertumbuhan": 2.88
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 4.99,
        "share_persen": 0.06,
        "pertumbuhan": 3.28
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 4.55,
        "share_persen": 0.06,
        "pertumbuhan": 3.44
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 1.55,
        "share_persen": 0.02,
        "pertumbuhan": 6.76
      }
    ]
  },
  "1211": {
    "kode_wilayah": 1211,
    "nama_wilayah": "Karo",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.23,
      "pdrb_adhk": 17345.36,
      "pdrb_adhb": 30462.81,
      "pdrb_perkapita_adhk": 40147.0,
      "ipm_lf": 78.1,
      "kemiskinan": 6.66,
      "tpt": 1.93,
      "tpak": 86.04,
      "share_primer_persen": 53.66,
      "share_sekunder_persen": 9.9,
      "share_tersier_persen": 36.43,
      "pertumbuhan_primer": 3.09,
      "pertumbuhan_sekunder": 1.01,
      "pertumbuhan_tersier": 6.91,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 53.4
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.37,
      "ols": 3.51,
      "wma3": 4.37,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.488,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.17,
        "pdrb_adhk": 12494.87,
        "pdrb_perkapita_adhk": 31505.0,
        "ipm_lf": 73.29,
        "kemiskinan": 9.81,
        "tpt": 1.4,
        "tpak": 74.79
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.21,
        "pdrb_adhk": 13145.85,
        "pdrb_perkapita_adhk": 32603.0,
        "ipm_lf": 73.53,
        "kemiskinan": 9.97,
        "tpt": 1.34,
        "tpak": 78.07
      },
      {
        "tahun": 2018,
        "pertumbuhan": 4.55,
        "pdrb_adhk": 13744.17,
        "pdrb_perkapita_adhk": 33549.0,
        "ipm_lf": 73.91,
        "kemiskinan": 8.67,
        "tpt": 1.5,
        "tpak": 84.19
      },
      {
        "tahun": 2019,
        "pertumbuhan": 4.6,
        "pdrb_adhk": 14376.28,
        "pdrb_perkapita_adhk": 34241.0,
        "ipm_lf": 74.25,
        "kemiskinan": 8.23,
        "tpt": 1.08,
        "tpak": 83.78
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.8,
        "pdrb_adhk": 14261.47,
        "pdrb_perkapita_adhk": 35330.58,
        "ipm_lf": 75.4,
        "kemiskinan": 8.7,
        "tpt": 1.83,
        "tpak": 83.93
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.25,
        "pdrb_adhk": 14582.33,
        "pdrb_perkapita_adhk": 35628.71,
        "ipm_lf": 75.81,
        "kemiskinan": 8.79,
        "tpt": 1.95,
        "tpak": 84.56
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.22,
        "pdrb_adhk": 15197.52,
        "pdrb_perkapita_adhk": 36613.9,
        "ipm_lf": 76.37,
        "kemiskinan": 8.17,
        "tpt": 2.71,
        "tpak": 85.11
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.06,
        "pdrb_adhk": 15966.67,
        "pdrb_perkapita_adhk": 37943.7,
        "ipm_lf": 76.88,
        "kemiskinan": 7.98,
        "tpt": 2.63,
        "tpak": 83.86
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.22,
        "pdrb_adhk": 16641.17,
        "pdrb_perkapita_adhk": 39020.63,
        "ipm_lf": 77.49,
        "kemiskinan": 7.37,
        "tpt": 2.4,
        "tpak": 84.13
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.23,
        "pdrb_adhk": 17345.36,
        "pdrb_perkapita_adhk": 40147.0,
        "ipm_lf": 78.1,
        "kemiskinan": 6.66,
        "tpt": 1.93,
        "tpak": 86.04
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 9268.98,
        "share_persen": 53.44,
        "pertumbuhan": 3.1
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1973.55,
        "share_persen": 11.38,
        "pertumbuhan": 8.82
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 1127.02,
        "share_persen": 6.5,
        "pertumbuhan": 0.01
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 1000.22,
        "share_persen": 5.77,
        "pertumbuhan": 15.72
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 864.6,
        "share_persen": 4.98,
        "pertumbuhan": -1.29
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 567.81,
        "share_persen": 3.27,
        "pertumbuhan": 4.73
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 560.52,
        "share_persen": 3.23,
        "pertumbuhan": 2.91
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 497.71,
        "share_persen": 2.87,
        "pertumbuhan": 6.67
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 479.29,
        "share_persen": 2.76,
        "pertumbuhan": 4.28
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 234.5,
        "share_persen": 1.35,
        "pertumbuhan": 2.82
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 231.89,
        "share_persen": 1.34,
        "pertumbuhan": 2.91
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 221.4,
        "share_persen": 1.28,
        "pertumbuhan": 7.22
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 214.77,
        "share_persen": 1.24,
        "pertumbuhan": 8.94
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 38.78,
        "share_persen": 0.22,
        "pertumbuhan": -0.57
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 34.03,
        "share_persen": 0.2,
        "pertumbuhan": 6.35
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 16.13,
        "share_persen": 0.09,
        "pertumbuhan": 1.23
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 14.16,
        "share_persen": 0.08,
        "pertumbuhan": 6.88
      }
    ]
  },
  "1212": {
    "kode_wilayah": 1212,
    "nama_wilayah": "Deli Serdang",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.55,
      "pdrb_adhk": 87683.33,
      "pdrb_adhb": 162247.88,
      "pdrb_perkapita_adhk": 42195.0,
      "ipm_lf": 78.29,
      "kemiskinan": 3.11,
      "tpt": 7.69,
      "tpak": 70.13,
      "share_primer_persen": 12.33,
      "share_sekunder_persen": 43.62,
      "share_tersier_persen": 44.05,
      "pertumbuhan_primer": 2.16,
      "pertumbuhan_sekunder": 3.06,
      "pertumbuhan_tersier": 6.77,
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 28.5
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.95,
      "ols": 4.06,
      "wma3": 4.95,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.44,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 1: Aglomerasi Industri & Output Tinggi"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.32,
        "pdrb_adhk": 61839.67,
        "pdrb_perkapita_adhk": 29838.0,
        "ipm_lf": 73.51,
        "kemiskinan": 4.86,
        "tpt": 6.42,
        "tpak": 62.78
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.1,
        "pdrb_adhk": 64991.87,
        "pdrb_perkapita_adhk": 30734.0,
        "ipm_lf": 73.94,
        "kemiskinan": 4.62,
        "tpt": 6.16,
        "tpak": 65.53
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.15,
        "pdrb_adhk": 68341.0,
        "pdrb_perkapita_adhk": 31704.0,
        "ipm_lf": 74.92,
        "kemiskinan": 4.13,
        "tpt": 7.04,
        "tpak": 70.56
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.18,
        "pdrb_adhk": 71878.69,
        "pdrb_perkapita_adhk": 32323.0,
        "ipm_lf": 75.43,
        "kemiskinan": 3.89,
        "tpt": 5.69,
        "tpak": 68.83
      },
      {
        "tahun": 2020,
        "pertumbuhan": -1.78,
        "pdrb_adhk": 70596.83,
        "pdrb_perkapita_adhk": 36611.69,
        "ipm_lf": 76.11,
        "kemiskinan": 3.88,
        "tpt": 9.5,
        "tpak": 67.23
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.23,
        "pdrb_adhk": 72173.62,
        "pdrb_perkapita_adhk": 36907.07,
        "ipm_lf": 76.21,
        "kemiskinan": 4.01,
        "tpt": 9.13,
        "tpak": 66.78
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.7,
        "pdrb_adhk": 75568.66,
        "pdrb_perkapita_adhk": 38028.82,
        "ipm_lf": 76.86,
        "kemiskinan": 3.62,
        "tpt": 8.79,
        "tpak": 66.84
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.34,
        "pdrb_adhk": 79603.68,
        "pdrb_perkapita_adhk": 39443.61,
        "ipm_lf": 77.16,
        "kemiskinan": 3.44,
        "tpt": 8.62,
        "tpak": 67.62
      },
      {
        "tahun": 2024,
        "pertumbuhan": 5.36,
        "pdrb_adhk": 83868.36,
        "pdrb_perkapita_adhk": 40941.75,
        "ipm_lf": 77.56,
        "kemiskinan": 3.44,
        "tpt": 8.02,
        "tpak": 67.57
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.55,
        "pdrb_adhk": 87683.33,
        "pdrb_perkapita_adhk": 42195.0,
        "ipm_lf": 78.29,
        "kemiskinan": 3.11,
        "tpt": 7.69,
        "tpak": 70.13
      }
    ],
    "sektor_17": [
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 24965.62,
        "share_persen": 28.47,
        "pertumbuhan": 4.76
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 16326.42,
        "share_persen": 18.62,
        "pertumbuhan": 7.54
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 13112.88,
        "share_persen": 14.95,
        "pertumbuhan": 0.01
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 10114.45,
        "share_persen": 11.54,
        "pertumbuhan": 2.14
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 7878.8,
        "share_persen": 8.99,
        "pertumbuhan": 7.7
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 3044.23,
        "share_persen": 3.47,
        "pertumbuhan": 9.08
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 2734.79,
        "share_persen": 3.12,
        "pertumbuhan": 6.32
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 2262.12,
        "share_persen": 2.58,
        "pertumbuhan": 3.08
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 1765.27,
        "share_persen": 2.01,
        "pertumbuhan": 6.58
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 1627.02,
        "share_persen": 1.86,
        "pertumbuhan": 5.99
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 1444.85,
        "share_persen": 1.65,
        "pertumbuhan": -1.91
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 875.61,
        "share_persen": 1.0,
        "pertumbuhan": 5.71
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 694.63,
        "share_persen": 0.79,
        "pertumbuhan": 2.5
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 426.62,
        "share_persen": 0.49,
        "pertumbuhan": 9.27
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 240.16,
        "share_persen": 0.27,
        "pertumbuhan": 1.36
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 131.84,
        "share_persen": 0.15,
        "pertumbuhan": 1.1
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 38.02,
        "share_persen": 0.04,
        "pertumbuhan": 4.93
      }
    ]
  },
  "1213": {
    "kode_wilayah": 1213,
    "nama_wilayah": "Langkat",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.1,
      "pdrb_adhk": 36311.27,
      "pdrb_adhb": 68152.02,
      "pdrb_perkapita_adhk": 33314.0,
      "ipm_lf": 75.58,
      "kemiskinan": 8.42,
      "tpt": 5.85,
      "tpak": 70.81,
      "share_primer_persen": 54.44,
      "share_sekunder_persen": 20.39,
      "share_tersier_persen": 25.17,
      "pertumbuhan_primer": 4.22,
      "pertumbuhan_sekunder": 3.04,
      "pertumbuhan_tersier": 4.73,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 44.9
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.53,
      "ols": 3.9,
      "wma3": 4.53,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.431,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 4.98,
        "pdrb_adhk": 25533.81,
        "pdrb_perkapita_adhk": 25004.0,
        "ipm_lf": 69.13,
        "kemiskinan": 11.36,
        "tpt": 3.72,
        "tpak": 64.89
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.05,
        "pdrb_adhk": 26822.6,
        "pdrb_perkapita_adhk": 26084.0,
        "ipm_lf": 69.82,
        "kemiskinan": 11.15,
        "tpt": 3.57,
        "tpak": 67.73
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.02,
        "pdrb_adhk": 28170.08,
        "pdrb_perkapita_adhk": 27207.0,
        "ipm_lf": 70.27,
        "kemiskinan": 10.2,
        "tpt": 4.66,
        "tpak": 71.29
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.07,
        "pdrb_adhk": 29597.77,
        "pdrb_perkapita_adhk": 28383.0,
        "ipm_lf": 70.76,
        "kemiskinan": 9.91,
        "tpt": 5.28,
        "tpak": 68.9
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.86,
        "pdrb_adhk": 29343.26,
        "pdrb_perkapita_adhk": 28520.91,
        "ipm_lf": 73.14,
        "kemiskinan": 9.73,
        "tpt": 7.02,
        "tpak": 69.92
      },
      {
        "tahun": 2021,
        "pertumbuhan": 3.08,
        "pdrb_adhk": 30247.39,
        "pdrb_perkapita_adhk": 29060.86,
        "ipm_lf": 73.5,
        "kemiskinan": 10.12,
        "tpt": 5.12,
        "tpak": 69.12
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.69,
        "pdrb_adhk": 31665.48,
        "pdrb_perkapita_adhk": 30041.07,
        "ipm_lf": 74.03,
        "kemiskinan": 9.49,
        "tpt": 6.88,
        "tpak": 71.51
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.93,
        "pdrb_adhk": 33225.11,
        "pdrb_perkapita_adhk": 31147.24,
        "ipm_lf": 74.33,
        "kemiskinan": 9.23,
        "tpt": 6.33,
        "tpak": 75.87
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.98,
        "pdrb_adhk": 34880.49,
        "pdrb_perkapita_adhk": 32336.39,
        "ipm_lf": 74.85,
        "kemiskinan": 9.04,
        "tpt": 6.08,
        "tpak": 76.3
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.1,
        "pdrb_adhk": 36311.27,
        "pdrb_perkapita_adhk": 33314.0,
        "ipm_lf": 75.58,
        "kemiskinan": 8.42,
        "tpt": 5.85,
        "tpak": 70.81
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 16303.79,
        "share_persen": 44.9,
        "pertumbuhan": 4.86
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 4772.15,
        "share_persen": 13.14,
        "pertumbuhan": 4.7
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 3488.19,
        "share_persen": 9.61,
        "pertumbuhan": 5.58
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 3463.82,
        "share_persen": 9.54,
        "pertumbuhan": 1.31
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 2534.49,
        "share_persen": 6.98,
        "pertumbuhan": -0.02
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 980.13,
        "share_persen": 2.7,
        "pertumbuhan": -1.84
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 947.34,
        "share_persen": 2.61,
        "pertumbuhan": 6.96
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 787.38,
        "share_persen": 2.17,
        "pertumbuhan": 8.91
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 776.03,
        "share_persen": 2.14,
        "pertumbuhan": 2.2
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 691.01,
        "share_persen": 1.9,
        "pertumbuhan": 4.36
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 580.71,
        "share_persen": 1.6,
        "pertumbuhan": 5.12
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 458.62,
        "share_persen": 1.26,
        "pertumbuhan": 6.13
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 185.11,
        "share_persen": 0.51,
        "pertumbuhan": 8.41
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 172.79,
        "share_persen": 0.48,
        "pertumbuhan": 2.91
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 84.77,
        "share_persen": 0.23,
        "pertumbuhan": 5.18
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 71.26,
        "share_persen": 0.2,
        "pertumbuhan": 0.96
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 13.68,
        "share_persen": 0.04,
        "pertumbuhan": 3.15
      }
    ]
  },
  "1214": {
    "kode_wilayah": 1214,
    "nama_wilayah": "Nias Selatan",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 3.04,
      "pdrb_adhk": 4952.27,
      "pdrb_adhb": 9629.63,
      "pdrb_perkapita_adhk": 12467.0,
      "ipm_lf": 66.74,
      "kemiskinan": 16.16,
      "tpt": 2.98,
      "tpak": 78.78,
      "share_primer_persen": 52.76,
      "share_sekunder_persen": 12.66,
      "share_tersier_persen": 34.58,
      "pertumbuhan_primer": 3.3,
      "pertumbuhan_sekunder": -0.14,
      "pertumbuhan_tersier": 3.85,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 46.5
    },
    "proyeksi_2026": {
      "rata_rata_3": 3.4,
      "ols": 2.56,
      "wma3": 3.4,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.679,
      "kategori_risiko": "Sedang",
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 4.41,
        "pdrb_adhk": 3659.77,
        "pdrb_perkapita_adhk": 11756.0,
        "ipm_lf": 59.14,
        "kemiskinan": 18.6,
        "tpt": 1.33,
        "tpak": 76.45
      },
      {
        "tahun": 2017,
        "pertumbuhan": 4.56,
        "pdrb_adhk": 3826.62,
        "pdrb_perkapita_adhk": 12171.0,
        "ipm_lf": 59.85,
        "kemiskinan": 18.48,
        "tpt": 1.28,
        "tpak": 79.8
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.02,
        "pdrb_adhk": 4018.74,
        "pdrb_perkapita_adhk": 12669.0,
        "ipm_lf": 60.75,
        "kemiskinan": 16.65,
        "tpt": 3.79,
        "tpak": 79.25
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.03,
        "pdrb_adhk": 4221.04,
        "pdrb_perkapita_adhk": 13142.0,
        "ipm_lf": 61.59,
        "kemiskinan": 16.45,
        "tpt": 2.24,
        "tpak": 72.57
      },
      {
        "tahun": 2020,
        "pertumbuhan": 0.61,
        "pdrb_adhk": 4246.83,
        "pdrb_perkapita_adhk": 11840.9,
        "ipm_lf": 62.78,
        "kemiskinan": 16.74,
        "tpt": 4.15,
        "tpak": 77.14
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.02,
        "pdrb_adhk": 4332.63,
        "pdrb_perkapita_adhk": 11794.46,
        "ipm_lf": 63.24,
        "kemiskinan": 16.92,
        "tpt": 3.91,
        "tpak": 72.25
      },
      {
        "tahun": 2022,
        "pertumbuhan": 3.08,
        "pdrb_adhk": 4466.09,
        "pdrb_perkapita_adhk": 11910.02,
        "ipm_lf": 64.05,
        "kemiskinan": 16.48,
        "tpt": 3.69,
        "tpak": 78.54
      },
      {
        "tahun": 2023,
        "pertumbuhan": 3.65,
        "pdrb_adhk": 4629.3,
        "pdrb_perkapita_adhk": 12101.5,
        "ipm_lf": 64.98,
        "kemiskinan": 16.39,
        "tpt": 3.48,
        "tpak": 79.29
      },
      {
        "tahun": 2024,
        "pertumbuhan": 3.82,
        "pdrb_adhk": 4806.33,
        "pdrb_perkapita_adhk": 12325.28,
        "ipm_lf": 65.87,
        "kemiskinan": 16.32,
        "tpt": 3.03,
        "tpak": 78.83
      },
      {
        "tahun": 2025,
        "pertumbuhan": 3.04,
        "pdrb_adhk": 4952.27,
        "pdrb_perkapita_adhk": 12467.0,
        "ipm_lf": 66.74,
        "kemiskinan": 16.16,
        "tpt": 2.98,
        "tpak": 78.78
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 2300.19,
        "share_persen": 46.45,
        "pertumbuhan": 3.27
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 613.46,
        "share_persen": 12.39,
        "pertumbuhan": -0.21
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 454.37,
        "share_persen": 9.17,
        "pertumbuhan": 6.37
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 422.36,
        "share_persen": 8.53,
        "pertumbuhan": -0.9
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 312.71,
        "share_persen": 6.31,
        "pertumbuhan": 3.46
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 224.45,
        "share_persen": 4.53,
        "pertumbuhan": 3.56
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 180.82,
        "share_persen": 3.65,
        "pertumbuhan": 7.47
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 135.56,
        "share_persen": 2.74,
        "pertumbuhan": 2.54
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 112.4,
        "share_persen": 2.27,
        "pertumbuhan": 10.12
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 70.41,
        "share_persen": 1.42,
        "pertumbuhan": 1.76
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 58.71,
        "share_persen": 1.19,
        "pertumbuhan": 4.74
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 45.11,
        "share_persen": 0.91,
        "pertumbuhan": 4.4
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 7.86,
        "share_persen": 0.16,
        "pertumbuhan": 3.3
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 6.43,
        "share_persen": 0.13,
        "pertumbuhan": 4.32
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 4.47,
        "share_persen": 0.09,
        "pertumbuhan": 3.72
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 1.25,
        "share_persen": 0.03,
        "pertumbuhan": 3.23
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 1.7,
        "share_persen": 0.03,
        "pertumbuhan": 2.52
      }
    ]
  },
  "1215": {
    "kode_wilayah": 1215,
    "nama_wilayah": "Humbang Hasundutan",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 3.8,
      "pdrb_adhk": 4991.83,
      "pdrb_adhb": 8831.08,
      "pdrb_perkapita_adhk": 23832.0,
      "ipm_lf": 73.93,
      "kemiskinan": 7.8,
      "tpt": 0.72,
      "tpak": 87.0,
      "share_primer_persen": 43.95,
      "share_sekunder_persen": 15.02,
      "share_tersier_persen": 41.02,
      "pertumbuhan_primer": 3.65,
      "pertumbuhan_sekunder": 0.68,
      "pertumbuhan_tersier": 5.16,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 43.3
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.23,
      "ols": 3.38,
      "wma3": 4.23,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.431,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.0,
        "pdrb_adhk": 3577.05,
        "pdrb_perkapita_adhk": 19344.0,
        "ipm_lf": 66.56,
        "kemiskinan": 9.78,
        "tpt": 0.32,
        "tpak": 84.06
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.02,
        "pdrb_adhk": 3756.66,
        "pdrb_perkapita_adhk": 20122.0,
        "ipm_lf": 67.3,
        "kemiskinan": 9.85,
        "tpt": 0.31,
        "tpak": 87.74
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.04,
        "pdrb_adhk": 3946.12,
        "pdrb_perkapita_adhk": 20937.0,
        "ipm_lf": 67.96,
        "kemiskinan": 9.0,
        "tpt": 0.35,
        "tpak": 90.99
      },
      {
        "tahun": 2019,
        "pertumbuhan": 4.94,
        "pdrb_adhk": 4141.1,
        "pdrb_perkapita_adhk": 21689.0,
        "ipm_lf": 68.83,
        "kemiskinan": 8.75,
        "tpt": 0.33,
        "tpak": 88.43
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.13,
        "pdrb_adhk": 4135.6,
        "pdrb_perkapita_adhk": 20981.72,
        "ipm_lf": 70.7,
        "kemiskinan": 9.36,
        "tpt": 0.84,
        "tpak": 87.13
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.02,
        "pdrb_adhk": 4219.14,
        "pdrb_perkapita_adhk": 21099.17,
        "ipm_lf": 71.28,
        "kemiskinan": 9.65,
        "tpt": 1.94,
        "tpak": 84.17
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.21,
        "pdrb_adhk": 4396.56,
        "pdrb_perkapita_adhk": 21729.65,
        "ipm_lf": 72.05,
        "kemiskinan": 8.86,
        "tpt": 0.42,
        "tpak": 85.83
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.38,
        "pdrb_adhk": 4589.13,
        "pdrb_perkapita_adhk": 22418.78,
        "ipm_lf": 72.49,
        "kemiskinan": 8.69,
        "tpt": 0.84,
        "tpak": 86.67
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.79,
        "pdrb_adhk": 4808.86,
        "pdrb_perkapita_adhk": 23222.69,
        "ipm_lf": 73.33,
        "kemiskinan": 8.44,
        "tpt": 0.92,
        "tpak": 86.52
      },
      {
        "tahun": 2025,
        "pertumbuhan": 3.8,
        "pdrb_adhk": 4991.83,
        "pdrb_perkapita_adhk": 23832.0,
        "ipm_lf": 73.93,
        "kemiskinan": 7.8,
        "tpt": 0.72,
        "tpak": 87.0
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 2162.85,
        "share_persen": 43.33,
        "pertumbuhan": 3.68
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 891.51,
        "share_persen": 17.86,
        "pertumbuhan": 7.39
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 667.82,
        "share_persen": 13.38,
        "pertumbuhan": 0.45
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 492.55,
        "share_persen": 9.87,
        "pertumbuhan": 2.46
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 179.23,
        "share_persen": 3.59,
        "pertumbuhan": 4.94
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 136.95,
        "share_persen": 2.74,
        "pertumbuhan": 4.5
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 136.63,
        "share_persen": 2.74,
        "pertumbuhan": 3.29
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 74.19,
        "share_persen": 1.49,
        "pertumbuhan": 2.66
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 62.36,
        "share_persen": 1.25,
        "pertumbuhan": 5.93
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 52.87,
        "share_persen": 1.06,
        "pertumbuhan": 2.65
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 51.49,
        "share_persen": 1.03,
        "pertumbuhan": 4.84
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 31.28,
        "share_persen": 0.63,
        "pertumbuhan": 1.95
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 29.55,
        "share_persen": 0.59,
        "pertumbuhan": 3.18
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 8.89,
        "share_persen": 0.18,
        "pertumbuhan": 3.69
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 5.71,
        "share_persen": 0.11,
        "pertumbuhan": 2.97
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 4.85,
        "share_persen": 0.1,
        "pertumbuhan": 2.16
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 3.09,
        "share_persen": 0.06,
        "pertumbuhan": 2.24
      }
    ]
  },
  "1216": {
    "kode_wilayah": 1216,
    "nama_wilayah": "Pakpak Bharat",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 5.47,
      "pdrb_adhk": 1058.92,
      "pdrb_adhb": 1871.67,
      "pdrb_perkapita_adhk": 18498.0,
      "ipm_lf": 73.89,
      "kemiskinan": 6.4,
      "tpt": 0.91,
      "tpak": 87.28,
      "share_primer_persen": 58.54,
      "share_sekunder_persen": 9.86,
      "share_tersier_persen": 31.6,
      "pertumbuhan_primer": 4.63,
      "pertumbuhan_sekunder": 6.23,
      "pertumbuhan_tersier": 6.83,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 58.5
    },
    "proyeksi_2026": {
      "rata_rata_3": 5.26,
      "ols": 4.03,
      "wma3": 5.26,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.324,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.97,
        "pdrb_adhk": 717.89,
        "pdrb_perkapita_adhk": 15474.0,
        "ipm_lf": 65.81,
        "kemiskinan": 10.72,
        "tpt": 0.51,
        "tpak": 86.73
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.94,
        "pdrb_adhk": 760.55,
        "pdrb_perkapita_adhk": 16119.0,
        "ipm_lf": 66.25,
        "kemiskinan": 10.53,
        "tpt": 0.49,
        "tpak": 90.53
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.85,
        "pdrb_adhk": 805.01,
        "pdrb_perkapita_adhk": 16730.0,
        "ipm_lf": 66.63,
        "kemiskinan": 9.74,
        "tpt": 0.44,
        "tpak": 92.73
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.87,
        "pdrb_adhk": 852.3,
        "pdrb_perkapita_adhk": 17193.0,
        "ipm_lf": 67.47,
        "kemiskinan": 9.27,
        "tpt": 0.18,
        "tpak": 88.09
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.18,
        "pdrb_adhk": 850.79,
        "pdrb_perkapita_adhk": 16352.23,
        "ipm_lf": 70.3,
        "kemiskinan": 9.28,
        "tpt": 1.93,
        "tpak": 88.95
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.54,
        "pdrb_adhk": 872.4,
        "pdrb_perkapita_adhk": 16446.15,
        "ipm_lf": 70.65,
        "kemiskinan": 9.35,
        "tpt": 1.36,
        "tpak": 87.7
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.27,
        "pdrb_adhk": 909.62,
        "pdrb_perkapita_adhk": 16810.89,
        "ipm_lf": 71.57,
        "kemiskinan": 8.66,
        "tpt": 0.26,
        "tpak": 86.2
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.1,
        "pdrb_adhk": 956.01,
        "pdrb_perkapita_adhk": 17327.82,
        "ipm_lf": 72.3,
        "kemiskinan": 7.54,
        "tpt": 0.45,
        "tpak": 85.95
      },
      {
        "tahun": 2024,
        "pertumbuhan": 5.02,
        "pdrb_adhk": 1003.95,
        "pdrb_perkapita_adhk": 17860.15,
        "ipm_lf": 73.09,
        "kemiskinan": 6.87,
        "tpt": 0.97,
        "tpak": 85.43
      },
      {
        "tahun": 2025,
        "pertumbuhan": 5.47,
        "pdrb_adhk": 1058.92,
        "pdrb_perkapita_adhk": 18498.0,
        "ipm_lf": 73.89,
        "kemiskinan": 6.4,
        "tpt": 0.91,
        "tpak": 87.28
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 619.44,
        "share_persen": 58.5,
        "pertumbuhan": 4.63
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 134.57,
        "share_persen": 12.71,
        "pertumbuhan": 9.47
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 104.14,
        "share_persen": 9.83,
        "pertumbuhan": 6.34
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 99.36,
        "share_persen": 9.38,
        "pertumbuhan": 6.31
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 25.36,
        "share_persen": 2.39,
        "pertumbuhan": 1.41
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 22.36,
        "share_persen": 2.11,
        "pertumbuhan": 7.44
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 13.74,
        "share_persen": 1.3,
        "pertumbuhan": 6.15
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 12.67,
        "share_persen": 1.2,
        "pertumbuhan": 1.48
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 9.96,
        "share_persen": 0.94,
        "pertumbuhan": 5.09
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 7.54,
        "share_persen": 0.71,
        "pertumbuhan": 0.34
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 3.94,
        "share_persen": 0.37,
        "pertumbuhan": 4.96
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 2.66,
        "share_persen": 0.25,
        "pertumbuhan": 3.01
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 1.62,
        "share_persen": 0.15,
        "pertumbuhan": 7.22
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 0.72,
        "share_persen": 0.07,
        "pertumbuhan": 4.11
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 0.44,
        "share_persen": 0.04,
        "pertumbuhan": 2.73
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 0.16,
        "share_persen": 0.02,
        "pertumbuhan": 5.6
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 0.22,
        "share_persen": 0.02,
        "pertumbuhan": 1.25
      }
    ]
  },
  "1217": {
    "kode_wilayah": 1217,
    "nama_wilayah": "Samosir",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.14,
      "pdrb_adhk": 3794.86,
      "pdrb_adhb": 6509.11,
      "pdrb_perkapita_adhk": 26205.0,
      "ipm_lf": 74.63,
      "kemiskinan": 10.79,
      "tpt": 0.87,
      "tpak": 84.8,
      "share_primer_persen": 50.02,
      "share_sekunder_persen": 11.48,
      "share_tersier_persen": 38.49,
      "pertumbuhan_primer": 2.19,
      "pertumbuhan_sekunder": 0.07,
      "pertumbuhan_tersier": 8.13,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 49.4
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.58,
      "ols": 3.74,
      "wma3": 4.58,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.584,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.27,
        "pdrb_adhk": 2635.77,
        "pdrb_perkapita_adhk": 21172.0,
        "ipm_lf": 68.82,
        "kemiskinan": 14.4,
        "tpt": 1.33,
        "tpak": 85.14
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.35,
        "pdrb_adhk": 2776.85,
        "pdrb_perkapita_adhk": 22197.0,
        "ipm_lf": 69.43,
        "kemiskinan": 14.72,
        "tpt": 1.28,
        "tpak": 88.87
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.58,
        "pdrb_adhk": 2931.7,
        "pdrb_perkapita_adhk": 23301.0,
        "ipm_lf": 69.99,
        "kemiskinan": 13.38,
        "tpt": 1.38,
        "tpak": 82.87
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.7,
        "pdrb_adhk": 3098.74,
        "pdrb_perkapita_adhk": 24563.0,
        "ipm_lf": 70.55,
        "kemiskinan": 12.52,
        "tpt": 1.25,
        "tpak": 81.68
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.59,
        "pdrb_adhk": 3080.43,
        "pdrb_perkapita_adhk": 22645.21,
        "ipm_lf": 71.56,
        "kemiskinan": 12.48,
        "tpt": 1.2,
        "tpak": 52.17
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.65,
        "pdrb_adhk": 3162.1,
        "pdrb_perkapita_adhk": 22947.37,
        "ipm_lf": 71.75,
        "kemiskinan": 12.68,
        "tpt": 0.7,
        "tpak": 84.38
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.48,
        "pdrb_adhk": 3303.86,
        "pdrb_perkapita_adhk": 23672.86,
        "ipm_lf": 72.57,
        "kemiskinan": 11.77,
        "tpt": 1.16,
        "tpak": 83.57
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.03,
        "pdrb_adhk": 3470.05,
        "pdrb_perkapita_adhk": 24552.28,
        "ipm_lf": 72.93,
        "kemiskinan": 11.66,
        "tpt": 1.03,
        "tpak": 86.89
      },
      {
        "tahun": 2024,
        "pertumbuhan": 5.02,
        "pdrb_adhk": 3644.15,
        "pdrb_perkapita_adhk": 25470.91,
        "ipm_lf": 73.77,
        "kemiskinan": 11.63,
        "tpt": 0.89,
        "tpak": 85.59
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.14,
        "pdrb_adhk": 3794.86,
        "pdrb_perkapita_adhk": 26205.0,
        "ipm_lf": 74.63,
        "kemiskinan": 10.79,
        "tpt": 0.87,
        "tpak": 84.8
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 1874.3,
        "share_persen": 49.39,
        "pertumbuhan": 2.21
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 511.87,
        "share_persen": 13.49,
        "pertumbuhan": 13.95
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 412.71,
        "share_persen": 10.88,
        "pertumbuhan": -0.11
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 382.61,
        "share_persen": 10.08,
        "pertumbuhan": 6.38
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 225.02,
        "share_persen": 5.93,
        "pertumbuhan": 6.06
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 131.97,
        "share_persen": 3.48,
        "pertumbuhan": 4.29
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 69.69,
        "share_persen": 1.84,
        "pertumbuhan": 2.83
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 48.85,
        "share_persen": 1.29,
        "pertumbuhan": 5.62
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 32.88,
        "share_persen": 0.87,
        "pertumbuhan": 1.03
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 32.34,
        "share_persen": 0.85,
        "pertumbuhan": 0.53
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 24.02,
        "share_persen": 0.63,
        "pertumbuhan": 0.52
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 18.32,
        "share_persen": 0.48,
        "pertumbuhan": 3.45
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 18.37,
        "share_persen": 0.48,
        "pertumbuhan": 3.96
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 3.95,
        "share_persen": 0.1,
        "pertumbuhan": 1.41
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 3.27,
        "share_persen": 0.09,
        "pertumbuhan": 3.75
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 2.86,
        "share_persen": 0.08,
        "pertumbuhan": 2.94
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 1.83,
        "share_persen": 0.05,
        "pertumbuhan": 4.37
      }
    ]
  },
  "1218": {
    "kode_wilayah": 1218,
    "nama_wilayah": "Serdang Bedagai",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 5.07,
      "pdrb_adhk": 24043.8,
      "pdrb_adhb": 46220.2,
      "pdrb_perkapita_adhk": 34345.0,
      "ipm_lf": 74.69,
      "kemiskinan": 6.18,
      "tpt": 4.31,
      "tpak": 72.88,
      "share_primer_persen": 46.16,
      "share_sekunder_persen": 25.05,
      "share_tersier_persen": 28.79,
      "pertumbuhan_primer": 6.3,
      "pertumbuhan_sekunder": 2.27,
      "pertumbuhan_tersier": 5.63,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 45.2
    },
    "proyeksi_2026": {
      "rata_rata_3": 5.04,
      "ols": 4.22,
      "wma3": 5.04,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.275,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.14,
        "pdrb_adhk": 16656.17,
        "pdrb_perkapita_adhk": 27265.0,
        "ipm_lf": 68.77,
        "kemiskinan": 9.53,
        "tpt": 6.24,
        "tpak": 64.19
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.16,
        "pdrb_adhk": 17516.43,
        "pdrb_perkapita_adhk": 28578.0,
        "ipm_lf": 69.16,
        "kemiskinan": 9.3,
        "tpt": 5.98,
        "tpak": 67.0
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.17,
        "pdrb_adhk": 18421.38,
        "pdrb_perkapita_adhk": 29972.0,
        "ipm_lf": 69.69,
        "kemiskinan": 8.22,
        "tpt": 5.13,
        "tpak": 68.39
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.28,
        "pdrb_adhk": 19393.39,
        "pdrb_perkapita_adhk": 31526.0,
        "ipm_lf": 70.21,
        "kemiskinan": 7.9,
        "tpt": 4.35,
        "tpak": 70.74
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.44,
        "pdrb_adhk": 19308.46,
        "pdrb_perkapita_adhk": 29433.59,
        "ipm_lf": 71.93,
        "kemiskinan": 7.97,
        "tpt": 5.54,
        "tpak": 69.82
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.87,
        "pdrb_adhk": 19863.24,
        "pdrb_perkapita_adhk": 29881.22,
        "ipm_lf": 72.25,
        "kemiskinan": 8.3,
        "tpt": 3.93,
        "tpak": 66.75
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.46,
        "pdrb_adhk": 20749.07,
        "pdrb_perkapita_adhk": 30787.34,
        "ipm_lf": 72.89,
        "kemiskinan": 7.82,
        "tpt": 4.98,
        "tpak": 67.59
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.03,
        "pdrb_adhk": 21792.07,
        "pdrb_perkapita_adhk": 31910.23,
        "ipm_lf": 73.4,
        "kemiskinan": 7.44,
        "tpt": 4.97,
        "tpak": 67.65
      },
      {
        "tahun": 2024,
        "pertumbuhan": 5.01,
        "pdrb_adhk": 22883.58,
        "pdrb_perkapita_adhk": 33086.06,
        "ipm_lf": 74.15,
        "kemiskinan": 6.97,
        "tpt": 4.88,
        "tpak": 67.75
      },
      {
        "tahun": 2025,
        "pertumbuhan": 5.07,
        "pdrb_adhk": 24043.8,
        "pdrb_perkapita_adhk": 34345.0,
        "ipm_lf": 74.69,
        "kemiskinan": 6.18,
        "tpt": 4.31,
        "tpak": 72.88
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 10862.94,
        "share_persen": 45.18,
        "pertumbuhan": 6.33
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 3953.79,
        "share_persen": 16.44,
        "pertumbuhan": 2.75
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 3746.81,
        "share_persen": 15.58,
        "pertumbuhan": 5.95
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 2036.97,
        "share_persen": 8.47,
        "pertumbuhan": 1.36
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 704.18,
        "share_persen": 2.93,
        "pertumbuhan": 6.85
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 579.91,
        "share_persen": 2.41,
        "pertumbuhan": -0.28
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 572.99,
        "share_persen": 2.38,
        "pertumbuhan": 6.13
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 367.46,
        "share_persen": 1.53,
        "pertumbuhan": 4.79
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 235.52,
        "share_persen": 0.98,
        "pertumbuhan": 4.72
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 206.73,
        "share_persen": 0.86,
        "pertumbuhan": 7.5
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 204.38,
        "share_persen": 0.85,
        "pertumbuhan": 7.42
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 198.93,
        "share_persen": 0.83,
        "pertumbuhan": 12.21
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 122.23,
        "share_persen": 0.51,
        "pertumbuhan": 4.63
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 113.29,
        "share_persen": 0.47,
        "pertumbuhan": 2.6
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 106.47,
        "share_persen": 0.44,
        "pertumbuhan": 6.95
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 28.32,
        "share_persen": 0.12,
        "pertumbuhan": 1.86
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 2.89,
        "share_persen": 0.01,
        "pertumbuhan": 4.53
      }
    ]
  },
  "1219": {
    "kode_wilayah": 1219,
    "nama_wilayah": "Batu Bara",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 3.39,
      "pdrb_adhk": 28549.99,
      "pdrb_adhb": 51388.29,
      "pdrb_perkapita_adhk": 64302.0,
      "ipm_lf": 73.92,
      "kemiskinan": 10.1,
      "tpt": 5.44,
      "tpak": 70.31,
      "share_primer_persen": 22.71,
      "share_sekunder_persen": 50.16,
      "share_tersier_persen": 27.13,
      "pertumbuhan_primer": 2.2,
      "pertumbuhan_sekunder": 2.18,
      "pertumbuhan_tersier": 6.76,
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 44.7
    },
    "proyeksi_2026": {
      "rata_rata_3": 3.75,
      "ols": 3.2,
      "wma3": 3.75,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.64,
      "kategori_risiko": "Sedang",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 4.44,
        "pdrb_adhk": 21165.04,
        "pdrb_perkapita_adhk": 52261.0,
        "ipm_lf": 66.69,
        "kemiskinan": 12.24,
        "tpt": 5.21,
        "tpak": 63.3
      },
      {
        "tahun": 2017,
        "pertumbuhan": 4.11,
        "pdrb_adhk": 22034.26,
        "pdrb_perkapita_adhk": 53862.0,
        "ipm_lf": 67.2,
        "kemiskinan": 12.48,
        "tpt": 5.0,
        "tpak": 66.07
      },
      {
        "tahun": 2018,
        "pertumbuhan": 4.38,
        "pdrb_adhk": 22998.6,
        "pdrb_perkapita_adhk": 55688.0,
        "ipm_lf": 67.67,
        "kemiskinan": 12.57,
        "tpt": 5.42,
        "tpak": 69.58
      },
      {
        "tahun": 2019,
        "pertumbuhan": 4.35,
        "pdrb_adhk": 23998.59,
        "pdrb_perkapita_adhk": 57373.0,
        "ipm_lf": 68.35,
        "kemiskinan": 12.14,
        "tpt": 6.7,
        "tpak": 65.03
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.31,
        "pdrb_adhk": 23923.64,
        "pdrb_perkapita_adhk": 58368.43,
        "ipm_lf": 70.57,
        "kemiskinan": 11.88,
        "tpt": 6.48,
        "tpak": 69.1
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.35,
        "pdrb_adhk": 24486.06,
        "pdrb_perkapita_adhk": 58809.82,
        "ipm_lf": 70.8,
        "kemiskinan": 12.38,
        "tpt": 6.62,
        "tpak": 70.0
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.07,
        "pdrb_adhk": 25482.21,
        "pdrb_perkapita_adhk": 60167.67,
        "ipm_lf": 71.75,
        "kemiskinan": 11.53,
        "tpt": 6.21,
        "tpak": 73.5
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.08,
        "pdrb_adhk": 26522.68,
        "pdrb_perkapita_adhk": 61604.3,
        "ipm_lf": 72.56,
        "kemiskinan": 11.38,
        "tpt": 5.88,
        "tpak": 72.94
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.12,
        "pdrb_adhk": 27614.17,
        "pdrb_perkapita_adhk": 63138.31,
        "ipm_lf": 73.14,
        "kemiskinan": 10.94,
        "tpt": 5.75,
        "tpak": 72.01
      },
      {
        "tahun": 2025,
        "pertumbuhan": 3.39,
        "pdrb_adhk": 28549.99,
        "pdrb_perkapita_adhk": 64302.0,
        "ipm_lf": 73.92,
        "kemiskinan": 10.1,
        "tpt": 5.44,
        "tpak": 70.31
      }
    ],
    "sektor_17": [
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 12756.34,
        "share_persen": 44.68,
        "pertumbuhan": 2.6
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 6444.95,
        "share_persen": 22.57,
        "pertumbuhan": 2.21
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 5087.84,
        "share_persen": 17.82,
        "pertumbuhan": 6.71
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 1538.74,
        "share_persen": 5.39,
        "pertumbuhan": -1.18
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 971.1,
        "share_persen": 3.4,
        "pertumbuhan": 12.52
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 465.41,
        "share_persen": 1.63,
        "pertumbuhan": -0.96
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 334.83,
        "share_persen": 1.17,
        "pertumbuhan": 5.69
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 314.22,
        "share_persen": 1.1,
        "pertumbuhan": 6.23
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 210.57,
        "share_persen": 0.74,
        "pertumbuhan": 5.56
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 131.93,
        "share_persen": 0.46,
        "pertumbuhan": 5.71
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 90.67,
        "share_persen": 0.32,
        "pertumbuhan": 8.96
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 84.84,
        "share_persen": 0.3,
        "pertumbuhan": 2.16
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 37.65,
        "share_persen": 0.13,
        "pertumbuhan": -0.36
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 29.3,
        "share_persen": 0.1,
        "pertumbuhan": 5.66
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 25.41,
        "share_persen": 0.09,
        "pertumbuhan": 6.61
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 18.48,
        "share_persen": 0.06,
        "pertumbuhan": 2.41
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 7.7,
        "share_persen": 0.03,
        "pertumbuhan": 2.2
      }
    ]
  },
  "1220": {
    "kode_wilayah": 1220,
    "nama_wilayah": "Padang Lawas Utara",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.27,
      "pdrb_adhk": 10276.52,
      "pdrb_adhb": 19536.99,
      "pdrb_perkapita_adhk": 35975.0,
      "ipm_lf": 75.12,
      "kemiskinan": 8.04,
      "tpt": 3.73,
      "tpak": 76.19,
      "share_primer_persen": 46.66,
      "share_sekunder_persen": 29.95,
      "share_tersier_persen": 23.39,
      "pertumbuhan_primer": 4.52,
      "pertumbuhan_sekunder": 2.48,
      "pertumbuhan_tersier": 6.12,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 46.4
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.62,
      "ols": 3.72,
      "wma3": 4.62,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.407,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.96,
        "pdrb_adhk": 6991.66,
        "pdrb_perkapita_adhk": 27120.0,
        "ipm_lf": 68.05,
        "kemiskinan": 10.87,
        "tpt": 3.35,
        "tpak": 74.91
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.54,
        "pdrb_adhk": 7378.98,
        "pdrb_perkapita_adhk": 28068.0,
        "ipm_lf": 68.34,
        "kemiskinan": 10.7,
        "tpt": 3.21,
        "tpak": 78.19
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.58,
        "pdrb_adhk": 7791.05,
        "pdrb_perkapita_adhk": 29096.0,
        "ipm_lf": 68.77,
        "kemiskinan": 10.06,
        "tpt": 3.1,
        "tpak": 79.12
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.61,
        "pdrb_adhk": 8228.45,
        "pdrb_perkapita_adhk": 29810.0,
        "ipm_lf": 69.29,
        "kemiskinan": 9.6,
        "tpt": 3.2,
        "tpak": 78.1
      },
      {
        "tahun": 2020,
        "pertumbuhan": 1.14,
        "pdrb_adhk": 8322.51,
        "pdrb_perkapita_adhk": 32035.76,
        "ipm_lf": 71.69,
        "kemiskinan": 9.7,
        "tpt": 3.11,
        "tpak": 66.04
      },
      {
        "tahun": 2021,
        "pertumbuhan": 3.26,
        "pdrb_adhk": 8593.64,
        "pdrb_perkapita_adhk": 32436.41,
        "ipm_lf": 71.96,
        "kemiskinan": 9.92,
        "tpt": 3.19,
        "tpak": 76.82
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.12,
        "pdrb_adhk": 8947.63,
        "pdrb_perkapita_adhk": 33111.42,
        "ipm_lf": 72.77,
        "kemiskinan": 8.94,
        "tpt": 4.31,
        "tpak": 70.33
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.92,
        "pdrb_adhk": 9387.45,
        "pdrb_perkapita_adhk": 34080.68,
        "ipm_lf": 73.45,
        "kemiskinan": 8.79,
        "tpt": 4.42,
        "tpak": 73.41
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.99,
        "pdrb_adhk": 9855.95,
        "pdrb_perkapita_adhk": 35125.18,
        "ipm_lf": 74.16,
        "kemiskinan": 8.97,
        "tpt": 3.99,
        "tpak": 73.01
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.27,
        "pdrb_adhk": 10276.52,
        "pdrb_perkapita_adhk": 35975.0,
        "ipm_lf": 75.12,
        "kemiskinan": 8.04,
        "tpt": 3.73,
        "tpak": 76.19
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 4766.23,
        "share_persen": 46.38,
        "pertumbuhan": 4.55
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 1724.43,
        "share_persen": 16.78,
        "pertumbuhan": 4.07
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 1324.76,
        "share_persen": 12.89,
        "pertumbuhan": 0.43
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1119.19,
        "share_persen": 10.89,
        "pertumbuhan": 8.15
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 381.95,
        "share_persen": 3.72,
        "pertumbuhan": 4.46
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 332.48,
        "share_persen": 3.24,
        "pertumbuhan": 1.46
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 196.18,
        "share_persen": 1.91,
        "pertumbuhan": 7.42
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 97.81,
        "share_persen": 0.95,
        "pertumbuhan": 7.71
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 77.43,
        "share_persen": 0.75,
        "pertumbuhan": 5.33
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 75.58,
        "share_persen": 0.74,
        "pertumbuhan": 5.1
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 67.06,
        "share_persen": 0.65,
        "pertumbuhan": 3.24
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 48.27,
        "share_persen": 0.47,
        "pertumbuhan": 6.01
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 28.38,
        "share_persen": 0.28,
        "pertumbuhan": -0.16
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 24.58,
        "share_persen": 0.24,
        "pertumbuhan": 4.29
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 5.04,
        "share_persen": 0.05,
        "pertumbuhan": 4.48
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 4.13,
        "share_persen": 0.04,
        "pertumbuhan": 4.68
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 3.02,
        "share_persen": 0.03,
        "pertumbuhan": 4.26
      }
    ]
  },
  "1221": {
    "kode_wilayah": 1221,
    "nama_wilayah": "Padang Lawas",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.19,
      "pdrb_adhk": 10064.06,
      "pdrb_adhb": 20555.91,
      "pdrb_perkapita_adhk": 35225.0,
      "ipm_lf": 73.9,
      "kemiskinan": 7.32,
      "tpt": 5.03,
      "tpak": 78.89,
      "share_primer_persen": 54.85,
      "share_sekunder_persen": 28.08,
      "share_tersier_persen": 17.07,
      "pertumbuhan_primer": 4.74,
      "pertumbuhan_sekunder": 2.39,
      "pertumbuhan_tersier": 5.44,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 54.3
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.62,
      "ols": 3.86,
      "wma3": 4.62,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.373,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 6.06,
        "pdrb_adhk": 6725.98,
        "pdrb_perkapita_adhk": 25498.0,
        "ipm_lf": 66.23,
        "kemiskinan": 8.69,
        "tpt": 4.42,
        "tpak": 67.26
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.71,
        "pdrb_adhk": 7110.25,
        "pdrb_perkapita_adhk": 26354.0,
        "ipm_lf": 66.82,
        "kemiskinan": 9.1,
        "tpt": 4.24,
        "tpak": 70.21
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.96,
        "pdrb_adhk": 7534.3,
        "pdrb_perkapita_adhk": 27346.0,
        "ipm_lf": 67.59,
        "kemiskinan": 8.41,
        "tpt": 4.19,
        "tpak": 72.0
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.64,
        "pdrb_adhk": 7959.31,
        "pdrb_perkapita_adhk": 27920.0,
        "ipm_lf": 68.16,
        "kemiskinan": 8.28,
        "tpt": 4.22,
        "tpak": 76.32
      },
      {
        "tahun": 2020,
        "pertumbuhan": 1.18,
        "pdrb_adhk": 8053.5,
        "pdrb_perkapita_adhk": 30960.57,
        "ipm_lf": 70.08,
        "kemiskinan": 8.37,
        "tpt": 4.11,
        "tpak": 76.93
      },
      {
        "tahun": 2021,
        "pertumbuhan": 3.83,
        "pdrb_adhk": 8362.13,
        "pdrb_perkapita_adhk": 31539.87,
        "ipm_lf": 70.48,
        "kemiskinan": 8.69,
        "tpt": 4.07,
        "tpak": 75.23
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.61,
        "pdrb_adhk": 8747.96,
        "pdrb_perkapita_adhk": 32348.33,
        "ipm_lf": 71.41,
        "kemiskinan": 8.05,
        "tpt": 5.9,
        "tpak": 75.1
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.14,
        "pdrb_adhk": 9197.63,
        "pdrb_perkapita_adhk": 33367.31,
        "ipm_lf": 72.16,
        "kemiskinan": 7.89,
        "tpt": 5.75,
        "tpak": 78.14
      },
      {
        "tahun": 2024,
        "pertumbuhan": 5.02,
        "pdrb_adhk": 9659.72,
        "pdrb_perkapita_adhk": 34405.11,
        "ipm_lf": 73.1,
        "kemiskinan": 7.87,
        "tpt": 5.47,
        "tpak": 77.52
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.19,
        "pdrb_adhk": 10064.06,
        "pdrb_perkapita_adhk": 35225.0,
        "ipm_lf": 73.9,
        "kemiskinan": 7.32,
        "tpt": 5.03,
        "tpak": 78.89
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 5466.13,
        "share_persen": 54.31,
        "pertumbuhan": 4.74
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 1404.19,
        "share_persen": 13.95,
        "pertumbuhan": 4.46
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 1391.89,
        "share_persen": 13.83,
        "pertumbuhan": 0.36
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 669.4,
        "share_persen": 6.65,
        "pertumbuhan": 6.21
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 299.71,
        "share_persen": 2.98,
        "pertumbuhan": 6.3
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 250.09,
        "share_persen": 2.48,
        "pertumbuhan": -0.32
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 121.03,
        "share_persen": 1.2,
        "pertumbuhan": 8.81
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 110.02,
        "share_persen": 1.09,
        "pertumbuhan": 7.17
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 86.34,
        "share_persen": 0.86,
        "pertumbuhan": 5.86
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 78.53,
        "share_persen": 0.78,
        "pertumbuhan": 5.91
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 53.53,
        "share_persen": 0.53,
        "pertumbuhan": 4.69
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 53.68,
        "share_persen": 0.53,
        "pertumbuhan": 6.72
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 41.27,
        "share_persen": 0.41,
        "pertumbuhan": 6.2
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 29.86,
        "share_persen": 0.3,
        "pertumbuhan": 3.96
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 4.96,
        "share_persen": 0.05,
        "pertumbuhan": 6.49
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 3.3,
        "share_persen": 0.03,
        "pertumbuhan": 6.13
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 0.14,
        "share_persen": 0.0,
        "pertumbuhan": 6.3
      }
    ]
  },
  "1222": {
    "kode_wilayah": 1222,
    "nama_wilayah": "Labuhan Batu Selatan",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.7,
      "pdrb_adhk": 23682.47,
      "pdrb_adhb": 46170.5,
      "pdrb_perkapita_adhk": 69201.0,
      "ipm_lf": 75.74,
      "kemiskinan": 6.8,
      "tpt": 3.19,
      "tpak": 69.62,
      "share_primer_persen": 34.88,
      "share_sekunder_persen": 44.77,
      "share_tersier_persen": 20.35,
      "pertumbuhan_primer": 5.47,
      "pertumbuhan_sekunder": 4.09,
      "pertumbuhan_tersier": 4.74,
      "sektor_dominan_nama": "Industri Pengolahan",
      "sektor_dominan_share_persen": 38.7
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.8,
      "ols": 4.27,
      "wma3": 4.8,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.329,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.19,
        "pdrb_adhk": 16088.42,
        "pdrb_perkapita_adhk": 50217.0,
        "ipm_lf": 70.28,
        "kemiskinan": 11.49,
        "tpt": 5.92,
        "tpak": 63.49
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.09,
        "pdrb_adhk": 16907.59,
        "pdrb_perkapita_adhk": 51733.0,
        "ipm_lf": 70.48,
        "kemiskinan": 11.63,
        "tpt": 5.68,
        "tpak": 66.27
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.27,
        "pdrb_adhk": 17797.95,
        "pdrb_perkapita_adhk": 53460.0,
        "ipm_lf": 70.98,
        "kemiskinan": 10.0,
        "tpt": 4.79,
        "tpak": 68.58
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.35,
        "pdrb_adhk": 18750.16,
        "pdrb_perkapita_adhk": 54619.0,
        "ipm_lf": 71.39,
        "kemiskinan": 8.94,
        "tpt": 4.75,
        "tpak": 65.73
      },
      {
        "tahun": 2020,
        "pertumbuhan": 0.8,
        "pdrb_adhk": 18899.31,
        "pdrb_perkapita_adhk": 60340.69,
        "ipm_lf": 72.86,
        "kemiskinan": 8.34,
        "tpt": 4.9,
        "tpak": 60.94
      },
      {
        "tahun": 2021,
        "pertumbuhan": 3.82,
        "pdrb_adhk": 19620.41,
        "pdrb_perkapita_adhk": 61527.78,
        "ipm_lf": 73.15,
        "kemiskinan": 8.53,
        "tpt": 4.71,
        "tpak": 66.38
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.74,
        "pdrb_adhk": 20549.86,
        "pdrb_perkapita_adhk": 63251.15,
        "ipm_lf": 73.59,
        "kemiskinan": 8.09,
        "tpt": 3.15,
        "tpak": 66.76
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.94,
        "pdrb_adhk": 21565.33,
        "pdrb_perkapita_adhk": 65192.03,
        "ipm_lf": 74.23,
        "kemiskinan": 8.06,
        "tpt": 3.43,
        "tpak": 73.2
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.89,
        "pdrb_adhk": 22619.57,
        "pdrb_perkapita_adhk": 67204.75,
        "ipm_lf": 75.11,
        "kemiskinan": 7.73,
        "tpt": 3.24,
        "tpak": 71.92
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.7,
        "pdrb_adhk": 23682.47,
        "pdrb_perkapita_adhk": 69201.0,
        "ipm_lf": 75.74,
        "kemiskinan": 6.8,
        "tpt": 3.19,
        "tpak": 69.62
      }
    ],
    "sektor_17": [
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 9157.28,
        "share_persen": 38.67,
        "pertumbuhan": 4.75
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 8188.36,
        "share_persen": 34.58,
        "pertumbuhan": 5.51
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 2911.14,
        "share_persen": 12.29,
        "pertumbuhan": 4.37
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 1426.56,
        "share_persen": 6.02,
        "pertumbuhan": -0.01
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 565.29,
        "share_persen": 2.39,
        "pertumbuhan": 7.42
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 298.0,
        "share_persen": 1.26,
        "pertumbuhan": 2.15
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 253.41,
        "share_persen": 1.07,
        "pertumbuhan": 7.18
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 207.59,
        "share_persen": 0.88,
        "pertumbuhan": 4.53
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 195.65,
        "share_persen": 0.83,
        "pertumbuhan": 2.31
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 146.48,
        "share_persen": 0.62,
        "pertumbuhan": 6.57
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 116.26,
        "share_persen": 0.49,
        "pertumbuhan": 4.39
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 78.67,
        "share_persen": 0.33,
        "pertumbuhan": 5.71
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 71.14,
        "share_persen": 0.3,
        "pertumbuhan": 1.63
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 28.67,
        "share_persen": 0.12,
        "pertumbuhan": 5.91
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 18.75,
        "share_persen": 0.08,
        "pertumbuhan": 2.37
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 15.01,
        "share_persen": 0.06,
        "pertumbuhan": 3.98
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 4.21,
        "share_persen": 0.02,
        "pertumbuhan": 4.83
      }
    ]
  },
  "1223": {
    "kode_wilayah": 1223,
    "nama_wilayah": "Labuhan Batu Utara",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.14,
      "pdrb_adhk": 21378.55,
      "pdrb_adhb": 39677.85,
      "pdrb_perkapita_adhk": 51454.0,
      "ipm_lf": 76.71,
      "kemiskinan": 8.42,
      "tpt": 4.21,
      "tpak": 73.4,
      "share_primer_persen": 42.87,
      "share_sekunder_persen": 31.14,
      "share_tersier_persen": 25.99,
      "pertumbuhan_primer": 3.98,
      "pertumbuhan_sekunder": 3.51,
      "pertumbuhan_tersier": 5.2,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 42.2
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.28,
      "ols": 3.72,
      "wma3": 4.28,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.467,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.21,
        "pdrb_adhk": 14843.99,
        "pdrb_perkapita_adhk": 41875.0,
        "ipm_lf": 70.26,
        "kemiskinan": 10.97,
        "tpt": 6.62,
        "tpak": 60.27
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.11,
        "pdrb_adhk": 15602.05,
        "pdrb_perkapita_adhk": 43619.0,
        "ipm_lf": 70.79,
        "kemiskinan": 11.28,
        "tpt": 6.35,
        "tpak": 62.91
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.2,
        "pdrb_adhk": 16413.33,
        "pdrb_perkapita_adhk": 45476.0,
        "ipm_lf": 71.08,
        "kemiskinan": 10.12,
        "tpt": 5.68,
        "tpak": 69.81
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.15,
        "pdrb_adhk": 17259.19,
        "pdrb_perkapita_adhk": 47263.0,
        "ipm_lf": 71.43,
        "kemiskinan": 9.57,
        "tpt": 5.81,
        "tpak": 66.91
      },
      {
        "tahun": 2020,
        "pertumbuhan": 0.27,
        "pdrb_adhk": 17306.59,
        "pdrb_perkapita_adhk": 45457.41,
        "ipm_lf": 73.47,
        "kemiskinan": 9.53,
        "tpt": 6.82,
        "tpak": 68.08
      },
      {
        "tahun": 2021,
        "pertumbuhan": 3.83,
        "pdrb_adhk": 17969.26,
        "pdrb_perkapita_adhk": 46346.68,
        "ipm_lf": 73.73,
        "kemiskinan": 10.02,
        "tpt": 5.74,
        "tpak": 65.73
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.62,
        "pdrb_adhk": 18799.03,
        "pdrb_perkapita_adhk": 47611.4,
        "ipm_lf": 74.61,
        "kemiskinan": 9.09,
        "tpt": 3.75,
        "tpak": 65.31
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.76,
        "pdrb_adhk": 19693.28,
        "pdrb_perkapita_adhk": 49004.95,
        "ipm_lf": 75.45,
        "kemiskinan": 9.08,
        "tpt": 4.84,
        "tpak": 64.68
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.24,
        "pdrb_adhk": 20527.76,
        "pdrb_perkapita_adhk": 50220.94,
        "ipm_lf": 76.2,
        "kemiskinan": 8.98,
        "tpt": 4.6,
        "tpak": 64.87
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.14,
        "pdrb_adhk": 21378.55,
        "pdrb_perkapita_adhk": 51454.0,
        "ipm_lf": 76.71,
        "kemiskinan": 8.42,
        "tpt": 4.21,
        "tpak": 73.4
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 9027.64,
        "share_persen": 42.23,
        "pertumbuhan": 4.0
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 5404.35,
        "share_persen": 25.28,
        "pertumbuhan": 4.46
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 3471.83,
        "share_persen": 16.24,
        "pertumbuhan": 5.93
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 1232.49,
        "share_persen": 5.77,
        "pertumbuhan": -0.45
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 614.05,
        "share_persen": 2.87,
        "pertumbuhan": 6.17
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 405.24,
        "share_persen": 1.9,
        "pertumbuhan": -0.09
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 258.01,
        "share_persen": 1.21,
        "pertumbuhan": 6.54
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 234.46,
        "share_persen": 1.1,
        "pertumbuhan": 3.83
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 163.26,
        "share_persen": 0.76,
        "pertumbuhan": 1.08
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 142.88,
        "share_persen": 0.67,
        "pertumbuhan": 3.81
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 138.05,
        "share_persen": 0.65,
        "pertumbuhan": 2.57
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 125.7,
        "share_persen": 0.59,
        "pertumbuhan": 5.92
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 84.48,
        "share_persen": 0.4,
        "pertumbuhan": 6.41
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 31.33,
        "share_persen": 0.15,
        "pertumbuhan": 4.69
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 24.29,
        "share_persen": 0.11,
        "pertumbuhan": 0.99
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 17.12,
        "share_persen": 0.08,
        "pertumbuhan": 1.85
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 3.38,
        "share_persen": 0.02,
        "pertumbuhan": 5.08
      }
    ]
  },
  "1224": {
    "kode_wilayah": 1224,
    "nama_wilayah": "Nias Utara",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 3.4,
      "pdrb_adhk": 2769.93,
      "pdrb_adhb": 5128.29,
      "pdrb_perkapita_adhk": 17157.0,
      "ipm_lf": 67.38,
      "kemiskinan": 20.79,
      "tpt": 2.4,
      "tpak": 78.91,
      "share_primer_persen": 60.77,
      "share_sekunder_persen": 8.74,
      "share_tersier_persen": 30.49,
      "pertumbuhan_primer": 2.9,
      "pertumbuhan_sekunder": 1.68,
      "pertumbuhan_tersier": 4.91,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 54.7
    },
    "proyeksi_2026": {
      "rata_rata_3": 3.54,
      "ols": 2.76,
      "wma3": 3.54,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.595,
      "kategori_risiko": "Sedang",
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 4.59,
        "pdrb_adhk": 2043.91,
        "pdrb_perkapita_adhk": 15139.0,
        "ipm_lf": 60.23,
        "kemiskinan": 30.92,
        "tpt": 2.78,
        "tpak": 70.56
      },
      {
        "tahun": 2017,
        "pertumbuhan": 4.43,
        "pdrb_adhk": 2134.49,
        "pdrb_perkapita_adhk": 15684.0,
        "ipm_lf": 60.57,
        "kemiskinan": 29.06,
        "tpt": 2.67,
        "tpak": 73.65
      },
      {
        "tahun": 2018,
        "pertumbuhan": 4.42,
        "pdrb_adhk": 2228.75,
        "pdrb_perkapita_adhk": 16268.0,
        "ipm_lf": 61.08,
        "kemiskinan": 26.56,
        "tpt": 2.4,
        "tpak": 79.85
      },
      {
        "tahun": 2019,
        "pertumbuhan": 4.65,
        "pdrb_adhk": 2332.44,
        "pdrb_perkapita_adhk": 16883.0,
        "ipm_lf": 61.98,
        "kemiskinan": 24.99,
        "tpt": 3.06,
        "tpak": 75.71
      },
      {
        "tahun": 2020,
        "pertumbuhan": 1.58,
        "pdrb_adhk": 2369.36,
        "pdrb_perkapita_adhk": 16142.68,
        "ipm_lf": 63.17,
        "kemiskinan": 25.07,
        "tpt": 4.54,
        "tpak": 73.71
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.02,
        "pdrb_adhk": 2417.2,
        "pdrb_perkapita_adhk": 16095.97,
        "ipm_lf": 63.63,
        "kemiskinan": 25.66,
        "tpt": 3.0,
        "tpak": 74.27
      },
      {
        "tahun": 2022,
        "pertumbuhan": 3.03,
        "pdrb_adhk": 2490.49,
        "pdrb_perkapita_adhk": 16275.35,
        "ipm_lf": 64.55,
        "kemiskinan": 23.4,
        "tpt": 2.59,
        "tpak": 77.75
      },
      {
        "tahun": 2023,
        "pertumbuhan": 3.79,
        "pdrb_adhk": 2584.78,
        "pdrb_perkapita_adhk": 16582.6,
        "ipm_lf": 65.44,
        "kemiskinan": 21.79,
        "tpt": 2.57,
        "tpak": 81.27
      },
      {
        "tahun": 2024,
        "pertumbuhan": 3.64,
        "pdrb_adhk": 2678.92,
        "pdrb_perkapita_adhk": 16882.93,
        "ipm_lf": 66.42,
        "kemiskinan": 21.5,
        "tpt": 2.82,
        "tpak": 79.7
      },
      {
        "tahun": 2025,
        "pertumbuhan": 3.4,
        "pdrb_adhk": 2769.93,
        "pdrb_perkapita_adhk": 17157.0,
        "ipm_lf": 67.38,
        "kemiskinan": 20.79,
        "tpt": 2.4,
        "tpak": 78.91
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 1516.1,
        "share_persen": 54.73,
        "pertumbuhan": 3.17
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 305.85,
        "share_persen": 11.04,
        "pertumbuhan": 6.81
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 230.69,
        "share_persen": 8.33,
        "pertumbuhan": 1.63
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 174.49,
        "share_persen": 6.3,
        "pertumbuhan": 3.55
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 167.15,
        "share_persen": 6.03,
        "pertumbuhan": 0.5
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 86.78,
        "share_persen": 3.13,
        "pertumbuhan": 1.79
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 74.94,
        "share_persen": 2.71,
        "pertumbuhan": 7.82
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 59.54,
        "share_persen": 2.15,
        "pertumbuhan": 4.42
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 50.44,
        "share_persen": 1.82,
        "pertumbuhan": 3.07
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 45.92,
        "share_persen": 1.66,
        "pertumbuhan": 3.64
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 24.13,
        "share_persen": 0.87,
        "pertumbuhan": 2.9
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 13.26,
        "share_persen": 0.48,
        "pertumbuhan": 3.61
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 7.6,
        "share_persen": 0.27,
        "pertumbuhan": 4.36
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 6.01,
        "share_persen": 0.22,
        "pertumbuhan": 2.21
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 4.05,
        "share_persen": 0.15,
        "pertumbuhan": 2.61
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 1.72,
        "share_persen": 0.06,
        "pertumbuhan": 2.54
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 1.25,
        "share_persen": 0.05,
        "pertumbuhan": 4.61
      }
    ]
  },
  "1225": {
    "kode_wilayah": 1225,
    "nama_wilayah": "Nias Barat",
    "jenis_wilayah": "Kabupaten",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 2.23,
      "pdrb_adhk": 1458.9,
      "pdrb_adhb": 2671.71,
      "pdrb_perkapita_adhk": 14718.0,
      "ipm_lf": 66.65,
      "kemiskinan": 22.47,
      "tpt": 0.97,
      "tpak": 82.6,
      "share_primer_persen": 60.64,
      "share_sekunder_persen": 9.0,
      "share_tersier_persen": 30.36,
      "pertumbuhan_primer": 2.73,
      "pertumbuhan_sekunder": 0.06,
      "pertumbuhan_tersier": 1.89,
      "sektor_dominan_nama": "Pertanian, Kehutanan, dan Perikanan",
      "sektor_dominan_share_persen": 57.2
    },
    "proyeksi_2026": {
      "rata_rata_3": 3.03,
      "ols": 2.27,
      "wma3": 3.03,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.862,
      "kategori_risiko": "Sedang",
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 4.83,
        "pdrb_adhk": 1074.48,
        "pdrb_perkapita_adhk": 12598.0,
        "ipm_lf": 59.03,
        "kemiskinan": 28.36,
        "tpt": 1.28,
        "tpak": 80.39
      },
      {
        "tahun": 2017,
        "pertumbuhan": 4.81,
        "pdrb_adhk": 1126.19,
        "pdrb_perkapita_adhk": 13126.0,
        "ipm_lf": 59.56,
        "kemiskinan": 27.23,
        "tpt": 1.23,
        "tpak": 83.91
      },
      {
        "tahun": 2018,
        "pertumbuhan": 4.77,
        "pdrb_adhk": 1179.91,
        "pdrb_perkapita_adhk": 13689.0,
        "ipm_lf": 60.42,
        "kemiskinan": 26.72,
        "tpt": 1.29,
        "tpak": 90.86
      },
      {
        "tahun": 2019,
        "pertumbuhan": 4.82,
        "pdrb_adhk": 1236.73,
        "pdrb_perkapita_adhk": 15102.0,
        "ipm_lf": 61.14,
        "kemiskinan": 25.51,
        "tpt": 1.65,
        "tpak": 82.11
      },
      {
        "tahun": 2020,
        "pertumbuhan": 1.66,
        "pdrb_adhk": 1257.28,
        "pdrb_perkapita_adhk": 14000.41,
        "ipm_lf": 62.58,
        "kemiskinan": 25.69,
        "tpt": 1.71,
        "tpak": 51.83
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.26,
        "pdrb_adhk": 1285.7,
        "pdrb_perkapita_adhk": 14063.35,
        "ipm_lf": 63.05,
        "kemiskinan": 26.42,
        "tpt": 0.74,
        "tpak": 82.08
      },
      {
        "tahun": 2022,
        "pertumbuhan": 3.01,
        "pdrb_adhk": 1324.42,
        "pdrb_perkapita_adhk": 14181.1,
        "ipm_lf": 63.96,
        "kemiskinan": 24.75,
        "tpt": 0.53,
        "tpak": 84.63
      },
      {
        "tahun": 2023,
        "pertumbuhan": 3.72,
        "pdrb_adhk": 1373.71,
        "pdrb_perkapita_adhk": 14409.44,
        "ipm_lf": 64.68,
        "kemiskinan": 22.81,
        "tpt": 0.8,
        "tpak": 81.08
      },
      {
        "tahun": 2024,
        "pertumbuhan": 3.89,
        "pdrb_adhk": 1427.11,
        "pdrb_perkapita_adhk": 14674.52,
        "ipm_lf": 65.66,
        "kemiskinan": 22.68,
        "tpt": 1.0,
        "tpak": 81.18
      },
      {
        "tahun": 2025,
        "pertumbuhan": 2.23,
        "pdrb_adhk": 1458.9,
        "pdrb_perkapita_adhk": 14718.0,
        "ipm_lf": 66.65,
        "kemiskinan": 22.47,
        "tpt": 0.97,
        "tpak": 82.6
      }
    ],
    "sektor_17": [
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 833.89,
        "share_persen": 57.16,
        "pertumbuhan": 2.81
      },
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 176.78,
        "share_persen": 12.12,
        "pertumbuhan": 1.16
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 125.84,
        "share_persen": 8.63,
        "pertumbuhan": -0.04
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 105.4,
        "share_persen": 7.22,
        "pertumbuhan": -0.01
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 50.83,
        "share_persen": 3.48,
        "pertumbuhan": 1.37
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 36.22,
        "share_persen": 2.48,
        "pertumbuhan": 5.44
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 27.74,
        "share_persen": 1.9,
        "pertumbuhan": 3.41
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 25.84,
        "share_persen": 1.77,
        "pertumbuhan": 2.31
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 24.94,
        "share_persen": 1.71,
        "pertumbuhan": 2.82
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 22.79,
        "share_persen": 1.56,
        "pertumbuhan": 6.2
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 10.31,
        "share_persen": 0.71,
        "pertumbuhan": 2.58
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 7.99,
        "share_persen": 0.55,
        "pertumbuhan": 2.69
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 3.66,
        "share_persen": 0.25,
        "pertumbuhan": 7.06
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 3.41,
        "share_persen": 0.23,
        "pertumbuhan": 4.86
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 1.99,
        "share_persen": 0.14,
        "pertumbuhan": -0.74
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 1.22,
        "share_persen": 0.08,
        "pertumbuhan": 10.28
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 0.04,
        "share_persen": 0.0,
        "pertumbuhan": 3.73
      }
    ]
  },
  "1271": {
    "kode_wilayah": 1271,
    "nama_wilayah": "Sibolga",
    "jenis_wilayah": "Kota",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 3.03,
      "pdrb_adhk": 4178.0,
      "pdrb_adhb": 7575.0,
      "pdrb_perkapita_adhk": 45293.0,
      "ipm_lf": 78.11,
      "kemiskinan": 10.28,
      "tpt": 6.44,
      "tpak": 69.1,
      "share_primer_persen": 17.48,
      "share_sekunder_persen": 15.66,
      "share_tersier_persen": 66.86,
      "pertumbuhan_primer": 0.68,
      "pertumbuhan_sekunder": 0.75,
      "pertumbuhan_tersier": 4.21,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 28.8
    },
    "proyeksi_2026": {
      "rata_rata_3": 3.52,
      "ols": 2.58,
      "wma3": 3.52,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.652,
      "kategori_risiko": "Sedang",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.15,
        "pdrb_adhk": 3063.07,
        "pdrb_perkapita_adhk": 35293.0,
        "ipm_lf": 72.0,
        "kemiskinan": 13.3,
        "tpt": 9.69,
        "tpak": 68.45
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.27,
        "pdrb_adhk": 3224.58,
        "pdrb_perkapita_adhk": 37026.0,
        "ipm_lf": 72.28,
        "kemiskinan": 13.69,
        "tpt": 9.29,
        "tpak": 71.45
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.25,
        "pdrb_adhk": 3393.91,
        "pdrb_perkapita_adhk": 38869.0,
        "ipm_lf": 72.65,
        "kemiskinan": 12.38,
        "tpt": 8.71,
        "tpak": 74.58
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.2,
        "pdrb_adhk": 3570.33,
        "pdrb_perkapita_adhk": 40822.0,
        "ipm_lf": 73.41,
        "kemiskinan": 12.36,
        "tpt": 7.46,
        "tpak": 71.24
      },
      {
        "tahun": 2020,
        "pertumbuhan": -1.36,
        "pdrb_adhk": 3521.72,
        "pdrb_perkapita_adhk": 39360.25,
        "ipm_lf": 75.56,
        "kemiskinan": 11.95,
        "tpt": 8.0,
        "tpak": 70.38
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.1,
        "pdrb_adhk": 3595.7,
        "pdrb_perkapita_adhk": 39814.69,
        "ipm_lf": 75.87,
        "kemiskinan": 12.33,
        "tpt": 8.72,
        "tpak": 71.19
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.15,
        "pdrb_adhk": 3745.07,
        "pdrb_perkapita_adhk": 41245.31,
        "ipm_lf": 76.69,
        "kemiskinan": 11.47,
        "tpt": 7.05,
        "tpak": 65.85
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.2,
        "pdrb_adhk": 3902.42,
        "pdrb_perkapita_adhk": 42759.18,
        "ipm_lf": 77.07,
        "kemiskinan": 11.42,
        "tpt": 6.79,
        "tpak": 71.18
      },
      {
        "tahun": 2024,
        "pertumbuhan": 3.92,
        "pdrb_adhk": 4055.3,
        "pdrb_perkapita_adhk": 44200.94,
        "ipm_lf": 77.52,
        "kemiskinan": 11.39,
        "tpt": 6.52,
        "tpak": 70.83
      },
      {
        "tahun": 2025,
        "pertumbuhan": 3.03,
        "pdrb_adhk": 4178.0,
        "pdrb_perkapita_adhk": 45293.0,
        "ipm_lf": 78.11,
        "kemiskinan": 10.28,
        "tpt": 6.44,
        "tpak": 69.1
      }
    ],
    "sektor_17": [
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1202.34,
        "share_persen": 28.78,
        "pertumbuhan": 4.96
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 730.15,
        "share_persen": 17.48,
        "pertumbuhan": 0.68
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 443.69,
        "share_persen": 10.62,
        "pertumbuhan": -0.04
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 406.42,
        "share_persen": 9.73,
        "pertumbuhan": 5.92
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 283.41,
        "share_persen": 6.78,
        "pertumbuhan": 1.05
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 228.7,
        "share_persen": 5.47,
        "pertumbuhan": 4.23
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 211.53,
        "share_persen": 5.06,
        "pertumbuhan": 3.88
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 192.89,
        "share_persen": 4.62,
        "pertumbuhan": 2.73
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 187.35,
        "share_persen": 4.48,
        "pertumbuhan": 2.72
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 107.67,
        "share_persen": 2.58,
        "pertumbuhan": 1.28
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 69.8,
        "share_persen": 1.67,
        "pertumbuhan": 1.88
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 56.14,
        "share_persen": 1.34,
        "pertumbuhan": 6.72
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 23.98,
        "share_persen": 0.57,
        "pertumbuhan": 4.55
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 16.15,
        "share_persen": 0.39,
        "pertumbuhan": 6.88
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 12.47,
        "share_persen": 0.3,
        "pertumbuhan": -0.36
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 5.18,
        "share_persen": 0.12,
        "pertumbuhan": -0.91
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 0.1,
        "share_persen": 0.0,
        "pertumbuhan": 0.39
      }
    ]
  },
  "1272": {
    "kode_wilayah": 1272,
    "nama_wilayah": "Tanjung Balai",
    "jenis_wilayah": "Kota",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.76,
      "pdrb_adhk": 7065.41,
      "pdrb_adhb": 13141.28,
      "pdrb_perkapita_adhk": 37569.0,
      "ipm_lf": 76.7,
      "kemiskinan": 10.67,
      "tpt": 3.81,
      "tpak": 73.02,
      "share_primer_persen": 16.28,
      "share_sekunder_persen": 35.11,
      "share_tersier_persen": 48.61,
      "pertumbuhan_primer": 1.46,
      "pertumbuhan_sekunder": 4.06,
      "pertumbuhan_tersier": 6.44,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 24.2
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.83,
      "ols": 3.64,
      "wma3": 4.83,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.521,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.76,
        "pdrb_adhk": 4904.54,
        "pdrb_perkapita_adhk": 29007.0,
        "ipm_lf": 67.09,
        "kemiskinan": 14.49,
        "tpt": 5.74,
        "tpak": 67.5
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.51,
        "pdrb_adhk": 5174.85,
        "pdrb_perkapita_adhk": 30229.0,
        "ipm_lf": 67.41,
        "kemiskinan": 14.46,
        "tpt": 5.5,
        "tpak": 70.46
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.77,
        "pdrb_adhk": 5473.63,
        "pdrb_perkapita_adhk": 31584.0,
        "ipm_lf": 68.0,
        "kemiskinan": 14.64,
        "tpt": 5.56,
        "tpak": 70.36
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.79,
        "pdrb_adhk": 5790.37,
        "pdrb_perkapita_adhk": 32861.0,
        "ipm_lf": 68.51,
        "kemiskinan": 14.04,
        "tpt": 6.75,
        "tpak": 65.02
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.47,
        "pdrb_adhk": 5763.21,
        "pdrb_perkapita_adhk": 32838.96,
        "ipm_lf": 73.48,
        "kemiskinan": 13.33,
        "tpt": 6.97,
        "tpak": 65.84
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.35,
        "pdrb_adhk": 5898.81,
        "pdrb_perkapita_adhk": 33119.83,
        "ipm_lf": 73.78,
        "kemiskinan": 13.4,
        "tpt": 6.59,
        "tpak": 66.57
      },
      {
        "tahun": 2022,
        "pertumbuhan": 3.94,
        "pdrb_adhk": 6131.04,
        "pdrb_perkapita_adhk": 33939.74,
        "ipm_lf": 74.73,
        "kemiskinan": 12.45,
        "tpt": 4.62,
        "tpak": 70.77
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.86,
        "pdrb_adhk": 6428.77,
        "pdrb_perkapita_adhk": 35097.26,
        "ipm_lf": 75.42,
        "kemiskinan": 12.21,
        "tpt": 4.47,
        "tpak": 69.79
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.91,
        "pdrb_adhk": 6744.35,
        "pdrb_perkapita_adhk": 36328.88,
        "ipm_lf": 75.95,
        "kemiskinan": 11.97,
        "tpt": 4.08,
        "tpak": 69.57
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.76,
        "pdrb_adhk": 7065.41,
        "pdrb_perkapita_adhk": 37569.0,
        "ipm_lf": 76.7,
        "kemiskinan": 10.67,
        "tpt": 3.81,
        "tpak": 73.02
      }
    ],
    "sektor_17": [
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1712.63,
        "share_persen": 24.24,
        "pertumbuhan": 7.82
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 1450.69,
        "share_persen": 20.53,
        "pertumbuhan": 6.25
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 1009.09,
        "share_persen": 14.28,
        "pertumbuhan": 1.29
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 967.79,
        "share_persen": 13.7,
        "pertumbuhan": 0.98
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 457.26,
        "share_persen": 6.47,
        "pertumbuhan": 8.36
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 370.7,
        "share_persen": 5.25,
        "pertumbuhan": 0.07
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 223.45,
        "share_persen": 3.16,
        "pertumbuhan": 6.99
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 181.95,
        "share_persen": 2.58,
        "pertumbuhan": 7.28
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 141.38,
        "share_persen": 2.0,
        "pertumbuhan": 2.69
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 120.48,
        "share_persen": 1.71,
        "pertumbuhan": 2.93
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 119.18,
        "share_persen": 1.69,
        "pertumbuhan": 5.21
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 92.19,
        "share_persen": 1.3,
        "pertumbuhan": 3.84
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 79.35,
        "share_persen": 1.12,
        "pertumbuhan": 5.69
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 54.58,
        "share_persen": 0.77,
        "pertumbuhan": 5.07
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 50.54,
        "share_persen": 0.72,
        "pertumbuhan": 3.47
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 22.57,
        "share_persen": 0.32,
        "pertumbuhan": 6.1
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 11.6,
        "share_persen": 0.16,
        "pertumbuhan": 3.64
      }
    ]
  },
  "1273": {
    "kode_wilayah": 1273,
    "nama_wilayah": "Pematang Siantar",
    "jenis_wilayah": "Kota",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.09,
      "pdrb_adhk": 11210.47,
      "pdrb_adhb": 18451.1,
      "pdrb_perkapita_adhk": 40152.0,
      "ipm_lf": 81.71,
      "kemiskinan": 6.24,
      "tpt": 7.74,
      "tpak": 73.73,
      "share_primer_persen": 1.56,
      "share_sekunder_persen": 26.81,
      "share_tersier_persen": 71.63,
      "pertumbuhan_primer": 3.75,
      "pertumbuhan_sekunder": 1.74,
      "pertumbuhan_tersier": 5.01,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 29.9
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.29,
      "ols": 3.15,
      "wma3": 4.29,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.408,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 4.86,
        "pdrb_adhk": 8380.77,
        "pdrb_perkapita_adhk": 33590.0,
        "ipm_lf": 76.9,
        "kemiskinan": 9.99,
        "tpt": 9.18,
        "tpak": 64.3
      },
      {
        "tahun": 2017,
        "pertumbuhan": 4.41,
        "pdrb_adhk": 8750.15,
        "pdrb_perkapita_adhk": 34790.0,
        "ipm_lf": 77.54,
        "kemiskinan": 10.1,
        "tpt": 8.8,
        "tpak": 67.12
      },
      {
        "tahun": 2018,
        "pertumbuhan": 4.8,
        "pdrb_adhk": 9170.19,
        "pdrb_perkapita_adhk": 36174.0,
        "ipm_lf": 77.88,
        "kemiskinan": 8.7,
        "tpt": 12.12,
        "tpak": 66.29
      },
      {
        "tahun": 2019,
        "pertumbuhan": 4.82,
        "pdrb_adhk": 9611.74,
        "pdrb_perkapita_adhk": 37563.0,
        "ipm_lf": 78.57,
        "kemiskinan": 8.63,
        "tpt": 11.12,
        "tpak": 71.3
      },
      {
        "tahun": 2020,
        "pertumbuhan": -1.89,
        "pdrb_adhk": 9430.04,
        "pdrb_perkapita_adhk": 35261.71,
        "ipm_lf": 78.75,
        "kemiskinan": 8.27,
        "tpt": 11.5,
        "tpak": 70.45
      },
      {
        "tahun": 2021,
        "pertumbuhan": 1.25,
        "pdrb_adhk": 9547.7,
        "pdrb_perkapita_adhk": 35332.66,
        "ipm_lf": 79.17,
        "kemiskinan": 8.52,
        "tpt": 11.0,
        "tpak": 68.8
      },
      {
        "tahun": 2022,
        "pertumbuhan": 3.47,
        "pdrb_adhk": 9878.87,
        "pdrb_perkapita_adhk": 36243.57,
        "ipm_lf": 79.71,
        "kemiskinan": 7.88,
        "tpt": 9.36,
        "tpak": 65.27
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.22,
        "pdrb_adhk": 10295.84,
        "pdrb_perkapita_adhk": 37461.49,
        "ipm_lf": 80.46,
        "kemiskinan": 7.24,
        "tpt": 8.62,
        "tpak": 70.96
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.61,
        "pdrb_adhk": 10769.97,
        "pdrb_perkapita_adhk": 38873.19,
        "ipm_lf": 81.17,
        "kemiskinan": 7.2,
        "tpt": 8.0,
        "tpak": 71.82
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.09,
        "pdrb_adhk": 11210.47,
        "pdrb_perkapita_adhk": 40152.0,
        "ipm_lf": 81.71,
        "kemiskinan": 6.24,
        "tpt": 7.74,
        "tpak": 73.73
      }
    ],
    "sektor_17": [
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 3347.19,
        "share_persen": 29.86,
        "pertumbuhan": 7.7
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 1923.76,
        "share_persen": 17.16,
        "pertumbuhan": 0.94
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 1017.83,
        "share_persen": 9.08,
        "pertumbuhan": 3.33
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 851.76,
        "share_persen": 7.6,
        "pertumbuhan": 5.08
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 845.56,
        "share_persen": 7.54,
        "pertumbuhan": 1.63
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 772.15,
        "share_persen": 6.89,
        "pertumbuhan": 4.23
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 681.5,
        "share_persen": 6.08,
        "pertumbuhan": 6.16
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 525.79,
        "share_persen": 4.69,
        "pertumbuhan": -1.24
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 435.69,
        "share_persen": 3.89,
        "pertumbuhan": 2.66
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 275.67,
        "share_persen": 2.46,
        "pertumbuhan": 1.91
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 173.43,
        "share_persen": 1.55,
        "pertumbuhan": 3.77
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 135.9,
        "share_persen": 1.21,
        "pertumbuhan": 3.94
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 95.47,
        "share_persen": 0.85,
        "pertumbuhan": 1.73
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 63.76,
        "share_persen": 0.57,
        "pertumbuhan": 2.14
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 33.27,
        "share_persen": 0.3,
        "pertumbuhan": 1.07
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 30.73,
        "share_persen": 0.27,
        "pertumbuhan": 1.06
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 1.0,
        "share_persen": 0.01,
        "pertumbuhan": 0.63
      }
    ]
  },
  "1274": {
    "kode_wilayah": 1274,
    "nama_wilayah": "Tebing Tinggi",
    "jenis_wilayah": "Kota",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 3.07,
      "pdrb_adhk": 4637.74,
      "pdrb_adhb": 8265.04,
      "pdrb_perkapita_adhk": 25347.0,
      "ipm_lf": 79.26,
      "kemiskinan": 8.74,
      "tpt": 5.99,
      "tpak": 71.77,
      "share_primer_persen": 1.53,
      "share_sekunder_persen": 24.98,
      "share_tersier_persen": 73.49,
      "pertumbuhan_primer": 2.65,
      "pertumbuhan_sekunder": 1.91,
      "pertumbuhan_tersier": 3.48,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 25.7
    },
    "proyeksi_2026": {
      "rata_rata_3": 3.32,
      "ols": 2.45,
      "wma3": 3.32,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.648,
      "kategori_risiko": "Sedang",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.11,
        "pdrb_adhk": 3400.75,
        "pdrb_perkapita_adhk": 21402.0,
        "ipm_lf": 73.58,
        "kemiskinan": 11.7,
        "tpt": 10.15,
        "tpak": 60.69
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.14,
        "pdrb_adhk": 3575.51,
        "pdrb_perkapita_adhk": 22252.0,
        "ipm_lf": 73.9,
        "kemiskinan": 11.9,
        "tpt": 9.73,
        "tpak": 63.35
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.17,
        "pdrb_adhk": 3760.5,
        "pdrb_perkapita_adhk": 23130.0,
        "ipm_lf": 74.5,
        "kemiskinan": 10.27,
        "tpt": 7.29,
        "tpak": 68.67
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.15,
        "pdrb_adhk": 3954.03,
        "pdrb_perkapita_adhk": 23925.0,
        "ipm_lf": 75.08,
        "kemiskinan": 9.94,
        "tpt": 8.6,
        "tpak": 66.82
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.7,
        "pdrb_adhk": 3926.39,
        "pdrb_perkapita_adhk": 22810.1,
        "ipm_lf": 76.4,
        "kemiskinan": 9.85,
        "tpt": 9.98,
        "tpak": 69.27
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.51,
        "pdrb_adhk": 4024.78,
        "pdrb_perkapita_adhk": 23054.98,
        "ipm_lf": 76.65,
        "kemiskinan": 10.3,
        "tpt": 8.37,
        "tpak": 67.19
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.01,
        "pdrb_adhk": 4186.31,
        "pdrb_perkapita_adhk": 23681.7,
        "ipm_lf": 77.39,
        "kemiskinan": 9.59,
        "tpt": 6.39,
        "tpak": 77.26
      },
      {
        "tahun": 2023,
        "pertumbuhan": 3.98,
        "pdrb_adhk": 4352.75,
        "pdrb_perkapita_adhk": 24328.72,
        "ipm_lf": 78.17,
        "kemiskinan": 9.49,
        "tpt": 6.24,
        "tpak": 65.7
      },
      {
        "tahun": 2024,
        "pertumbuhan": 3.37,
        "pdrb_adhk": 4499.55,
        "pdrb_perkapita_adhk": 24862.56,
        "ipm_lf": 78.68,
        "kemiskinan": 8.79,
        "tpt": 6.18,
        "tpak": 66.48
      },
      {
        "tahun": 2025,
        "pertumbuhan": 3.07,
        "pdrb_adhk": 4637.74,
        "pdrb_perkapita_adhk": 25347.0,
        "ipm_lf": 79.26,
        "kemiskinan": 8.74,
        "tpt": 5.99,
        "tpak": 71.77
      }
    ],
    "sektor_17": [
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1190.61,
        "share_persen": 25.67,
        "pertumbuhan": 6.67
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 641.69,
        "share_persen": 13.84,
        "pertumbuhan": 2.89
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 498.16,
        "share_persen": 10.74,
        "pertumbuhan": 0.8
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 425.18,
        "share_persen": 9.17,
        "pertumbuhan": -0.3
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 385.47,
        "share_persen": 8.31,
        "pertumbuhan": 2.15
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 370.19,
        "share_persen": 7.98,
        "pertumbuhan": 1.81
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 300.3,
        "share_persen": 6.48,
        "pertumbuhan": 2.32
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 227.86,
        "share_persen": 4.91,
        "pertumbuhan": 0.52
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 224.85,
        "share_persen": 4.85,
        "pertumbuhan": 5.39
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 150.81,
        "share_persen": 3.25,
        "pertumbuhan": 1.77
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 63.27,
        "share_persen": 1.36,
        "pertumbuhan": 2.86
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 59.3,
        "share_persen": 1.28,
        "pertumbuhan": 2.82
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 53.51,
        "share_persen": 1.15,
        "pertumbuhan": 5.52
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 20.11,
        "share_persen": 0.43,
        "pertumbuhan": 1.02
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 9.96,
        "share_persen": 0.21,
        "pertumbuhan": -1.81
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 8.78,
        "share_persen": 0.19,
        "pertumbuhan": -0.04
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 7.68,
        "share_persen": 0.17,
        "pertumbuhan": 1.02
      }
    ]
  },
  "1275": {
    "kode_wilayah": 1275,
    "nama_wilayah": "Medan",
    "jenis_wilayah": "Kota",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 5.1,
      "pdrb_adhk": 191540.51,
      "pdrb_adhb": 353289.26,
      "pdrb_perkapita_adhk": 76669.0,
      "ipm_lf": 83.74,
      "kemiskinan": 7.25,
      "tpt": 7.99,
      "tpak": 65.66,
      "share_primer_persen": 0.79,
      "share_sekunder_persen": 30.77,
      "share_tersier_persen": 68.44,
      "pertumbuhan_primer": 4.71,
      "pertumbuhan_sekunder": 1.18,
      "pertumbuhan_tersier": 6.97,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 26.5
    },
    "proyeksi_2026": {
      "rata_rata_3": 5.08,
      "ols": 3.81,
      "wma3": 5.08,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.387,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 1: Aglomerasi Industri & Output Tinggi"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 6.27,
        "pdrb_adhk": 132062.86,
        "pdrb_perkapita_adhk": 59237.0,
        "ipm_lf": 79.34,
        "kemiskinan": 9.3,
        "tpt": 9.87,
        "tpak": 61.65
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.81,
        "pdrb_adhk": 139739.34,
        "pdrb_perkapita_adhk": 62178.0,
        "ipm_lf": 79.98,
        "kemiskinan": 9.11,
        "tpt": 9.46,
        "tpak": 64.35
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.92,
        "pdrb_adhk": 148007.14,
        "pdrb_perkapita_adhk": 65370.0,
        "ipm_lf": 80.65,
        "kemiskinan": 8.25,
        "tpt": 8.23,
        "tpak": 66.22
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.93,
        "pdrb_adhk": 156780.58,
        "pdrb_perkapita_adhk": 68576.0,
        "ipm_lf": 80.97,
        "kemiskinan": 8.08,
        "tpt": 8.5,
        "tpak": 65.16
      },
      {
        "tahun": 2020,
        "pertumbuhan": -1.98,
        "pdrb_adhk": 153669.95,
        "pdrb_perkapita_adhk": 63321.37,
        "ipm_lf": 81.31,
        "kemiskinan": 8.01,
        "tpt": 10.74,
        "tpak": 63.62
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.62,
        "pdrb_adhk": 157689.37,
        "pdrb_perkapita_adhk": 64385.21,
        "ipm_lf": 81.58,
        "kemiskinan": 8.34,
        "tpt": 10.81,
        "tpak": 62.16
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.71,
        "pdrb_adhk": 165120.01,
        "pdrb_perkapita_adhk": 67069.36,
        "ipm_lf": 82.13,
        "kemiskinan": 8.07,
        "tpt": 8.89,
        "tpak": 62.23
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.04,
        "pdrb_adhk": 173445.69,
        "pdrb_perkapita_adhk": 70102.69,
        "ipm_lf": 82.61,
        "kemiskinan": 8.0,
        "tpt": 8.67,
        "tpak": 64.67
      },
      {
        "tahun": 2024,
        "pertumbuhan": 5.07,
        "pdrb_adhk": 182242.59,
        "pdrb_perkapita_adhk": 73299.21,
        "ipm_lf": 83.23,
        "kemiskinan": 7.94,
        "tpt": 8.13,
        "tpak": 66.44
      },
      {
        "tahun": 2025,
        "pertumbuhan": 5.1,
        "pdrb_adhk": 191540.51,
        "pdrb_perkapita_adhk": 76669.0,
        "ipm_lf": 83.74,
        "kemiskinan": 7.25,
        "tpt": 7.99,
        "tpak": 65.66
      }
    ],
    "sektor_17": [
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 50841.94,
        "share_persen": 26.54,
        "pertumbuhan": 7.39
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 34968.51,
        "share_persen": 18.26,
        "pertumbuhan": 0.01
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 23411.81,
        "share_persen": 12.22,
        "pertumbuhan": 2.9
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 16732.93,
        "share_persen": 8.74,
        "pertumbuhan": 6.12
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 15588.41,
        "share_persen": 8.14,
        "pertumbuhan": 8.31
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 12475.66,
        "share_persen": 6.51,
        "pertumbuhan": 11.24
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 11046.91,
        "share_persen": 5.77,
        "pertumbuhan": 4.07
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 5753.47,
        "share_persen": 3.0,
        "pertumbuhan": 2.93
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 5325.28,
        "share_persen": 2.78,
        "pertumbuhan": 3.2
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 5264.93,
        "share_persen": 2.75,
        "pertumbuhan": 11.17
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 2988.09,
        "share_persen": 1.56,
        "pertumbuhan": 8.7
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 2711.71,
        "share_persen": 1.42,
        "pertumbuhan": -0.79
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 2358.93,
        "share_persen": 1.23,
        "pertumbuhan": 5.08
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 1509.74,
        "share_persen": 0.79,
        "pertumbuhan": 4.71
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 350.62,
        "share_persen": 0.18,
        "pertumbuhan": 8.32
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 209.46,
        "share_persen": 0.11,
        "pertumbuhan": 0.42
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 2.12,
        "share_persen": 0.0,
        "pertumbuhan": 3.71
      }
    ]
  },
  "1276": {
    "kode_wilayah": 1276,
    "nama_wilayah": "Binjai",
    "jenis_wilayah": "Kota",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.5,
      "pdrb_adhk": 9741.6,
      "pdrb_adhb": 16644.36,
      "pdrb_perkapita_adhk": 31330.0,
      "ipm_lf": 79.2,
      "kemiskinan": 4.71,
      "tpt": 5.37,
      "tpak": 64.86,
      "share_primer_persen": 5.56,
      "share_sekunder_persen": 20.76,
      "share_tersier_persen": 73.68,
      "pertumbuhan_primer": 2.86,
      "pertumbuhan_sekunder": 1.55,
      "pertumbuhan_tersier": 5.49,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 32.1
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.59,
      "ols": 3.44,
      "wma3": 4.59,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.357,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.54,
        "pdrb_adhk": 6935.55,
        "pdrb_perkapita_adhk": 25888.0,
        "ipm_lf": 74.11,
        "kemiskinan": 6.67,
        "tpt": 6.21,
        "tpak": 59.43
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.39,
        "pdrb_adhk": 7309.57,
        "pdrb_perkapita_adhk": 26980.0,
        "ipm_lf": 74.65,
        "kemiskinan": 6.75,
        "tpt": 5.95,
        "tpak": 62.03
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.46,
        "pdrb_adhk": 7708.59,
        "pdrb_perkapita_adhk": 28145.0,
        "ipm_lf": 75.21,
        "kemiskinan": 5.88,
        "tpt": 7.39,
        "tpak": 67.01
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.51,
        "pdrb_adhk": 8133.54,
        "pdrb_perkapita_adhk": 29237.0,
        "ipm_lf": 75.89,
        "kemiskinan": 5.66,
        "tpt": 6.09,
        "tpak": 67.02
      },
      {
        "tahun": 2020,
        "pertumbuhan": -1.83,
        "pdrb_adhk": 7984.46,
        "pdrb_perkapita_adhk": 27468.2,
        "ipm_lf": 76.45,
        "kemiskinan": 5.71,
        "tpt": 8.67,
        "tpak": 65.14
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.23,
        "pdrb_adhk": 8162.78,
        "pdrb_perkapita_adhk": 27659.83,
        "ipm_lf": 76.57,
        "kemiskinan": 5.81,
        "tpt": 7.86,
        "tpak": 62.77
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.18,
        "pdrb_adhk": 8503.58,
        "pdrb_perkapita_adhk": 28416.87,
        "ipm_lf": 77.5,
        "kemiskinan": 5.1,
        "tpt": 6.36,
        "tpak": 58.61
      },
      {
        "tahun": 2023,
        "pertumbuhan": 4.75,
        "pdrb_adhk": 8907.14,
        "pdrb_perkapita_adhk": 29370.13,
        "ipm_lf": 78.11,
        "kemiskinan": 4.79,
        "tpt": 6.1,
        "tpak": 62.79
      },
      {
        "tahun": 2024,
        "pertumbuhan": 4.66,
        "pdrb_adhk": 9322.08,
        "pdrb_perkapita_adhk": 30348.27,
        "ipm_lf": 78.67,
        "kemiskinan": 4.75,
        "tpt": 5.44,
        "tpak": 64.22
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.5,
        "pdrb_adhk": 9741.6,
        "pdrb_perkapita_adhk": 31330.0,
        "ipm_lf": 79.2,
        "kemiskinan": 4.71,
        "tpt": 5.37,
        "tpak": 64.86
      }
    ],
    "sektor_17": [
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 3127.37,
        "share_persen": 32.1,
        "pertumbuhan": 5.79
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 1010.03,
        "share_persen": 10.37,
        "pertumbuhan": -0.05
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 984.9,
        "share_persen": 10.11,
        "pertumbuhan": 3.21
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 862.92,
        "share_persen": 8.86,
        "pertumbuhan": 10.78
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 692.67,
        "share_persen": 7.11,
        "pertumbuhan": 7.19
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 632.04,
        "share_persen": 6.49,
        "pertumbuhan": 4.95
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 496.97,
        "share_persen": 5.1,
        "pertumbuhan": -2.25
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 457.44,
        "share_persen": 4.7,
        "pertumbuhan": 3.94
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 379.9,
        "share_persen": 3.9,
        "pertumbuhan": 5.5
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 309.81,
        "share_persen": 3.18,
        "pertumbuhan": 0.95
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 301.91,
        "share_persen": 3.1,
        "pertumbuhan": 7.62
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 239.59,
        "share_persen": 2.46,
        "pertumbuhan": -2.58
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 96.08,
        "share_persen": 0.99,
        "pertumbuhan": 6.38
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 73.71,
        "share_persen": 0.76,
        "pertumbuhan": 7.45
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 48.8,
        "share_persen": 0.5,
        "pertumbuhan": 5.69
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 16.81,
        "share_persen": 0.17,
        "pertumbuhan": 1.3
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 10.66,
        "share_persen": 0.11,
        "pertumbuhan": 5.04
      }
    ]
  },
  "1277": {
    "kode_wilayah": 1277,
    "nama_wilayah": "Padangsidimpuan",
    "jenis_wilayah": "Kota",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 4.82,
      "pdrb_adhk": 5267.67,
      "pdrb_adhb": 9132.34,
      "pdrb_perkapita_adhk": 21603.0,
      "ipm_lf": 79.19,
      "kemiskinan": 5.61,
      "tpt": 7.0,
      "tpak": 69.78,
      "share_primer_persen": 11.44,
      "share_sekunder_persen": 14.15,
      "share_tersier_persen": 74.41,
      "pertumbuhan_primer": 4.04,
      "pertumbuhan_sekunder": 0.66,
      "pertumbuhan_tersier": 5.78,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 24.1
    },
    "proyeksi_2026": {
      "rata_rata_3": 4.93,
      "ols": 4.1,
      "wma3": 4.93,
      "prediksi_risiko_ml": "Tumbuh Resilien",
      "probabilitas_risiko_ml": 0.307,
      "kategori_risiko": "Rendah",
      "kategori_klaster": "Klaster 2: Ekonomi Penyangga & Berkembang Menengah"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 5.29,
        "pdrb_adhk": 3636.87,
        "pdrb_perkapita_adhk": 17081.0,
        "ipm_lf": 73.42,
        "kemiskinan": 8.32,
        "tpt": 3.94,
        "tpak": 67.89
      },
      {
        "tahun": 2017,
        "pertumbuhan": 5.32,
        "pdrb_adhk": 3830.32,
        "pdrb_perkapita_adhk": 17732.0,
        "ipm_lf": 73.81,
        "kemiskinan": 8.25,
        "tpt": 3.78,
        "tpak": 70.86
      },
      {
        "tahun": 2018,
        "pertumbuhan": 5.45,
        "pdrb_adhk": 4038.93,
        "pdrb_perkapita_adhk": 18452.0,
        "ipm_lf": 74.38,
        "kemiskinan": 7.69,
        "tpt": 5.19,
        "tpak": 72.76
      },
      {
        "tahun": 2019,
        "pertumbuhan": 5.51,
        "pdrb_adhk": 4261.32,
        "pdrb_perkapita_adhk": 19041.0,
        "ipm_lf": 75.06,
        "kemiskinan": 7.26,
        "tpt": 4.34,
        "tpak": 73.16
      },
      {
        "tahun": 2020,
        "pertumbuhan": -0.73,
        "pdrb_adhk": 4230.41,
        "pdrb_perkapita_adhk": 18864.13,
        "ipm_lf": 76.93,
        "kemiskinan": 7.4,
        "tpt": 7.45,
        "tpak": 73.24
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.75,
        "pdrb_adhk": 4346.78,
        "pdrb_perkapita_adhk": 19035.26,
        "ipm_lf": 77.19,
        "kemiskinan": 7.53,
        "tpt": 7.18,
        "tpak": 68.69
      },
      {
        "tahun": 2022,
        "pertumbuhan": 4.77,
        "pdrb_adhk": 4554.02,
        "pdrb_perkapita_adhk": 19604.23,
        "ipm_lf": 77.73,
        "kemiskinan": 6.89,
        "tpt": 7.76,
        "tpak": 64.41
      },
      {
        "tahun": 2023,
        "pertumbuhan": 5.09,
        "pdrb_adhk": 4785.66,
        "pdrb_perkapita_adhk": 20259.58,
        "ipm_lf": 78.1,
        "kemiskinan": 6.85,
        "tpt": 7.57,
        "tpak": 68.9
      },
      {
        "tahun": 2024,
        "pertumbuhan": 5.01,
        "pdrb_adhk": 5025.22,
        "pdrb_perkapita_adhk": 20932.57,
        "ipm_lf": 78.61,
        "kemiskinan": 6.23,
        "tpt": 7.17,
        "tpak": 68.53
      },
      {
        "tahun": 2025,
        "pertumbuhan": 4.82,
        "pdrb_adhk": 5267.67,
        "pdrb_perkapita_adhk": 21603.0,
        "ipm_lf": 79.19,
        "kemiskinan": 5.61,
        "tpt": 7.0,
        "tpak": 69.78
      }
    ],
    "sektor_17": [
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1267.95,
        "share_persen": 24.07,
        "pertumbuhan": 6.49
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 655.24,
        "share_persen": 12.44,
        "pertumbuhan": 8.67
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 578.28,
        "share_persen": 10.98,
        "pertumbuhan": 4.0
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 537.94,
        "share_persen": 10.21,
        "pertumbuhan": -0.56
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 444.55,
        "share_persen": 8.44,
        "pertumbuhan": 2.18
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 369.57,
        "share_persen": 7.02,
        "pertumbuhan": 6.97
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 366.79,
        "share_persen": 6.96,
        "pertumbuhan": 5.03
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 286.97,
        "share_persen": 5.45,
        "pertumbuhan": 4.51
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 212.01,
        "share_persen": 4.02,
        "pertumbuhan": 3.82
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 205.43,
        "share_persen": 3.9,
        "pertumbuhan": 4.66
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 185.54,
        "share_persen": 3.52,
        "pertumbuhan": 4.12
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 63.86,
        "share_persen": 1.21,
        "pertumbuhan": 4.75
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 24.55,
        "share_persen": 0.47,
        "pertumbuhan": 5.06
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 23.61,
        "share_persen": 0.45,
        "pertumbuhan": 3.24
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 23.66,
        "share_persen": 0.45,
        "pertumbuhan": 2.48
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 11.85,
        "share_persen": 0.22,
        "pertumbuhan": 3.07
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 9.88,
        "share_persen": 0.19,
        "pertumbuhan": 2.61
      }
    ]
  },
  "1278": {
    "kode_wilayah": 1278,
    "nama_wilayah": "Gunungsitoli",
    "jenis_wilayah": "Kota",
    "tahun_terbaru": 2025,
    "ringkasan_terbaru": {
      "pertumbuhan": 3.43,
      "pdrb_adhk": 4040.87,
      "pdrb_adhb": 7647.11,
      "pdrb_perkapita_adhk": 27393.0,
      "ipm_lf": 73.29,
      "kemiskinan": 13.85,
      "tpt": 3.29,
      "tpak": 71.14,
      "share_primer_persen": 16.11,
      "share_sekunder_persen": 18.68,
      "share_tersier_persen": 65.21,
      "pertumbuhan_primer": 1.83,
      "pertumbuhan_sekunder": -0.09,
      "pertumbuhan_tersier": 4.9,
      "sektor_dominan_nama": "Perdagangan Besar dan Eceran; Reparasi Mobil dan Sepeda Motor",
      "sektor_dominan_share_persen": 30.5
    },
    "proyeksi_2026": {
      "rata_rata_3": 3.61,
      "ols": 2.17,
      "wma3": 3.61,
      "prediksi_risiko_ml": "Berisiko Melambat",
      "probabilitas_risiko_ml": 0.629,
      "kategori_risiko": "Sedang",
      "kategori_klaster": "Klaster 3: Rentan Struktural & Perlu Akselerasi"
    },
    "trajectory": [
      {
        "tahun": 2016,
        "pertumbuhan": 6.03,
        "pdrb_adhk": 2876.34,
        "pdrb_perkapita_adhk": 20890.0,
        "ipm_lf": 66.85,
        "kemiskinan": 23.43,
        "tpt": 6.26,
        "tpak": 67.62
      },
      {
        "tahun": 2017,
        "pertumbuhan": 6.01,
        "pdrb_adhk": 3049.12,
        "pdrb_perkapita_adhk": 21892.0,
        "ipm_lf": 67.68,
        "kemiskinan": 21.66,
        "tpt": 6.0,
        "tpak": 70.58
      },
      {
        "tahun": 2018,
        "pertumbuhan": 6.03,
        "pdrb_adhk": 3232.97,
        "pdrb_perkapita_adhk": 22941.0,
        "ipm_lf": 68.33,
        "kemiskinan": 18.44,
        "tpt": 5.99,
        "tpak": 68.32
      },
      {
        "tahun": 2019,
        "pertumbuhan": 6.05,
        "pdrb_adhk": 3428.45,
        "pdrb_perkapita_adhk": 23944.0,
        "ipm_lf": 69.3,
        "kemiskinan": 16.23,
        "tpt": 5.58,
        "tpak": 71.67
      },
      {
        "tahun": 2020,
        "pertumbuhan": 0.38,
        "pdrb_adhk": 3441.65,
        "pdrb_perkapita_adhk": 25344.25,
        "ipm_lf": 70.22,
        "kemiskinan": 16.41,
        "tpt": 5.94,
        "tpak": 62.82
      },
      {
        "tahun": 2021,
        "pertumbuhan": 2.25,
        "pdrb_adhk": 3519.13,
        "pdrb_perkapita_adhk": 25496.68,
        "ipm_lf": 70.51,
        "kemiskinan": 16.45,
        "tpt": 4.8,
        "tpak": 62.95
      },
      {
        "tahun": 2022,
        "pertumbuhan": 3.11,
        "pdrb_adhk": 3628.53,
        "pdrb_perkapita_adhk": 25830.23,
        "ipm_lf": 71.11,
        "kemiskinan": 14.81,
        "tpt": 3.65,
        "tpak": 66.11
      },
      {
        "tahun": 2023,
        "pertumbuhan": 3.69,
        "pdrb_adhk": 3762.59,
        "pdrb_perkapita_adhk": 26332.06,
        "ipm_lf": 71.55,
        "kemiskinan": 14.78,
        "tpt": 3.67,
        "tpak": 67.77
      },
      {
        "tahun": 2024,
        "pertumbuhan": 3.84,
        "pdrb_adhk": 3906.89,
        "pdrb_perkapita_adhk": 26900.87,
        "ipm_lf": 72.3,
        "kemiskinan": 14.72,
        "tpt": 3.3,
        "tpak": 71.12
      },
      {
        "tahun": 2025,
        "pertumbuhan": 3.43,
        "pdrb_adhk": 4040.87,
        "pdrb_perkapita_adhk": 27393.0,
        "ipm_lf": 73.29,
        "kemiskinan": 13.85,
        "tpt": 3.29,
        "tpak": 71.14
      }
    ],
    "sektor_17": [
      {
        "kode": "G",
        "nama": "Perdagangan Besar & Eceran; Reparasi",
        "pdrb_adhk_miliar": 1230.94,
        "share_persen": 30.46,
        "pertumbuhan": 6.22
      },
      {
        "kode": "F",
        "nama": "Konstruksi",
        "pdrb_adhk_miliar": 738.58,
        "share_persen": 18.28,
        "pertumbuhan": -0.16
      },
      {
        "kode": "A",
        "nama": "Pertanian, Kehutanan & Perikanan",
        "pdrb_adhk_miliar": 548.85,
        "share_persen": 13.58,
        "pertumbuhan": 1.58
      },
      {
        "kode": "H",
        "nama": "Transportasi & Pergudangan",
        "pdrb_adhk_miliar": 365.69,
        "share_persen": 9.05,
        "pertumbuhan": 4.99
      },
      {
        "kode": "P",
        "nama": "Jasa Pendidikan",
        "pdrb_adhk_miliar": 233.25,
        "share_persen": 5.77,
        "pertumbuhan": 4.59
      },
      {
        "kode": "L",
        "nama": "Real Estat",
        "pdrb_adhk_miliar": 187.02,
        "share_persen": 4.63,
        "pertumbuhan": 4.72
      },
      {
        "kode": "O",
        "nama": "Administrasi Pemerintahan & Jaminan Sosial",
        "pdrb_adhk_miliar": 174.41,
        "share_persen": 4.32,
        "pertumbuhan": -0.8
      },
      {
        "kode": "I",
        "nama": "Penyediaan Akomodasi & Makan Minum",
        "pdrb_adhk_miliar": 158.94,
        "share_persen": 3.93,
        "pertumbuhan": 6.92
      },
      {
        "kode": "K",
        "nama": "Jasa Keuangan & Asuransi",
        "pdrb_adhk_miliar": 134.63,
        "share_persen": 3.33,
        "pertumbuhan": 3.93
      },
      {
        "kode": "B",
        "nama": "Pertambangan & Penggalian",
        "pdrb_adhk_miliar": 102.11,
        "share_persen": 2.53,
        "pertumbuhan": 3.18
      },
      {
        "kode": "J",
        "nama": "Informasi & Komunikasi",
        "pdrb_adhk_miliar": 97.1,
        "share_persen": 2.4,
        "pertumbuhan": -1.68
      },
      {
        "kode": "Q",
        "nama": "Jasa Kesehatan & Kegiatan Sosial",
        "pdrb_adhk_miliar": 28.08,
        "share_persen": 0.69,
        "pertumbuhan": 5.11
      },
      {
        "kode": "RSTU",
        "nama": "Jasa Lainnya",
        "pdrb_adhk_miliar": 13.36,
        "share_persen": 0.33,
        "pertumbuhan": 5.28
      },
      {
        "kode": "MN",
        "nama": "Jasa Perusahaan",
        "pdrb_adhk_miliar": 11.6,
        "share_persen": 0.29,
        "pertumbuhan": 4.88
      },
      {
        "kode": "C",
        "nama": "Industri Pengolahan",
        "pdrb_adhk_miliar": 7.53,
        "share_persen": 0.19,
        "pertumbuhan": 5.06
      },
      {
        "kode": "D",
        "nama": "Pengadaan Listrik & Gas",
        "pdrb_adhk_miliar": 4.82,
        "share_persen": 0.12,
        "pertumbuhan": 1.11
      },
      {
        "kode": "E",
        "nama": "Pengadaan Air & Pengelolaan Sampah",
        "pdrb_adhk_miliar": 3.97,
        "share_persen": 0.1,
        "pertumbuhan": 1.79
      }
    ]
  }
};

export const HISTORICAL_TREND_DATA = {
  "1201": {
    "nama_wilayah": "Nias",
    "series": {
      "2016": {
        "pertumbuhan": 5.03,
        "pdrb_adhk": 2214.15,
        "pdrb_perkapita_adhk": 16174.0,
        "ipm_lf": 59.75,
        "kemiskinan": 17.64,
        "tpt": 1.24,
        "tpak": 78.02
      },
      "2017": {
        "pertumbuhan": 5.01,
        "pdrb_adhk": 2325.01,
        "pdrb_perkapita_adhk": 16898.0,
        "ipm_lf": 60.21,
        "kemiskinan": 18.11,
        "tpt": 1.19,
        "tpak": 81.44
      },
      "2018": {
        "pertumbuhan": 4.95,
        "pdrb_adhk": 2440.16,
        "pdrb_perkapita_adhk": 17643.0,
        "ipm_lf": 60.82,
        "kemiskinan": 16.37,
        "tpt": 1.61,
        "tpak": 81.63
      },
      "2019": {
        "pertumbuhan": 5.04,
        "pdrb_adhk": 2563.03,
        "pdrb_perkapita_adhk": 17832.0,
        "ipm_lf": 61.65,
        "kemiskinan": 15.94,
        "tpt": 1.09,
        "tpak": 84.79
      },
      "2020": {
        "pertumbuhan": 1.8,
        "pdrb_adhk": 2609.14,
        "pdrb_perkapita_adhk": 17833.32,
        "ipm_lf": 62.55,
        "kemiskinan": 16.6,
        "tpt": 3.49,
        "tpak": 81.16
      },
      "2021": {
        "pertumbuhan": 2.21,
        "pdrb_adhk": 2666.86,
        "pdrb_perkapita_adhk": 17838.5,
        "ipm_lf": 63.37,
        "kemiskinan": 16.82,
        "tpt": 3.12,
        "tpak": 81.79
      },
      "2022": {
        "pertumbuhan": 3.06,
        "pdrb_adhk": 2748.38,
        "pdrb_perkapita_adhk": 18128.21,
        "ipm_lf": 64.3,
        "kemiskinan": 16.0,
        "tpt": 2.81,
        "tpak": 84.5
      },
      "2023": {
        "pertumbuhan": 3.82,
        "pdrb_adhk": 2853.24,
        "pdrb_perkapita_adhk": 18568.76,
        "ipm_lf": 65.15,
        "kemiskinan": 15.1,
        "tpt": 2.31,
        "tpak": 81.68
      },
      "2024": {
        "pertumbuhan": 3.89,
        "pdrb_adhk": 2964.34,
        "pdrb_perkapita_adhk": 19047.48,
        "ipm_lf": 66.13,
        "kemiskinan": 14.89,
        "tpt": 2.1,
        "tpak": 82.45
      },
      "2025": {
        "pertumbuhan": 3.63,
        "pdrb_adhk": 3072.05,
        "pdrb_perkapita_adhk": 19503.0,
        "ipm_lf": 66.79,
        "kemiskinan": 14.51,
        "tpt": 2.08,
        "tpak": 77.37
      }
    }
  },
  "1202": {
    "nama_wilayah": "Mandailing Natal",
    "series": {
      "2016": {
        "pertumbuhan": 6.18,
        "pdrb_adhk": 7933.13,
        "pdrb_perkapita_adhk": 18224.0,
        "ipm_lf": 64.55,
        "kemiskinan": 10.98,
        "tpt": 6.0,
        "tpak": 73.23
      },
      "2017": {
        "pertumbuhan": 6.09,
        "pdrb_adhk": 8416.5,
        "pdrb_perkapita_adhk": 19150.0,
        "ipm_lf": 65.13,
        "kemiskinan": 11.02,
        "tpt": 5.75,
        "tpak": 76.44
      },
      "2018": {
        "pertumbuhan": 5.79,
        "pdrb_adhk": 8904.14,
        "pdrb_perkapita_adhk": 20077.0,
        "ipm_lf": 65.83,
        "kemiskinan": 9.58,
        "tpt": 4.44,
        "tpak": 73.64
      },
      "2019": {
        "pertumbuhan": 5.3,
        "pdrb_adhk": 9376.46,
        "pdrb_perkapita_adhk": 20885.0,
        "ipm_lf": 66.52,
        "kemiskinan": 9.11,
        "tpt": 6.35,
        "tpak": 71.35
      },
      "2020": {
        "pertumbuhan": -0.94,
        "pdrb_adhk": 9288.65,
        "pdrb_perkapita_adhk": 19713.55,
        "ipm_lf": 70.89,
        "kemiskinan": 9.18,
        "tpt": 6.5,
        "tpak": 65.94
      },
      "2021": {
        "pertumbuhan": 3.2,
        "pdrb_adhk": 9585.9,
        "pdrb_perkapita_adhk": 19984.28,
        "ipm_lf": 71.31,
        "kemiskinan": 9.49,
        "tpt": 6.12,
        "tpak": 69.79
      },
      "2022": {
        "pertumbuhan": 4.34,
        "pdrb_adhk": 10001.97,
        "pdrb_perkapita_adhk": 20478.25,
        "ipm_lf": 72.17,
        "kemiskinan": 8.92,
        "tpt": 7.64,
        "tpak": 71.15
      },
      "2023": {
        "pertumbuhan": 4.93,
        "pdrb_adhk": 10494.85,
        "pdrb_perkapita_adhk": 21117.45,
        "ipm_lf": 72.65,
        "kemiskinan": 8.86,
        "tpt": 7.45,
        "tpak": 63.07
      },
      "2024": {
        "pertumbuhan": 4.83,
        "pdrb_adhk": 11001.61,
        "pdrb_perkapita_adhk": 21769.85,
        "ipm_lf": 73.44,
        "kemiskinan": 8.69,
        "tpt": 7.22,
        "tpak": 64.42
      },
      "2025": {
        "pertumbuhan": 4.38,
        "pdrb_adhk": 11483.69,
        "pdrb_perkapita_adhk": 22362.0,
        "ipm_lf": 74.26,
        "kemiskinan": 7.91,
        "tpt": 7.18,
        "tpak": 71.49
      }
    }
  },
  "1203": {
    "nama_wilayah": "Tapanuli Selatan",
    "series": {
      "2016": {
        "pertumbuhan": 5.12,
        "pdrb_adhk": 8314.69,
        "pdrb_perkapita_adhk": 30029.0,
        "ipm_lf": 68.04,
        "kemiskinan": 11.15,
        "tpt": 6.05,
        "tpak": 75.43
      },
      "2017": {
        "pertumbuhan": 5.21,
        "pdrb_adhk": 8748.18,
        "pdrb_perkapita_adhk": 31402.0,
        "ipm_lf": 68.69,
        "kemiskinan": 10.6,
        "tpt": 5.8,
        "tpak": 78.73
      },
      "2018": {
        "pertumbuhan": 5.19,
        "pdrb_adhk": 9201.96,
        "pdrb_perkapita_adhk": 32831.0,
        "ipm_lf": 69.1,
        "kemiskinan": 9.16,
        "tpt": 5.27,
        "tpak": 76.93
      },
      "2019": {
        "pertumbuhan": 5.23,
        "pdrb_adhk": 9683.66,
        "pdrb_perkapita_adhk": 34333.0,
        "ipm_lf": 69.75,
        "kemiskinan": 8.6,
        "tpt": 4.17,
        "tpak": 75.34
      },
      "2020": {
        "pertumbuhan": 0.39,
        "pdrb_adhk": 9721.77,
        "pdrb_perkapita_adhk": 32405.69,
        "ipm_lf": 73.16,
        "kemiskinan": 8.47,
        "tpt": 4.42,
        "tpak": 78.54
      },
      "2021": {
        "pertumbuhan": 3.24,
        "pdrb_adhk": 10036.71,
        "pdrb_perkapita_adhk": 32975.91,
        "ipm_lf": 73.37,
        "kemiskinan": 8.8,
        "tpt": 4.0,
        "tpak": 74.38
      },
      "2022": {
        "pertumbuhan": 4.78,
        "pdrb_adhk": 10516.04,
        "pdrb_perkapita_adhk": 34088.97,
        "ipm_lf": 73.96,
        "kemiskinan": 8.07,
        "tpt": 3.65,
        "tpak": 74.53
      },
      "2023": {
        "pertumbuhan": 5.11,
        "pdrb_adhk": 11053.87,
        "pdrb_perkapita_adhk": 35367.85,
        "ipm_lf": 74.58,
        "kemiskinan": 7.01,
        "tpt": 3.49,
        "tpak": 75.64
      },
      "2024": {
        "pertumbuhan": 5.12,
        "pdrb_adhk": 11620.33,
        "pdrb_perkapita_adhk": 36716.74,
        "ipm_lf": 75.18,
        "kemiskinan": 6.92,
        "tpt": 3.41,
        "tpak": 75.68
      },
      "2025": {
        "pertumbuhan": 4.39,
        "pdrb_adhk": 12129.95,
        "pdrb_perkapita_adhk": 37867.0,
        "ipm_lf": 75.78,
        "kemiskinan": 6.16,
        "tpt": 3.35,
        "tpak": 75.35
      }
    }
  },
  "1204": {
    "nama_wilayah": "Tapanuli Tengah",
    "series": {
      "2016": {
        "pertumbuhan": 5.12,
        "pdrb_adhk": 6032.21,
        "pdrb_perkapita_adhk": 16901.0,
        "ipm_lf": 67.27,
        "kemiskinan": 14.58,
        "tpt": 7.71,
        "tpak": 65.47
      },
      "2017": {
        "pertumbuhan": 5.24,
        "pdrb_adhk": 6348.44,
        "pdrb_perkapita_adhk": 17455.0,
        "ipm_lf": 67.96,
        "kemiskinan": 14.66,
        "tpt": 7.39,
        "tpak": 68.34
      },
      "2018": {
        "pertumbuhan": 5.2,
        "pdrb_adhk": 6678.25,
        "pdrb_perkapita_adhk": 18041.0,
        "ipm_lf": 68.27,
        "kemiskinan": 13.17,
        "tpt": 6.42,
        "tpak": 75.56
      },
      "2019": {
        "pertumbuhan": 5.18,
        "pdrb_adhk": 7024.15,
        "pdrb_perkapita_adhk": 18426.0,
        "ipm_lf": 68.86,
        "kemiskinan": 12.53,
        "tpt": 7.29,
        "tpak": 71.67
      },
      "2020": {
        "pertumbuhan": -0.76,
        "pdrb_adhk": 6970.58,
        "pdrb_perkapita_adhk": 19159.57,
        "ipm_lf": 71.1,
        "kemiskinan": 12.38,
        "tpt": 7.54,
        "tpak": 70.91
      },
      "2021": {
        "pertumbuhan": 2.56,
        "pdrb_adhk": 7149.28,
        "pdrb_perkapita_adhk": 19280.7,
        "ipm_lf": 71.48,
        "kemiskinan": 12.67,
        "tpt": 7.24,
        "tpak": 75.05
      },
      "2022": {
        "pertumbuhan": 4.18,
        "pdrb_adhk": 7447.83,
        "pdrb_perkapita_adhk": 19658.95,
        "ipm_lf": 72.18,
        "kemiskinan": 11.71,
        "tpt": 7.97,
        "tpak": 76.51
      },
      "2023": {
        "pertumbuhan": 4.23,
        "pdrb_adhk": 7762.58,
        "pdrb_perkapita_adhk": 20063.78,
        "ipm_lf": 72.77,
        "kemiskinan": 11.5,
        "tpt": 7.81,
        "tpak": 74.52
      },
      "2024": {
        "pertumbuhan": 4.15,
        "pdrb_adhk": 8084.42,
        "pdrb_perkapita_adhk": 20471.54,
        "ipm_lf": 73.34,
        "kemiskinan": 11.8,
        "tpt": 7.45,
        "tpak": 75.72
      },
      "2025": {
        "pertumbuhan": 3.25,
        "pdrb_adhk": 8347.56,
        "pdrb_perkapita_adhk": 20718.0,
        "ipm_lf": 73.97,
        "kemiskinan": 11.03,
        "tpt": 7.21,
        "tpak": 77.51
      }
    }
  },
  "1205": {
    "nama_wilayah": "Tapanuli Utara",
    "series": {
      "2016": {
        "pertumbuhan": 4.12,
        "pdrb_adhk": 5070.19,
        "pdrb_perkapita_adhk": 17151.0,
        "ipm_lf": 71.96,
        "kemiskinan": 11.25,
        "tpt": 1.97,
        "tpak": 81.37
      },
      "2017": {
        "pertumbuhan": 4.15,
        "pdrb_adhk": 5280.69,
        "pdrb_perkapita_adhk": 17732.0,
        "ipm_lf": 72.38,
        "kemiskinan": 11.35,
        "tpt": 1.89,
        "tpak": 84.93
      },
      "2018": {
        "pertumbuhan": 4.35,
        "pdrb_adhk": 5510.19,
        "pdrb_perkapita_adhk": 18375.0,
        "ipm_lf": 72.91,
        "kemiskinan": 9.75,
        "tpt": 1.43,
        "tpak": 83.82
      },
      "2019": {
        "pertumbuhan": 4.62,
        "pdrb_adhk": 5764.94,
        "pdrb_perkapita_adhk": 19052.0,
        "ipm_lf": 73.33,
        "kemiskinan": 9.48,
        "tpt": 1.34,
        "tpak": 81.74
      },
      "2020": {
        "pertumbuhan": 1.5,
        "pdrb_adhk": 5851.4,
        "pdrb_perkapita_adhk": 18757.26,
        "ipm_lf": 75.77,
        "kemiskinan": 9.37,
        "tpt": 2.94,
        "tpak": 82.18
      },
      "2021": {
        "pertumbuhan": 3.54,
        "pdrb_adhk": 6058.35,
        "pdrb_perkapita_adhk": 19214.31,
        "ipm_lf": 76.06,
        "kemiskinan": 9.72,
        "tpt": 1.54,
        "tpak": 82.63
      },
      "2022": {
        "pertumbuhan": 4.25,
        "pdrb_adhk": 6315.72,
        "pdrb_perkapita_adhk": 19784.98,
        "ipm_lf": 76.43,
        "kemiskinan": 8.93,
        "tpt": 1.07,
        "tpak": 81.07
      },
      "2023": {
        "pertumbuhan": 4.75,
        "pdrb_adhk": 6615.95,
        "pdrb_perkapita_adhk": 20476.34,
        "ipm_lf": 76.86,
        "kemiskinan": 8.54,
        "tpt": 1.03,
        "tpak": 81.2
      },
      "2024": {
        "pertumbuhan": 4.77,
        "pdrb_adhk": 6931.24,
        "pdrb_perkapita_adhk": 21196.91,
        "ipm_lf": 77.48,
        "kemiskinan": 8.21,
        "tpt": 1.21,
        "tpak": 83.69
      },
      "2025": {
        "pertumbuhan": 4.58,
        "pdrb_adhk": 7248.51,
        "pdrb_perkapita_adhk": 21908.0,
        "ipm_lf": 78.09,
        "kemiskinan": 7.47,
        "tpt": 1.1,
        "tpak": 82.91
      }
    }
  },
  "1206": {
    "nama_wilayah": "Toba",
    "series": {
      "2016": {
        "pertumbuhan": 4.76,
        "pdrb_adhk": 4767.98,
        "pdrb_perkapita_adhk": 26387.0,
        "ipm_lf": 73.61,
        "kemiskinan": 10.08,
        "tpt": 2.27,
        "tpak": 76.93
      },
      "2017": {
        "pertumbuhan": 4.9,
        "pdrb_adhk": 5001.43,
        "pdrb_perkapita_adhk": 27512.0,
        "ipm_lf": 73.87,
        "kemiskinan": 10.19,
        "tpt": 2.18,
        "tpak": 80.3
      },
      "2018": {
        "pertumbuhan": 4.96,
        "pdrb_adhk": 5249.25,
        "pdrb_perkapita_adhk": 28736.0,
        "ipm_lf": 74.48,
        "kemiskinan": 8.67,
        "tpt": 2.14,
        "tpak": 79.97
      },
      "2019": {
        "pertumbuhan": 4.85,
        "pdrb_adhk": 5503.76,
        "pdrb_perkapita_adhk": 29982.0,
        "ipm_lf": 74.92,
        "kemiskinan": 8.6,
        "tpt": 1.26,
        "tpak": 82.06
      },
      "2020": {
        "pertumbuhan": -0.27,
        "pdrb_adhk": 5488.92,
        "pdrb_perkapita_adhk": 26728.92,
        "ipm_lf": 76.81,
        "kemiskinan": 8.71,
        "tpt": 2.5,
        "tpak": 81.21
      },
      "2021": {
        "pertumbuhan": 2.92,
        "pdrb_adhk": 5649.1,
        "pdrb_perkapita_adhk": 27153.27,
        "ipm_lf": 77.03,
        "kemiskinan": 8.99,
        "tpt": 0.83,
        "tpak": 80.38
      },
      "2022": {
        "pertumbuhan": 4.24,
        "pdrb_adhk": 5888.38,
        "pdrb_perkapita_adhk": 27912.29,
        "ipm_lf": 77.58,
        "kemiskinan": 8.89,
        "tpt": 1.39,
        "tpak": 79.04
      },
      "2023": {
        "pertumbuhan": 4.93,
        "pdrb_adhk": 6178.95,
        "pdrb_perkapita_adhk": 28893.85,
        "ipm_lf": 77.83,
        "kemiskinan": 8.04,
        "tpt": 1.3,
        "tpak": 80.87
      },
      "2024": {
        "pertumbuhan": 4.84,
        "pdrb_adhk": 6478.13,
        "pdrb_perkapita_adhk": 29891.69,
        "ipm_lf": 78.44,
        "kemiskinan": 8.07,
        "tpt": 1.09,
        "tpak": 82.57
      },
      "2025": {
        "pertumbuhan": 4.1,
        "pdrb_adhk": 6743.59,
        "pdrb_perkapita_adhk": 30711.0,
        "ipm_lf": 79.17,
        "kemiskinan": 7.21,
        "tpt": 1.0,
        "tpak": 78.31
      }
    }
  },
  "1207": {
    "nama_wilayah": "Labuhan Batu",
    "series": {
      "2016": {
        "pertumbuhan": 5.06,
        "pdrb_adhk": 20046.02,
        "pdrb_perkapita_adhk": 42605.0,
        "ipm_lf": 70.5,
        "kemiskinan": 8.95,
        "tpt": 7.39,
        "tpak": 53.79
      },
      "2017": {
        "pertumbuhan": 5.0,
        "pdrb_adhk": 21048.17,
        "pdrb_perkapita_adhk": 43979.0,
        "ipm_lf": 71.0,
        "kemiskinan": 8.89,
        "tpt": 7.09,
        "tpak": 56.15
      },
      "2018": {
        "pertumbuhan": 5.06,
        "pdrb_adhk": 22112.34,
        "pdrb_perkapita_adhk": 45454.0,
        "ipm_lf": 71.39,
        "kemiskinan": 8.61,
        "tpt": 7.0,
        "tpak": 68.11
      },
      "2019": {
        "pertumbuhan": 5.07,
        "pdrb_adhk": 23232.71,
        "pdrb_perkapita_adhk": 46517.0,
        "ipm_lf": 71.94,
        "kemiskinan": 8.44,
        "tpt": 5.71,
        "tpak": 62.69
      },
      "2020": {
        "pertumbuhan": 0.09,
        "pdrb_adhk": 23252.75,
        "pdrb_perkapita_adhk": 47272.34,
        "ipm_lf": 73.08,
        "kemiskinan": 8.44,
        "tpt": 6.05,
        "tpak": 64.91
      },
      "2021": {
        "pertumbuhan": 3.85,
        "pdrb_adhk": 24147.56,
        "pdrb_perkapita_adhk": 48315.51,
        "ipm_lf": 73.16,
        "kemiskinan": 8.74,
        "tpt": 5.66,
        "tpak": 61.84
      },
      "2022": {
        "pertumbuhan": 4.8,
        "pdrb_adhk": 25305.99,
        "pdrb_perkapita_adhk": 49923.23,
        "ipm_lf": 73.96,
        "kemiskinan": 8.26,
        "tpt": 6.9,
        "tpak": 63.51
      },
      "2023": {
        "pertumbuhan": 5.03,
        "pdrb_adhk": 26579.28,
        "pdrb_perkapita_adhk": 51728.18,
        "ipm_lf": 74.7,
        "kemiskinan": 7.99,
        "tpt": 5.99,
        "tpak": 64.84
      },
      "2024": {
        "pertumbuhan": 5.06,
        "pdrb_adhk": 27924.86,
        "pdrb_perkapita_adhk": 53645.43,
        "ipm_lf": 75.2,
        "kemiskinan": 7.84,
        "tpt": 5.9,
        "tpak": 65.46
      },
      "2025": {
        "pertumbuhan": 4.18,
        "pdrb_adhk": 29092.77,
        "pdrb_perkapita_adhk": 55200.0,
        "ipm_lf": 75.79,
        "kemiskinan": 7.37,
        "tpt": 5.53,
        "tpak": 66.21
      }
    }
  },
  "1208": {
    "nama_wilayah": "Asahan",
    "series": {
      "2016": {
        "pertumbuhan": 5.62,
        "pdrb_adhk": 22302.7,
        "pdrb_perkapita_adhk": 31294.0,
        "ipm_lf": 68.71,
        "kemiskinan": 11.86,
        "tpt": 6.21,
        "tpak": 61.31
      },
      "2017": {
        "pertumbuhan": 5.48,
        "pdrb_adhk": 23525.35,
        "pdrb_perkapita_adhk": 32732.0,
        "ipm_lf": 69.1,
        "kemiskinan": 11.67,
        "tpt": 5.95,
        "tpak": 64.0
      },
      "2018": {
        "pertumbuhan": 5.61,
        "pdrb_adhk": 24844.87,
        "pdrb_perkapita_adhk": 34298.0,
        "ipm_lf": 69.49,
        "kemiskinan": 10.25,
        "tpt": 5.2,
        "tpak": 67.8
      },
      "2019": {
        "pertumbuhan": 5.64,
        "pdrb_adhk": 26245.24,
        "pdrb_perkapita_adhk": 35853.0,
        "ipm_lf": 69.92,
        "kemiskinan": 9.68,
        "tpt": 6.8,
        "tpak": 65.08
      },
      "2020": {
        "pertumbuhan": 0.21,
        "pdrb_adhk": 26299.57,
        "pdrb_perkapita_adhk": 34269.17,
        "ipm_lf": 72.35,
        "kemiskinan": 9.04,
        "tpt": 7.24,
        "tpak": 59.62
      },
      "2021": {
        "pertumbuhan": 3.73,
        "pdrb_adhk": 27279.59,
        "pdrb_perkapita_adhk": 34997.02,
        "ipm_lf": 72.55,
        "kemiskinan": 9.35,
        "tpt": 6.39,
        "tpak": 63.02
      },
      "2022": {
        "pertumbuhan": 4.66,
        "pdrb_adhk": 28550.81,
        "pdrb_perkapita_adhk": 36088.56,
        "ipm_lf": 73.18,
        "kemiskinan": 8.64,
        "tpt": 6.26,
        "tpak": 65.68
      },
      "2023": {
        "pertumbuhan": 4.87,
        "pdrb_adhk": 29941.33,
        "pdrb_perkapita_adhk": 37307.14,
        "ipm_lf": 73.59,
        "kemiskinan": 8.21,
        "tpt": 6.12,
        "tpak": 69.53
      },
      "2024": {
        "pertumbuhan": 4.68,
        "pdrb_adhk": 31341.3,
        "pdrb_perkapita_adhk": 38516.07,
        "ipm_lf": 74.17,
        "kemiskinan": 8.12,
        "tpt": 5.94,
        "tpak": 67.64
      },
      "2025": {
        "pertumbuhan": 4.6,
        "pdrb_adhk": 32783.93,
        "pdrb_perkapita_adhk": 39758.0,
        "ipm_lf": 75.13,
        "kemiskinan": 7.18,
        "tpt": 5.46,
        "tpak": 69.12
      }
    }
  },
  "1209": {
    "nama_wilayah": "Simalungun",
    "series": {
      "2016": {
        "pertumbuhan": 5.4,
        "pdrb_adhk": 23508.97,
        "pdrb_perkapita_adhk": 27512.0,
        "ipm_lf": 71.48,
        "kemiskinan": 10.81,
        "tpt": 5.86,
        "tpak": 66.52
      },
      "2017": {
        "pertumbuhan": 5.13,
        "pdrb_adhk": 24715.67,
        "pdrb_perkapita_adhk": 28765.0,
        "ipm_lf": 71.83,
        "kemiskinan": 10.65,
        "tpt": 5.62,
        "tpak": 69.43
      },
      "2018": {
        "pertumbuhan": 5.18,
        "pdrb_adhk": 25996.21,
        "pdrb_perkapita_adhk": 30099.0,
        "ipm_lf": 72.49,
        "kemiskinan": 9.31,
        "tpt": 5.11,
        "tpak": 73.21
      },
      "2019": {
        "pertumbuhan": 5.2,
        "pdrb_adhk": 27348.7,
        "pdrb_perkapita_adhk": 31499.0,
        "ipm_lf": 72.98,
        "kemiskinan": 8.81,
        "tpt": 4.36,
        "tpak": 71.52
      },
      "2020": {
        "pertumbuhan": 1.01,
        "pdrb_adhk": 27625.7,
        "pdrb_perkapita_adhk": 28024.2,
        "ipm_lf": 74.19,
        "kemiskinan": 8.46,
        "tpt": 4.58,
        "tpak": 71.83
      },
      "2021": {
        "pertumbuhan": 3.7,
        "pdrb_adhk": 28648.78,
        "pdrb_perkapita_adhk": 28552.27,
        "ipm_lf": 74.33,
        "kemiskinan": 8.81,
        "tpt": 4.17,
        "tpak": 72.55
      },
      "2022": {
        "pertumbuhan": 4.68,
        "pdrb_adhk": 29990.35,
        "pdrb_perkapita_adhk": 29409.77,
        "ipm_lf": 74.68,
        "kemiskinan": 8.26,
        "tpt": 5.51,
        "tpak": 69.91
      },
      "2023": {
        "pertumbuhan": 5.07,
        "pdrb_adhk": 31510.63,
        "pdrb_perkapita_adhk": 30418.01,
        "ipm_lf": 75.17,
        "kemiskinan": 7.87,
        "tpt": 5.35,
        "tpak": 72.15
      },
      "2024": {
        "pertumbuhan": 4.89,
        "pdrb_adhk": 33052.35,
        "pdrb_perkapita_adhk": 31423.21,
        "ipm_lf": 75.88,
        "kemiskinan": 7.72,
        "tpt": 5.17,
        "tpak": 71.31
      },
      "2025": {
        "pertumbuhan": 4.73,
        "pdrb_adhk": 34616.99,
        "pdrb_perkapita_adhk": 32428.0,
        "ipm_lf": 76.48,
        "kemiskinan": 6.91,
        "tpt": 4.48,
        "tpak": 74.52
      }
    }
  },
  "1210": {
    "nama_wilayah": "Dairi",
    "series": {
      "2016": {
        "pertumbuhan": 5.07,
        "pdrb_adhk": 5688.45,
        "pdrb_perkapita_adhk": 20272.0,
        "ipm_lf": 69.61,
        "kemiskinan": 8.9,
        "tpt": 1.48,
        "tpak": 83.06
      },
      "2017": {
        "pertumbuhan": 4.93,
        "pdrb_adhk": 5968.81,
        "pdrb_perkapita_adhk": 21175.0,
        "ipm_lf": 70.36,
        "kemiskinan": 8.87,
        "tpt": 1.42,
        "tpak": 86.7
      },
      "2018": {
        "pertumbuhan": 5.01,
        "pdrb_adhk": 6267.82,
        "pdrb_perkapita_adhk": 22132.0,
        "ipm_lf": 70.89,
        "kemiskinan": 8.2,
        "tpt": 1.66,
        "tpak": 88.51
      },
      "2019": {
        "pertumbuhan": 4.82,
        "pdrb_adhk": 6569.81,
        "pdrb_perkapita_adhk": 23130.0,
        "ipm_lf": 71.42,
        "kemiskinan": 7.7,
        "tpt": 1.59,
        "tpak": 87.01
      },
      "2020": {
        "pertumbuhan": -0.94,
        "pdrb_adhk": 6508.05,
        "pdrb_perkapita_adhk": 21142.88,
        "ipm_lf": 73.63,
        "kemiskinan": 8.04,
        "tpt": 1.75,
        "tpak": 70.22
      },
      "2021": {
        "pertumbuhan": 2.05,
        "pdrb_adhk": 6641.67,
        "pdrb_perkapita_adhk": 21211.34,
        "ipm_lf": 73.89,
        "kemiskinan": 8.31,
        "tpt": 1.49,
        "tpak": 85.73
      },
      "2022": {
        "pertumbuhan": 4.21,
        "pdrb_adhk": 6921.48,
        "pdrb_perkapita_adhk": 21702.73,
        "ipm_lf": 74.6,
        "kemiskinan": 7.88,
        "tpt": 0.88,
        "tpak": 85.01
      },
      "2023": {
        "pertumbuhan": 5.04,
        "pdrb_adhk": 7270.26,
        "pdrb_perkapita_adhk": 22387.47,
        "ipm_lf": 75.18,
        "kemiskinan": 7.47,
        "tpt": 1.23,
        "tpak": 84.81
      },
      "2024": {
        "pertumbuhan": 4.97,
        "pdrb_adhk": 7631.31,
        "pdrb_perkapita_adhk": 23084.18,
        "ipm_lf": 75.88,
        "kemiskinan": 7.1,
        "tpt": 1.43,
        "tpak": 83.8
      },
      "2025": {
        "pertumbuhan": 4.52,
        "pdrb_adhk": 7976.35,
        "pdrb_perkapita_adhk": 23711.0,
        "ipm_lf": 76.68,
        "kemiskinan": 6.98,
        "tpt": 1.21,
        "tpak": 83.24
      }
    }
  },
  "1211": {
    "nama_wilayah": "Karo",
    "series": {
      "2016": {
        "pertumbuhan": 5.17,
        "pdrb_adhk": 12494.87,
        "pdrb_perkapita_adhk": 31505.0,
        "ipm_lf": 73.29,
        "kemiskinan": 9.81,
        "tpt": 1.4,
        "tpak": 74.79
      },
      "2017": {
        "pertumbuhan": 5.21,
        "pdrb_adhk": 13145.85,
        "pdrb_perkapita_adhk": 32603.0,
        "ipm_lf": 73.53,
        "kemiskinan": 9.97,
        "tpt": 1.34,
        "tpak": 78.07
      },
      "2018": {
        "pertumbuhan": 4.55,
        "pdrb_adhk": 13744.17,
        "pdrb_perkapita_adhk": 33549.0,
        "ipm_lf": 73.91,
        "kemiskinan": 8.67,
        "tpt": 1.5,
        "tpak": 84.19
      },
      "2019": {
        "pertumbuhan": 4.6,
        "pdrb_adhk": 14376.28,
        "pdrb_perkapita_adhk": 34241.0,
        "ipm_lf": 74.25,
        "kemiskinan": 8.23,
        "tpt": 1.08,
        "tpak": 83.78
      },
      "2020": {
        "pertumbuhan": -0.8,
        "pdrb_adhk": 14261.47,
        "pdrb_perkapita_adhk": 35330.58,
        "ipm_lf": 75.4,
        "kemiskinan": 8.7,
        "tpt": 1.83,
        "tpak": 83.93
      },
      "2021": {
        "pertumbuhan": 2.25,
        "pdrb_adhk": 14582.33,
        "pdrb_perkapita_adhk": 35628.71,
        "ipm_lf": 75.81,
        "kemiskinan": 8.79,
        "tpt": 1.95,
        "tpak": 84.56
      },
      "2022": {
        "pertumbuhan": 4.22,
        "pdrb_adhk": 15197.52,
        "pdrb_perkapita_adhk": 36613.9,
        "ipm_lf": 76.37,
        "kemiskinan": 8.17,
        "tpt": 2.71,
        "tpak": 85.11
      },
      "2023": {
        "pertumbuhan": 5.06,
        "pdrb_adhk": 15966.67,
        "pdrb_perkapita_adhk": 37943.7,
        "ipm_lf": 76.88,
        "kemiskinan": 7.98,
        "tpt": 2.63,
        "tpak": 83.86
      },
      "2024": {
        "pertumbuhan": 4.22,
        "pdrb_adhk": 16641.17,
        "pdrb_perkapita_adhk": 39020.63,
        "ipm_lf": 77.49,
        "kemiskinan": 7.37,
        "tpt": 2.4,
        "tpak": 84.13
      },
      "2025": {
        "pertumbuhan": 4.23,
        "pdrb_adhk": 17345.36,
        "pdrb_perkapita_adhk": 40147.0,
        "ipm_lf": 78.1,
        "kemiskinan": 6.66,
        "tpt": 1.93,
        "tpak": 86.04
      }
    }
  },
  "1212": {
    "nama_wilayah": "Deli Serdang",
    "series": {
      "2016": {
        "pertumbuhan": 5.32,
        "pdrb_adhk": 61839.67,
        "pdrb_perkapita_adhk": 29838.0,
        "ipm_lf": 73.51,
        "kemiskinan": 4.86,
        "tpt": 6.42,
        "tpak": 62.78
      },
      "2017": {
        "pertumbuhan": 5.1,
        "pdrb_adhk": 64991.87,
        "pdrb_perkapita_adhk": 30734.0,
        "ipm_lf": 73.94,
        "kemiskinan": 4.62,
        "tpt": 6.16,
        "tpak": 65.53
      },
      "2018": {
        "pertumbuhan": 5.15,
        "pdrb_adhk": 68341.0,
        "pdrb_perkapita_adhk": 31704.0,
        "ipm_lf": 74.92,
        "kemiskinan": 4.13,
        "tpt": 7.04,
        "tpak": 70.56
      },
      "2019": {
        "pertumbuhan": 5.18,
        "pdrb_adhk": 71878.69,
        "pdrb_perkapita_adhk": 32323.0,
        "ipm_lf": 75.43,
        "kemiskinan": 3.89,
        "tpt": 5.69,
        "tpak": 68.83
      },
      "2020": {
        "pertumbuhan": -1.78,
        "pdrb_adhk": 70596.83,
        "pdrb_perkapita_adhk": 36611.69,
        "ipm_lf": 76.11,
        "kemiskinan": 3.88,
        "tpt": 9.5,
        "tpak": 67.23
      },
      "2021": {
        "pertumbuhan": 2.23,
        "pdrb_adhk": 72173.62,
        "pdrb_perkapita_adhk": 36907.07,
        "ipm_lf": 76.21,
        "kemiskinan": 4.01,
        "tpt": 9.13,
        "tpak": 66.78
      },
      "2022": {
        "pertumbuhan": 4.7,
        "pdrb_adhk": 75568.66,
        "pdrb_perkapita_adhk": 38028.82,
        "ipm_lf": 76.86,
        "kemiskinan": 3.62,
        "tpt": 8.79,
        "tpak": 66.84
      },
      "2023": {
        "pertumbuhan": 5.34,
        "pdrb_adhk": 79603.68,
        "pdrb_perkapita_adhk": 39443.61,
        "ipm_lf": 77.16,
        "kemiskinan": 3.44,
        "tpt": 8.62,
        "tpak": 67.62
      },
      "2024": {
        "pertumbuhan": 5.36,
        "pdrb_adhk": 83868.36,
        "pdrb_perkapita_adhk": 40941.75,
        "ipm_lf": 77.56,
        "kemiskinan": 3.44,
        "tpt": 8.02,
        "tpak": 67.57
      },
      "2025": {
        "pertumbuhan": 4.55,
        "pdrb_adhk": 87683.33,
        "pdrb_perkapita_adhk": 42195.0,
        "ipm_lf": 78.29,
        "kemiskinan": 3.11,
        "tpt": 7.69,
        "tpak": 70.13
      }
    }
  },
  "1213": {
    "nama_wilayah": "Langkat",
    "series": {
      "2016": {
        "pertumbuhan": 4.98,
        "pdrb_adhk": 25533.81,
        "pdrb_perkapita_adhk": 25004.0,
        "ipm_lf": 69.13,
        "kemiskinan": 11.36,
        "tpt": 3.72,
        "tpak": 64.89
      },
      "2017": {
        "pertumbuhan": 5.05,
        "pdrb_adhk": 26822.6,
        "pdrb_perkapita_adhk": 26084.0,
        "ipm_lf": 69.82,
        "kemiskinan": 11.15,
        "tpt": 3.57,
        "tpak": 67.73
      },
      "2018": {
        "pertumbuhan": 5.02,
        "pdrb_adhk": 28170.08,
        "pdrb_perkapita_adhk": 27207.0,
        "ipm_lf": 70.27,
        "kemiskinan": 10.2,
        "tpt": 4.66,
        "tpak": 71.29
      },
      "2019": {
        "pertumbuhan": 5.07,
        "pdrb_adhk": 29597.77,
        "pdrb_perkapita_adhk": 28383.0,
        "ipm_lf": 70.76,
        "kemiskinan": 9.91,
        "tpt": 5.28,
        "tpak": 68.9
      },
      "2020": {
        "pertumbuhan": -0.86,
        "pdrb_adhk": 29343.26,
        "pdrb_perkapita_adhk": 28520.91,
        "ipm_lf": 73.14,
        "kemiskinan": 9.73,
        "tpt": 7.02,
        "tpak": 69.92
      },
      "2021": {
        "pertumbuhan": 3.08,
        "pdrb_adhk": 30247.39,
        "pdrb_perkapita_adhk": 29060.86,
        "ipm_lf": 73.5,
        "kemiskinan": 10.12,
        "tpt": 5.12,
        "tpak": 69.12
      },
      "2022": {
        "pertumbuhan": 4.69,
        "pdrb_adhk": 31665.48,
        "pdrb_perkapita_adhk": 30041.07,
        "ipm_lf": 74.03,
        "kemiskinan": 9.49,
        "tpt": 6.88,
        "tpak": 71.51
      },
      "2023": {
        "pertumbuhan": 4.93,
        "pdrb_adhk": 33225.11,
        "pdrb_perkapita_adhk": 31147.24,
        "ipm_lf": 74.33,
        "kemiskinan": 9.23,
        "tpt": 6.33,
        "tpak": 75.87
      },
      "2024": {
        "pertumbuhan": 4.98,
        "pdrb_adhk": 34880.49,
        "pdrb_perkapita_adhk": 32336.39,
        "ipm_lf": 74.85,
        "kemiskinan": 9.04,
        "tpt": 6.08,
        "tpak": 76.3
      },
      "2025": {
        "pertumbuhan": 4.1,
        "pdrb_adhk": 36311.27,
        "pdrb_perkapita_adhk": 33314.0,
        "ipm_lf": 75.58,
        "kemiskinan": 8.42,
        "tpt": 5.85,
        "tpak": 70.81
      }
    }
  },
  "1214": {
    "nama_wilayah": "Nias Selatan",
    "series": {
      "2016": {
        "pertumbuhan": 4.41,
        "pdrb_adhk": 3659.77,
        "pdrb_perkapita_adhk": 11756.0,
        "ipm_lf": 59.14,
        "kemiskinan": 18.6,
        "tpt": 1.33,
        "tpak": 76.45
      },
      "2017": {
        "pertumbuhan": 4.56,
        "pdrb_adhk": 3826.62,
        "pdrb_perkapita_adhk": 12171.0,
        "ipm_lf": 59.85,
        "kemiskinan": 18.48,
        "tpt": 1.28,
        "tpak": 79.8
      },
      "2018": {
        "pertumbuhan": 5.02,
        "pdrb_adhk": 4018.74,
        "pdrb_perkapita_adhk": 12669.0,
        "ipm_lf": 60.75,
        "kemiskinan": 16.65,
        "tpt": 3.79,
        "tpak": 79.25
      },
      "2019": {
        "pertumbuhan": 5.03,
        "pdrb_adhk": 4221.04,
        "pdrb_perkapita_adhk": 13142.0,
        "ipm_lf": 61.59,
        "kemiskinan": 16.45,
        "tpt": 2.24,
        "tpak": 72.57
      },
      "2020": {
        "pertumbuhan": 0.61,
        "pdrb_adhk": 4246.83,
        "pdrb_perkapita_adhk": 11840.9,
        "ipm_lf": 62.78,
        "kemiskinan": 16.74,
        "tpt": 4.15,
        "tpak": 77.14
      },
      "2021": {
        "pertumbuhan": 2.02,
        "pdrb_adhk": 4332.63,
        "pdrb_perkapita_adhk": 11794.46,
        "ipm_lf": 63.24,
        "kemiskinan": 16.92,
        "tpt": 3.91,
        "tpak": 72.25
      },
      "2022": {
        "pertumbuhan": 3.08,
        "pdrb_adhk": 4466.09,
        "pdrb_perkapita_adhk": 11910.02,
        "ipm_lf": 64.05,
        "kemiskinan": 16.48,
        "tpt": 3.69,
        "tpak": 78.54
      },
      "2023": {
        "pertumbuhan": 3.65,
        "pdrb_adhk": 4629.3,
        "pdrb_perkapita_adhk": 12101.5,
        "ipm_lf": 64.98,
        "kemiskinan": 16.39,
        "tpt": 3.48,
        "tpak": 79.29
      },
      "2024": {
        "pertumbuhan": 3.82,
        "pdrb_adhk": 4806.33,
        "pdrb_perkapita_adhk": 12325.28,
        "ipm_lf": 65.87,
        "kemiskinan": 16.32,
        "tpt": 3.03,
        "tpak": 78.83
      },
      "2025": {
        "pertumbuhan": 3.04,
        "pdrb_adhk": 4952.27,
        "pdrb_perkapita_adhk": 12467.0,
        "ipm_lf": 66.74,
        "kemiskinan": 16.16,
        "tpt": 2.98,
        "tpak": 78.78
      }
    }
  },
  "1215": {
    "nama_wilayah": "Humbang Hasundutan",
    "series": {
      "2016": {
        "pertumbuhan": 5.0,
        "pdrb_adhk": 3577.05,
        "pdrb_perkapita_adhk": 19344.0,
        "ipm_lf": 66.56,
        "kemiskinan": 9.78,
        "tpt": 0.32,
        "tpak": 84.06
      },
      "2017": {
        "pertumbuhan": 5.02,
        "pdrb_adhk": 3756.66,
        "pdrb_perkapita_adhk": 20122.0,
        "ipm_lf": 67.3,
        "kemiskinan": 9.85,
        "tpt": 0.31,
        "tpak": 87.74
      },
      "2018": {
        "pertumbuhan": 5.04,
        "pdrb_adhk": 3946.12,
        "pdrb_perkapita_adhk": 20937.0,
        "ipm_lf": 67.96,
        "kemiskinan": 9.0,
        "tpt": 0.35,
        "tpak": 90.99
      },
      "2019": {
        "pertumbuhan": 4.94,
        "pdrb_adhk": 4141.1,
        "pdrb_perkapita_adhk": 21689.0,
        "ipm_lf": 68.83,
        "kemiskinan": 8.75,
        "tpt": 0.33,
        "tpak": 88.43
      },
      "2020": {
        "pertumbuhan": -0.13,
        "pdrb_adhk": 4135.6,
        "pdrb_perkapita_adhk": 20981.72,
        "ipm_lf": 70.7,
        "kemiskinan": 9.36,
        "tpt": 0.84,
        "tpak": 87.13
      },
      "2021": {
        "pertumbuhan": 2.02,
        "pdrb_adhk": 4219.14,
        "pdrb_perkapita_adhk": 21099.17,
        "ipm_lf": 71.28,
        "kemiskinan": 9.65,
        "tpt": 1.94,
        "tpak": 84.17
      },
      "2022": {
        "pertumbuhan": 4.21,
        "pdrb_adhk": 4396.56,
        "pdrb_perkapita_adhk": 21729.65,
        "ipm_lf": 72.05,
        "kemiskinan": 8.86,
        "tpt": 0.42,
        "tpak": 85.83
      },
      "2023": {
        "pertumbuhan": 4.38,
        "pdrb_adhk": 4589.13,
        "pdrb_perkapita_adhk": 22418.78,
        "ipm_lf": 72.49,
        "kemiskinan": 8.69,
        "tpt": 0.84,
        "tpak": 86.67
      },
      "2024": {
        "pertumbuhan": 4.79,
        "pdrb_adhk": 4808.86,
        "pdrb_perkapita_adhk": 23222.69,
        "ipm_lf": 73.33,
        "kemiskinan": 8.44,
        "tpt": 0.92,
        "tpak": 86.52
      },
      "2025": {
        "pertumbuhan": 3.8,
        "pdrb_adhk": 4991.83,
        "pdrb_perkapita_adhk": 23832.0,
        "ipm_lf": 73.93,
        "kemiskinan": 7.8,
        "tpt": 0.72,
        "tpak": 87.0
      }
    }
  },
  "1216": {
    "nama_wilayah": "Pakpak Bharat",
    "series": {
      "2016": {
        "pertumbuhan": 5.97,
        "pdrb_adhk": 717.89,
        "pdrb_perkapita_adhk": 15474.0,
        "ipm_lf": 65.81,
        "kemiskinan": 10.72,
        "tpt": 0.51,
        "tpak": 86.73
      },
      "2017": {
        "pertumbuhan": 5.94,
        "pdrb_adhk": 760.55,
        "pdrb_perkapita_adhk": 16119.0,
        "ipm_lf": 66.25,
        "kemiskinan": 10.53,
        "tpt": 0.49,
        "tpak": 90.53
      },
      "2018": {
        "pertumbuhan": 5.85,
        "pdrb_adhk": 805.01,
        "pdrb_perkapita_adhk": 16730.0,
        "ipm_lf": 66.63,
        "kemiskinan": 9.74,
        "tpt": 0.44,
        "tpak": 92.73
      },
      "2019": {
        "pertumbuhan": 5.87,
        "pdrb_adhk": 852.3,
        "pdrb_perkapita_adhk": 17193.0,
        "ipm_lf": 67.47,
        "kemiskinan": 9.27,
        "tpt": 0.18,
        "tpak": 88.09
      },
      "2020": {
        "pertumbuhan": -0.18,
        "pdrb_adhk": 850.79,
        "pdrb_perkapita_adhk": 16352.23,
        "ipm_lf": 70.3,
        "kemiskinan": 9.28,
        "tpt": 1.93,
        "tpak": 88.95
      },
      "2021": {
        "pertumbuhan": 2.54,
        "pdrb_adhk": 872.4,
        "pdrb_perkapita_adhk": 16446.15,
        "ipm_lf": 70.65,
        "kemiskinan": 9.35,
        "tpt": 1.36,
        "tpak": 87.7
      },
      "2022": {
        "pertumbuhan": 4.27,
        "pdrb_adhk": 909.62,
        "pdrb_perkapita_adhk": 16810.89,
        "ipm_lf": 71.57,
        "kemiskinan": 8.66,
        "tpt": 0.26,
        "tpak": 86.2
      },
      "2023": {
        "pertumbuhan": 5.1,
        "pdrb_adhk": 956.01,
        "pdrb_perkapita_adhk": 17327.82,
        "ipm_lf": 72.3,
        "kemiskinan": 7.54,
        "tpt": 0.45,
        "tpak": 85.95
      },
      "2024": {
        "pertumbuhan": 5.02,
        "pdrb_adhk": 1003.95,
        "pdrb_perkapita_adhk": 17860.15,
        "ipm_lf": 73.09,
        "kemiskinan": 6.87,
        "tpt": 0.97,
        "tpak": 85.43
      },
      "2025": {
        "pertumbuhan": 5.47,
        "pdrb_adhk": 1058.92,
        "pdrb_perkapita_adhk": 18498.0,
        "ipm_lf": 73.89,
        "kemiskinan": 6.4,
        "tpt": 0.91,
        "tpak": 87.28
      }
    }
  },
  "1217": {
    "nama_wilayah": "Samosir",
    "series": {
      "2016": {
        "pertumbuhan": 5.27,
        "pdrb_adhk": 2635.77,
        "pdrb_perkapita_adhk": 21172.0,
        "ipm_lf": 68.82,
        "kemiskinan": 14.4,
        "tpt": 1.33,
        "tpak": 85.14
      },
      "2017": {
        "pertumbuhan": 5.35,
        "pdrb_adhk": 2776.85,
        "pdrb_perkapita_adhk": 22197.0,
        "ipm_lf": 69.43,
        "kemiskinan": 14.72,
        "tpt": 1.28,
        "tpak": 88.87
      },
      "2018": {
        "pertumbuhan": 5.58,
        "pdrb_adhk": 2931.7,
        "pdrb_perkapita_adhk": 23301.0,
        "ipm_lf": 69.99,
        "kemiskinan": 13.38,
        "tpt": 1.38,
        "tpak": 82.87
      },
      "2019": {
        "pertumbuhan": 5.7,
        "pdrb_adhk": 3098.74,
        "pdrb_perkapita_adhk": 24563.0,
        "ipm_lf": 70.55,
        "kemiskinan": 12.52,
        "tpt": 1.25,
        "tpak": 81.68
      },
      "2020": {
        "pertumbuhan": -0.59,
        "pdrb_adhk": 3080.43,
        "pdrb_perkapita_adhk": 22645.21,
        "ipm_lf": 71.56,
        "kemiskinan": 12.48,
        "tpt": 1.2,
        "tpak": 52.17
      },
      "2021": {
        "pertumbuhan": 2.65,
        "pdrb_adhk": 3162.1,
        "pdrb_perkapita_adhk": 22947.37,
        "ipm_lf": 71.75,
        "kemiskinan": 12.68,
        "tpt": 0.7,
        "tpak": 84.38
      },
      "2022": {
        "pertumbuhan": 4.48,
        "pdrb_adhk": 3303.86,
        "pdrb_perkapita_adhk": 23672.86,
        "ipm_lf": 72.57,
        "kemiskinan": 11.77,
        "tpt": 1.16,
        "tpak": 83.57
      },
      "2023": {
        "pertumbuhan": 5.03,
        "pdrb_adhk": 3470.05,
        "pdrb_perkapita_adhk": 24552.28,
        "ipm_lf": 72.93,
        "kemiskinan": 11.66,
        "tpt": 1.03,
        "tpak": 86.89
      },
      "2024": {
        "pertumbuhan": 5.02,
        "pdrb_adhk": 3644.15,
        "pdrb_perkapita_adhk": 25470.91,
        "ipm_lf": 73.77,
        "kemiskinan": 11.63,
        "tpt": 0.89,
        "tpak": 85.59
      },
      "2025": {
        "pertumbuhan": 4.14,
        "pdrb_adhk": 3794.86,
        "pdrb_perkapita_adhk": 26205.0,
        "ipm_lf": 74.63,
        "kemiskinan": 10.79,
        "tpt": 0.87,
        "tpak": 84.8
      }
    }
  },
  "1218": {
    "nama_wilayah": "Serdang Bedagai",
    "series": {
      "2016": {
        "pertumbuhan": 5.14,
        "pdrb_adhk": 16656.17,
        "pdrb_perkapita_adhk": 27265.0,
        "ipm_lf": 68.77,
        "kemiskinan": 9.53,
        "tpt": 6.24,
        "tpak": 64.19
      },
      "2017": {
        "pertumbuhan": 5.16,
        "pdrb_adhk": 17516.43,
        "pdrb_perkapita_adhk": 28578.0,
        "ipm_lf": 69.16,
        "kemiskinan": 9.3,
        "tpt": 5.98,
        "tpak": 67.0
      },
      "2018": {
        "pertumbuhan": 5.17,
        "pdrb_adhk": 18421.38,
        "pdrb_perkapita_adhk": 29972.0,
        "ipm_lf": 69.69,
        "kemiskinan": 8.22,
        "tpt": 5.13,
        "tpak": 68.39
      },
      "2019": {
        "pertumbuhan": 5.28,
        "pdrb_adhk": 19393.39,
        "pdrb_perkapita_adhk": 31526.0,
        "ipm_lf": 70.21,
        "kemiskinan": 7.9,
        "tpt": 4.35,
        "tpak": 70.74
      },
      "2020": {
        "pertumbuhan": -0.44,
        "pdrb_adhk": 19308.46,
        "pdrb_perkapita_adhk": 29433.59,
        "ipm_lf": 71.93,
        "kemiskinan": 7.97,
        "tpt": 5.54,
        "tpak": 69.82
      },
      "2021": {
        "pertumbuhan": 2.87,
        "pdrb_adhk": 19863.24,
        "pdrb_perkapita_adhk": 29881.22,
        "ipm_lf": 72.25,
        "kemiskinan": 8.3,
        "tpt": 3.93,
        "tpak": 66.75
      },
      "2022": {
        "pertumbuhan": 4.46,
        "pdrb_adhk": 20749.07,
        "pdrb_perkapita_adhk": 30787.34,
        "ipm_lf": 72.89,
        "kemiskinan": 7.82,
        "tpt": 4.98,
        "tpak": 67.59
      },
      "2023": {
        "pertumbuhan": 5.03,
        "pdrb_adhk": 21792.07,
        "pdrb_perkapita_adhk": 31910.23,
        "ipm_lf": 73.4,
        "kemiskinan": 7.44,
        "tpt": 4.97,
        "tpak": 67.65
      },
      "2024": {
        "pertumbuhan": 5.01,
        "pdrb_adhk": 22883.58,
        "pdrb_perkapita_adhk": 33086.06,
        "ipm_lf": 74.15,
        "kemiskinan": 6.97,
        "tpt": 4.88,
        "tpak": 67.75
      },
      "2025": {
        "pertumbuhan": 5.07,
        "pdrb_adhk": 24043.8,
        "pdrb_perkapita_adhk": 34345.0,
        "ipm_lf": 74.69,
        "kemiskinan": 6.18,
        "tpt": 4.31,
        "tpak": 72.88
      }
    }
  },
  "1219": {
    "nama_wilayah": "Batu Bara",
    "series": {
      "2016": {
        "pertumbuhan": 4.44,
        "pdrb_adhk": 21165.04,
        "pdrb_perkapita_adhk": 52261.0,
        "ipm_lf": 66.69,
        "kemiskinan": 12.24,
        "tpt": 5.21,
        "tpak": 63.3
      },
      "2017": {
        "pertumbuhan": 4.11,
        "pdrb_adhk": 22034.26,
        "pdrb_perkapita_adhk": 53862.0,
        "ipm_lf": 67.2,
        "kemiskinan": 12.48,
        "tpt": 5.0,
        "tpak": 66.07
      },
      "2018": {
        "pertumbuhan": 4.38,
        "pdrb_adhk": 22998.6,
        "pdrb_perkapita_adhk": 55688.0,
        "ipm_lf": 67.67,
        "kemiskinan": 12.57,
        "tpt": 5.42,
        "tpak": 69.58
      },
      "2019": {
        "pertumbuhan": 4.35,
        "pdrb_adhk": 23998.59,
        "pdrb_perkapita_adhk": 57373.0,
        "ipm_lf": 68.35,
        "kemiskinan": 12.14,
        "tpt": 6.7,
        "tpak": 65.03
      },
      "2020": {
        "pertumbuhan": -0.31,
        "pdrb_adhk": 23923.64,
        "pdrb_perkapita_adhk": 58368.43,
        "ipm_lf": 70.57,
        "kemiskinan": 11.88,
        "tpt": 6.48,
        "tpak": 69.1
      },
      "2021": {
        "pertumbuhan": 2.35,
        "pdrb_adhk": 24486.06,
        "pdrb_perkapita_adhk": 58809.82,
        "ipm_lf": 70.8,
        "kemiskinan": 12.38,
        "tpt": 6.62,
        "tpak": 70.0
      },
      "2022": {
        "pertumbuhan": 4.07,
        "pdrb_adhk": 25482.21,
        "pdrb_perkapita_adhk": 60167.67,
        "ipm_lf": 71.75,
        "kemiskinan": 11.53,
        "tpt": 6.21,
        "tpak": 73.5
      },
      "2023": {
        "pertumbuhan": 4.08,
        "pdrb_adhk": 26522.68,
        "pdrb_perkapita_adhk": 61604.3,
        "ipm_lf": 72.56,
        "kemiskinan": 11.38,
        "tpt": 5.88,
        "tpak": 72.94
      },
      "2024": {
        "pertumbuhan": 4.12,
        "pdrb_adhk": 27614.17,
        "pdrb_perkapita_adhk": 63138.31,
        "ipm_lf": 73.14,
        "kemiskinan": 10.94,
        "tpt": 5.75,
        "tpak": 72.01
      },
      "2025": {
        "pertumbuhan": 3.39,
        "pdrb_adhk": 28549.99,
        "pdrb_perkapita_adhk": 64302.0,
        "ipm_lf": 73.92,
        "kemiskinan": 10.1,
        "tpt": 5.44,
        "tpak": 70.31
      }
    }
  },
  "1220": {
    "nama_wilayah": "Padang Lawas Utara",
    "series": {
      "2016": {
        "pertumbuhan": 5.96,
        "pdrb_adhk": 6991.66,
        "pdrb_perkapita_adhk": 27120.0,
        "ipm_lf": 68.05,
        "kemiskinan": 10.87,
        "tpt": 3.35,
        "tpak": 74.91
      },
      "2017": {
        "pertumbuhan": 5.54,
        "pdrb_adhk": 7378.98,
        "pdrb_perkapita_adhk": 28068.0,
        "ipm_lf": 68.34,
        "kemiskinan": 10.7,
        "tpt": 3.21,
        "tpak": 78.19
      },
      "2018": {
        "pertumbuhan": 5.58,
        "pdrb_adhk": 7791.05,
        "pdrb_perkapita_adhk": 29096.0,
        "ipm_lf": 68.77,
        "kemiskinan": 10.06,
        "tpt": 3.1,
        "tpak": 79.12
      },
      "2019": {
        "pertumbuhan": 5.61,
        "pdrb_adhk": 8228.45,
        "pdrb_perkapita_adhk": 29810.0,
        "ipm_lf": 69.29,
        "kemiskinan": 9.6,
        "tpt": 3.2,
        "tpak": 78.1
      },
      "2020": {
        "pertumbuhan": 1.14,
        "pdrb_adhk": 8322.51,
        "pdrb_perkapita_adhk": 32035.76,
        "ipm_lf": 71.69,
        "kemiskinan": 9.7,
        "tpt": 3.11,
        "tpak": 66.04
      },
      "2021": {
        "pertumbuhan": 3.26,
        "pdrb_adhk": 8593.64,
        "pdrb_perkapita_adhk": 32436.41,
        "ipm_lf": 71.96,
        "kemiskinan": 9.92,
        "tpt": 3.19,
        "tpak": 76.82
      },
      "2022": {
        "pertumbuhan": 4.12,
        "pdrb_adhk": 8947.63,
        "pdrb_perkapita_adhk": 33111.42,
        "ipm_lf": 72.77,
        "kemiskinan": 8.94,
        "tpt": 4.31,
        "tpak": 70.33
      },
      "2023": {
        "pertumbuhan": 4.92,
        "pdrb_adhk": 9387.45,
        "pdrb_perkapita_adhk": 34080.68,
        "ipm_lf": 73.45,
        "kemiskinan": 8.79,
        "tpt": 4.42,
        "tpak": 73.41
      },
      "2024": {
        "pertumbuhan": 4.99,
        "pdrb_adhk": 9855.95,
        "pdrb_perkapita_adhk": 35125.18,
        "ipm_lf": 74.16,
        "kemiskinan": 8.97,
        "tpt": 3.99,
        "tpak": 73.01
      },
      "2025": {
        "pertumbuhan": 4.27,
        "pdrb_adhk": 10276.52,
        "pdrb_perkapita_adhk": 35975.0,
        "ipm_lf": 75.12,
        "kemiskinan": 8.04,
        "tpt": 3.73,
        "tpak": 76.19
      }
    }
  },
  "1221": {
    "nama_wilayah": "Padang Lawas",
    "series": {
      "2016": {
        "pertumbuhan": 6.06,
        "pdrb_adhk": 6725.98,
        "pdrb_perkapita_adhk": 25498.0,
        "ipm_lf": 66.23,
        "kemiskinan": 8.69,
        "tpt": 4.42,
        "tpak": 67.26
      },
      "2017": {
        "pertumbuhan": 5.71,
        "pdrb_adhk": 7110.25,
        "pdrb_perkapita_adhk": 26354.0,
        "ipm_lf": 66.82,
        "kemiskinan": 9.1,
        "tpt": 4.24,
        "tpak": 70.21
      },
      "2018": {
        "pertumbuhan": 5.96,
        "pdrb_adhk": 7534.3,
        "pdrb_perkapita_adhk": 27346.0,
        "ipm_lf": 67.59,
        "kemiskinan": 8.41,
        "tpt": 4.19,
        "tpak": 72.0
      },
      "2019": {
        "pertumbuhan": 5.64,
        "pdrb_adhk": 7959.31,
        "pdrb_perkapita_adhk": 27920.0,
        "ipm_lf": 68.16,
        "kemiskinan": 8.28,
        "tpt": 4.22,
        "tpak": 76.32
      },
      "2020": {
        "pertumbuhan": 1.18,
        "pdrb_adhk": 8053.5,
        "pdrb_perkapita_adhk": 30960.57,
        "ipm_lf": 70.08,
        "kemiskinan": 8.37,
        "tpt": 4.11,
        "tpak": 76.93
      },
      "2021": {
        "pertumbuhan": 3.83,
        "pdrb_adhk": 8362.13,
        "pdrb_perkapita_adhk": 31539.87,
        "ipm_lf": 70.48,
        "kemiskinan": 8.69,
        "tpt": 4.07,
        "tpak": 75.23
      },
      "2022": {
        "pertumbuhan": 4.61,
        "pdrb_adhk": 8747.96,
        "pdrb_perkapita_adhk": 32348.33,
        "ipm_lf": 71.41,
        "kemiskinan": 8.05,
        "tpt": 5.9,
        "tpak": 75.1
      },
      "2023": {
        "pertumbuhan": 5.14,
        "pdrb_adhk": 9197.63,
        "pdrb_perkapita_adhk": 33367.31,
        "ipm_lf": 72.16,
        "kemiskinan": 7.89,
        "tpt": 5.75,
        "tpak": 78.14
      },
      "2024": {
        "pertumbuhan": 5.02,
        "pdrb_adhk": 9659.72,
        "pdrb_perkapita_adhk": 34405.11,
        "ipm_lf": 73.1,
        "kemiskinan": 7.87,
        "tpt": 5.47,
        "tpak": 77.52
      },
      "2025": {
        "pertumbuhan": 4.19,
        "pdrb_adhk": 10064.06,
        "pdrb_perkapita_adhk": 35225.0,
        "ipm_lf": 73.9,
        "kemiskinan": 7.32,
        "tpt": 5.03,
        "tpak": 78.89
      }
    }
  },
  "1222": {
    "nama_wilayah": "Labuhan Batu Selatan",
    "series": {
      "2016": {
        "pertumbuhan": 5.19,
        "pdrb_adhk": 16088.42,
        "pdrb_perkapita_adhk": 50217.0,
        "ipm_lf": 70.28,
        "kemiskinan": 11.49,
        "tpt": 5.92,
        "tpak": 63.49
      },
      "2017": {
        "pertumbuhan": 5.09,
        "pdrb_adhk": 16907.59,
        "pdrb_perkapita_adhk": 51733.0,
        "ipm_lf": 70.48,
        "kemiskinan": 11.63,
        "tpt": 5.68,
        "tpak": 66.27
      },
      "2018": {
        "pertumbuhan": 5.27,
        "pdrb_adhk": 17797.95,
        "pdrb_perkapita_adhk": 53460.0,
        "ipm_lf": 70.98,
        "kemiskinan": 10.0,
        "tpt": 4.79,
        "tpak": 68.58
      },
      "2019": {
        "pertumbuhan": 5.35,
        "pdrb_adhk": 18750.16,
        "pdrb_perkapita_adhk": 54619.0,
        "ipm_lf": 71.39,
        "kemiskinan": 8.94,
        "tpt": 4.75,
        "tpak": 65.73
      },
      "2020": {
        "pertumbuhan": 0.8,
        "pdrb_adhk": 18899.31,
        "pdrb_perkapita_adhk": 60340.69,
        "ipm_lf": 72.86,
        "kemiskinan": 8.34,
        "tpt": 4.9,
        "tpak": 60.94
      },
      "2021": {
        "pertumbuhan": 3.82,
        "pdrb_adhk": 19620.41,
        "pdrb_perkapita_adhk": 61527.78,
        "ipm_lf": 73.15,
        "kemiskinan": 8.53,
        "tpt": 4.71,
        "tpak": 66.38
      },
      "2022": {
        "pertumbuhan": 4.74,
        "pdrb_adhk": 20549.86,
        "pdrb_perkapita_adhk": 63251.15,
        "ipm_lf": 73.59,
        "kemiskinan": 8.09,
        "tpt": 3.15,
        "tpak": 66.76
      },
      "2023": {
        "pertumbuhan": 4.94,
        "pdrb_adhk": 21565.33,
        "pdrb_perkapita_adhk": 65192.03,
        "ipm_lf": 74.23,
        "kemiskinan": 8.06,
        "tpt": 3.43,
        "tpak": 73.2
      },
      "2024": {
        "pertumbuhan": 4.89,
        "pdrb_adhk": 22619.57,
        "pdrb_perkapita_adhk": 67204.75,
        "ipm_lf": 75.11,
        "kemiskinan": 7.73,
        "tpt": 3.24,
        "tpak": 71.92
      },
      "2025": {
        "pertumbuhan": 4.7,
        "pdrb_adhk": 23682.47,
        "pdrb_perkapita_adhk": 69201.0,
        "ipm_lf": 75.74,
        "kemiskinan": 6.8,
        "tpt": 3.19,
        "tpak": 69.62
      }
    }
  },
  "1223": {
    "nama_wilayah": "Labuhan Batu Utara",
    "series": {
      "2016": {
        "pertumbuhan": 5.21,
        "pdrb_adhk": 14843.99,
        "pdrb_perkapita_adhk": 41875.0,
        "ipm_lf": 70.26,
        "kemiskinan": 10.97,
        "tpt": 6.62,
        "tpak": 60.27
      },
      "2017": {
        "pertumbuhan": 5.11,
        "pdrb_adhk": 15602.05,
        "pdrb_perkapita_adhk": 43619.0,
        "ipm_lf": 70.79,
        "kemiskinan": 11.28,
        "tpt": 6.35,
        "tpak": 62.91
      },
      "2018": {
        "pertumbuhan": 5.2,
        "pdrb_adhk": 16413.33,
        "pdrb_perkapita_adhk": 45476.0,
        "ipm_lf": 71.08,
        "kemiskinan": 10.12,
        "tpt": 5.68,
        "tpak": 69.81
      },
      "2019": {
        "pertumbuhan": 5.15,
        "pdrb_adhk": 17259.19,
        "pdrb_perkapita_adhk": 47263.0,
        "ipm_lf": 71.43,
        "kemiskinan": 9.57,
        "tpt": 5.81,
        "tpak": 66.91
      },
      "2020": {
        "pertumbuhan": 0.27,
        "pdrb_adhk": 17306.59,
        "pdrb_perkapita_adhk": 45457.41,
        "ipm_lf": 73.47,
        "kemiskinan": 9.53,
        "tpt": 6.82,
        "tpak": 68.08
      },
      "2021": {
        "pertumbuhan": 3.83,
        "pdrb_adhk": 17969.26,
        "pdrb_perkapita_adhk": 46346.68,
        "ipm_lf": 73.73,
        "kemiskinan": 10.02,
        "tpt": 5.74,
        "tpak": 65.73
      },
      "2022": {
        "pertumbuhan": 4.62,
        "pdrb_adhk": 18799.03,
        "pdrb_perkapita_adhk": 47611.4,
        "ipm_lf": 74.61,
        "kemiskinan": 9.09,
        "tpt": 3.75,
        "tpak": 65.31
      },
      "2023": {
        "pertumbuhan": 4.76,
        "pdrb_adhk": 19693.28,
        "pdrb_perkapita_adhk": 49004.95,
        "ipm_lf": 75.45,
        "kemiskinan": 9.08,
        "tpt": 4.84,
        "tpak": 64.68
      },
      "2024": {
        "pertumbuhan": 4.24,
        "pdrb_adhk": 20527.76,
        "pdrb_perkapita_adhk": 50220.94,
        "ipm_lf": 76.2,
        "kemiskinan": 8.98,
        "tpt": 4.6,
        "tpak": 64.87
      },
      "2025": {
        "pertumbuhan": 4.14,
        "pdrb_adhk": 21378.55,
        "pdrb_perkapita_adhk": 51454.0,
        "ipm_lf": 76.71,
        "kemiskinan": 8.42,
        "tpt": 4.21,
        "tpak": 73.4
      }
    }
  },
  "1224": {
    "nama_wilayah": "Nias Utara",
    "series": {
      "2016": {
        "pertumbuhan": 4.59,
        "pdrb_adhk": 2043.91,
        "pdrb_perkapita_adhk": 15139.0,
        "ipm_lf": 60.23,
        "kemiskinan": 30.92,
        "tpt": 2.78,
        "tpak": 70.56
      },
      "2017": {
        "pertumbuhan": 4.43,
        "pdrb_adhk": 2134.49,
        "pdrb_perkapita_adhk": 15684.0,
        "ipm_lf": 60.57,
        "kemiskinan": 29.06,
        "tpt": 2.67,
        "tpak": 73.65
      },
      "2018": {
        "pertumbuhan": 4.42,
        "pdrb_adhk": 2228.75,
        "pdrb_perkapita_adhk": 16268.0,
        "ipm_lf": 61.08,
        "kemiskinan": 26.56,
        "tpt": 2.4,
        "tpak": 79.85
      },
      "2019": {
        "pertumbuhan": 4.65,
        "pdrb_adhk": 2332.44,
        "pdrb_perkapita_adhk": 16883.0,
        "ipm_lf": 61.98,
        "kemiskinan": 24.99,
        "tpt": 3.06,
        "tpak": 75.71
      },
      "2020": {
        "pertumbuhan": 1.58,
        "pdrb_adhk": 2369.36,
        "pdrb_perkapita_adhk": 16142.68,
        "ipm_lf": 63.17,
        "kemiskinan": 25.07,
        "tpt": 4.54,
        "tpak": 73.71
      },
      "2021": {
        "pertumbuhan": 2.02,
        "pdrb_adhk": 2417.2,
        "pdrb_perkapita_adhk": 16095.97,
        "ipm_lf": 63.63,
        "kemiskinan": 25.66,
        "tpt": 3.0,
        "tpak": 74.27
      },
      "2022": {
        "pertumbuhan": 3.03,
        "pdrb_adhk": 2490.49,
        "pdrb_perkapita_adhk": 16275.35,
        "ipm_lf": 64.55,
        "kemiskinan": 23.4,
        "tpt": 2.59,
        "tpak": 77.75
      },
      "2023": {
        "pertumbuhan": 3.79,
        "pdrb_adhk": 2584.78,
        "pdrb_perkapita_adhk": 16582.6,
        "ipm_lf": 65.44,
        "kemiskinan": 21.79,
        "tpt": 2.57,
        "tpak": 81.27
      },
      "2024": {
        "pertumbuhan": 3.64,
        "pdrb_adhk": 2678.92,
        "pdrb_perkapita_adhk": 16882.93,
        "ipm_lf": 66.42,
        "kemiskinan": 21.5,
        "tpt": 2.82,
        "tpak": 79.7
      },
      "2025": {
        "pertumbuhan": 3.4,
        "pdrb_adhk": 2769.93,
        "pdrb_perkapita_adhk": 17157.0,
        "ipm_lf": 67.38,
        "kemiskinan": 20.79,
        "tpt": 2.4,
        "tpak": 78.91
      }
    }
  },
  "1225": {
    "nama_wilayah": "Nias Barat",
    "series": {
      "2016": {
        "pertumbuhan": 4.83,
        "pdrb_adhk": 1074.48,
        "pdrb_perkapita_adhk": 12598.0,
        "ipm_lf": 59.03,
        "kemiskinan": 28.36,
        "tpt": 1.28,
        "tpak": 80.39
      },
      "2017": {
        "pertumbuhan": 4.81,
        "pdrb_adhk": 1126.19,
        "pdrb_perkapita_adhk": 13126.0,
        "ipm_lf": 59.56,
        "kemiskinan": 27.23,
        "tpt": 1.23,
        "tpak": 83.91
      },
      "2018": {
        "pertumbuhan": 4.77,
        "pdrb_adhk": 1179.91,
        "pdrb_perkapita_adhk": 13689.0,
        "ipm_lf": 60.42,
        "kemiskinan": 26.72,
        "tpt": 1.29,
        "tpak": 90.86
      },
      "2019": {
        "pertumbuhan": 4.82,
        "pdrb_adhk": 1236.73,
        "pdrb_perkapita_adhk": 15102.0,
        "ipm_lf": 61.14,
        "kemiskinan": 25.51,
        "tpt": 1.65,
        "tpak": 82.11
      },
      "2020": {
        "pertumbuhan": 1.66,
        "pdrb_adhk": 1257.28,
        "pdrb_perkapita_adhk": 14000.41,
        "ipm_lf": 62.58,
        "kemiskinan": 25.69,
        "tpt": 1.71,
        "tpak": 51.83
      },
      "2021": {
        "pertumbuhan": 2.26,
        "pdrb_adhk": 1285.7,
        "pdrb_perkapita_adhk": 14063.35,
        "ipm_lf": 63.05,
        "kemiskinan": 26.42,
        "tpt": 0.74,
        "tpak": 82.08
      },
      "2022": {
        "pertumbuhan": 3.01,
        "pdrb_adhk": 1324.42,
        "pdrb_perkapita_adhk": 14181.1,
        "ipm_lf": 63.96,
        "kemiskinan": 24.75,
        "tpt": 0.53,
        "tpak": 84.63
      },
      "2023": {
        "pertumbuhan": 3.72,
        "pdrb_adhk": 1373.71,
        "pdrb_perkapita_adhk": 14409.44,
        "ipm_lf": 64.68,
        "kemiskinan": 22.81,
        "tpt": 0.8,
        "tpak": 81.08
      },
      "2024": {
        "pertumbuhan": 3.89,
        "pdrb_adhk": 1427.11,
        "pdrb_perkapita_adhk": 14674.52,
        "ipm_lf": 65.66,
        "kemiskinan": 22.68,
        "tpt": 1.0,
        "tpak": 81.18
      },
      "2025": {
        "pertumbuhan": 2.23,
        "pdrb_adhk": 1458.9,
        "pdrb_perkapita_adhk": 14718.0,
        "ipm_lf": 66.65,
        "kemiskinan": 22.47,
        "tpt": 0.97,
        "tpak": 82.6
      }
    }
  },
  "1271": {
    "nama_wilayah": "Sibolga",
    "series": {
      "2016": {
        "pertumbuhan": 5.15,
        "pdrb_adhk": 3063.07,
        "pdrb_perkapita_adhk": 35293.0,
        "ipm_lf": 72.0,
        "kemiskinan": 13.3,
        "tpt": 9.69,
        "tpak": 68.45
      },
      "2017": {
        "pertumbuhan": 5.27,
        "pdrb_adhk": 3224.58,
        "pdrb_perkapita_adhk": 37026.0,
        "ipm_lf": 72.28,
        "kemiskinan": 13.69,
        "tpt": 9.29,
        "tpak": 71.45
      },
      "2018": {
        "pertumbuhan": 5.25,
        "pdrb_adhk": 3393.91,
        "pdrb_perkapita_adhk": 38869.0,
        "ipm_lf": 72.65,
        "kemiskinan": 12.38,
        "tpt": 8.71,
        "tpak": 74.58
      },
      "2019": {
        "pertumbuhan": 5.2,
        "pdrb_adhk": 3570.33,
        "pdrb_perkapita_adhk": 40822.0,
        "ipm_lf": 73.41,
        "kemiskinan": 12.36,
        "tpt": 7.46,
        "tpak": 71.24
      },
      "2020": {
        "pertumbuhan": -1.36,
        "pdrb_adhk": 3521.72,
        "pdrb_perkapita_adhk": 39360.25,
        "ipm_lf": 75.56,
        "kemiskinan": 11.95,
        "tpt": 8.0,
        "tpak": 70.38
      },
      "2021": {
        "pertumbuhan": 2.1,
        "pdrb_adhk": 3595.7,
        "pdrb_perkapita_adhk": 39814.69,
        "ipm_lf": 75.87,
        "kemiskinan": 12.33,
        "tpt": 8.72,
        "tpak": 71.19
      },
      "2022": {
        "pertumbuhan": 4.15,
        "pdrb_adhk": 3745.07,
        "pdrb_perkapita_adhk": 41245.31,
        "ipm_lf": 76.69,
        "kemiskinan": 11.47,
        "tpt": 7.05,
        "tpak": 65.85
      },
      "2023": {
        "pertumbuhan": 4.2,
        "pdrb_adhk": 3902.42,
        "pdrb_perkapita_adhk": 42759.18,
        "ipm_lf": 77.07,
        "kemiskinan": 11.42,
        "tpt": 6.79,
        "tpak": 71.18
      },
      "2024": {
        "pertumbuhan": 3.92,
        "pdrb_adhk": 4055.3,
        "pdrb_perkapita_adhk": 44200.94,
        "ipm_lf": 77.52,
        "kemiskinan": 11.39,
        "tpt": 6.52,
        "tpak": 70.83
      },
      "2025": {
        "pertumbuhan": 3.03,
        "pdrb_adhk": 4178.0,
        "pdrb_perkapita_adhk": 45293.0,
        "ipm_lf": 78.11,
        "kemiskinan": 10.28,
        "tpt": 6.44,
        "tpak": 69.1
      }
    }
  },
  "1272": {
    "nama_wilayah": "Tanjung Balai",
    "series": {
      "2016": {
        "pertumbuhan": 5.76,
        "pdrb_adhk": 4904.54,
        "pdrb_perkapita_adhk": 29007.0,
        "ipm_lf": 67.09,
        "kemiskinan": 14.49,
        "tpt": 5.74,
        "tpak": 67.5
      },
      "2017": {
        "pertumbuhan": 5.51,
        "pdrb_adhk": 5174.85,
        "pdrb_perkapita_adhk": 30229.0,
        "ipm_lf": 67.41,
        "kemiskinan": 14.46,
        "tpt": 5.5,
        "tpak": 70.46
      },
      "2018": {
        "pertumbuhan": 5.77,
        "pdrb_adhk": 5473.63,
        "pdrb_perkapita_adhk": 31584.0,
        "ipm_lf": 68.0,
        "kemiskinan": 14.64,
        "tpt": 5.56,
        "tpak": 70.36
      },
      "2019": {
        "pertumbuhan": 5.79,
        "pdrb_adhk": 5790.37,
        "pdrb_perkapita_adhk": 32861.0,
        "ipm_lf": 68.51,
        "kemiskinan": 14.04,
        "tpt": 6.75,
        "tpak": 65.02
      },
      "2020": {
        "pertumbuhan": -0.47,
        "pdrb_adhk": 5763.21,
        "pdrb_perkapita_adhk": 32838.96,
        "ipm_lf": 73.48,
        "kemiskinan": 13.33,
        "tpt": 6.97,
        "tpak": 65.84
      },
      "2021": {
        "pertumbuhan": 2.35,
        "pdrb_adhk": 5898.81,
        "pdrb_perkapita_adhk": 33119.83,
        "ipm_lf": 73.78,
        "kemiskinan": 13.4,
        "tpt": 6.59,
        "tpak": 66.57
      },
      "2022": {
        "pertumbuhan": 3.94,
        "pdrb_adhk": 6131.04,
        "pdrb_perkapita_adhk": 33939.74,
        "ipm_lf": 74.73,
        "kemiskinan": 12.45,
        "tpt": 4.62,
        "tpak": 70.77
      },
      "2023": {
        "pertumbuhan": 4.86,
        "pdrb_adhk": 6428.77,
        "pdrb_perkapita_adhk": 35097.26,
        "ipm_lf": 75.42,
        "kemiskinan": 12.21,
        "tpt": 4.47,
        "tpak": 69.79
      },
      "2024": {
        "pertumbuhan": 4.91,
        "pdrb_adhk": 6744.35,
        "pdrb_perkapita_adhk": 36328.88,
        "ipm_lf": 75.95,
        "kemiskinan": 11.97,
        "tpt": 4.08,
        "tpak": 69.57
      },
      "2025": {
        "pertumbuhan": 4.76,
        "pdrb_adhk": 7065.41,
        "pdrb_perkapita_adhk": 37569.0,
        "ipm_lf": 76.7,
        "kemiskinan": 10.67,
        "tpt": 3.81,
        "tpak": 73.02
      }
    }
  },
  "1273": {
    "nama_wilayah": "Pematang Siantar",
    "series": {
      "2016": {
        "pertumbuhan": 4.86,
        "pdrb_adhk": 8380.77,
        "pdrb_perkapita_adhk": 33590.0,
        "ipm_lf": 76.9,
        "kemiskinan": 9.99,
        "tpt": 9.18,
        "tpak": 64.3
      },
      "2017": {
        "pertumbuhan": 4.41,
        "pdrb_adhk": 8750.15,
        "pdrb_perkapita_adhk": 34790.0,
        "ipm_lf": 77.54,
        "kemiskinan": 10.1,
        "tpt": 8.8,
        "tpak": 67.12
      },
      "2018": {
        "pertumbuhan": 4.8,
        "pdrb_adhk": 9170.19,
        "pdrb_perkapita_adhk": 36174.0,
        "ipm_lf": 77.88,
        "kemiskinan": 8.7,
        "tpt": 12.12,
        "tpak": 66.29
      },
      "2019": {
        "pertumbuhan": 4.82,
        "pdrb_adhk": 9611.74,
        "pdrb_perkapita_adhk": 37563.0,
        "ipm_lf": 78.57,
        "kemiskinan": 8.63,
        "tpt": 11.12,
        "tpak": 71.3
      },
      "2020": {
        "pertumbuhan": -1.89,
        "pdrb_adhk": 9430.04,
        "pdrb_perkapita_adhk": 35261.71,
        "ipm_lf": 78.75,
        "kemiskinan": 8.27,
        "tpt": 11.5,
        "tpak": 70.45
      },
      "2021": {
        "pertumbuhan": 1.25,
        "pdrb_adhk": 9547.7,
        "pdrb_perkapita_adhk": 35332.66,
        "ipm_lf": 79.17,
        "kemiskinan": 8.52,
        "tpt": 11.0,
        "tpak": 68.8
      },
      "2022": {
        "pertumbuhan": 3.47,
        "pdrb_adhk": 9878.87,
        "pdrb_perkapita_adhk": 36243.57,
        "ipm_lf": 79.71,
        "kemiskinan": 7.88,
        "tpt": 9.36,
        "tpak": 65.27
      },
      "2023": {
        "pertumbuhan": 4.22,
        "pdrb_adhk": 10295.84,
        "pdrb_perkapita_adhk": 37461.49,
        "ipm_lf": 80.46,
        "kemiskinan": 7.24,
        "tpt": 8.62,
        "tpak": 70.96
      },
      "2024": {
        "pertumbuhan": 4.61,
        "pdrb_adhk": 10769.97,
        "pdrb_perkapita_adhk": 38873.19,
        "ipm_lf": 81.17,
        "kemiskinan": 7.2,
        "tpt": 8.0,
        "tpak": 71.82
      },
      "2025": {
        "pertumbuhan": 4.09,
        "pdrb_adhk": 11210.47,
        "pdrb_perkapita_adhk": 40152.0,
        "ipm_lf": 81.71,
        "kemiskinan": 6.24,
        "tpt": 7.74,
        "tpak": 73.73
      }
    }
  },
  "1274": {
    "nama_wilayah": "Tebing Tinggi",
    "series": {
      "2016": {
        "pertumbuhan": 5.11,
        "pdrb_adhk": 3400.75,
        "pdrb_perkapita_adhk": 21402.0,
        "ipm_lf": 73.58,
        "kemiskinan": 11.7,
        "tpt": 10.15,
        "tpak": 60.69
      },
      "2017": {
        "pertumbuhan": 5.14,
        "pdrb_adhk": 3575.51,
        "pdrb_perkapita_adhk": 22252.0,
        "ipm_lf": 73.9,
        "kemiskinan": 11.9,
        "tpt": 9.73,
        "tpak": 63.35
      },
      "2018": {
        "pertumbuhan": 5.17,
        "pdrb_adhk": 3760.5,
        "pdrb_perkapita_adhk": 23130.0,
        "ipm_lf": 74.5,
        "kemiskinan": 10.27,
        "tpt": 7.29,
        "tpak": 68.67
      },
      "2019": {
        "pertumbuhan": 5.15,
        "pdrb_adhk": 3954.03,
        "pdrb_perkapita_adhk": 23925.0,
        "ipm_lf": 75.08,
        "kemiskinan": 9.94,
        "tpt": 8.6,
        "tpak": 66.82
      },
      "2020": {
        "pertumbuhan": -0.7,
        "pdrb_adhk": 3926.39,
        "pdrb_perkapita_adhk": 22810.1,
        "ipm_lf": 76.4,
        "kemiskinan": 9.85,
        "tpt": 9.98,
        "tpak": 69.27
      },
      "2021": {
        "pertumbuhan": 2.51,
        "pdrb_adhk": 4024.78,
        "pdrb_perkapita_adhk": 23054.98,
        "ipm_lf": 76.65,
        "kemiskinan": 10.3,
        "tpt": 8.37,
        "tpak": 67.19
      },
      "2022": {
        "pertumbuhan": 4.01,
        "pdrb_adhk": 4186.31,
        "pdrb_perkapita_adhk": 23681.7,
        "ipm_lf": 77.39,
        "kemiskinan": 9.59,
        "tpt": 6.39,
        "tpak": 77.26
      },
      "2023": {
        "pertumbuhan": 3.98,
        "pdrb_adhk": 4352.75,
        "pdrb_perkapita_adhk": 24328.72,
        "ipm_lf": 78.17,
        "kemiskinan": 9.49,
        "tpt": 6.24,
        "tpak": 65.7
      },
      "2024": {
        "pertumbuhan": 3.37,
        "pdrb_adhk": 4499.55,
        "pdrb_perkapita_adhk": 24862.56,
        "ipm_lf": 78.68,
        "kemiskinan": 8.79,
        "tpt": 6.18,
        "tpak": 66.48
      },
      "2025": {
        "pertumbuhan": 3.07,
        "pdrb_adhk": 4637.74,
        "pdrb_perkapita_adhk": 25347.0,
        "ipm_lf": 79.26,
        "kemiskinan": 8.74,
        "tpt": 5.99,
        "tpak": 71.77
      }
    }
  },
  "1275": {
    "nama_wilayah": "Medan",
    "series": {
      "2016": {
        "pertumbuhan": 6.27,
        "pdrb_adhk": 132062.86,
        "pdrb_perkapita_adhk": 59237.0,
        "ipm_lf": 79.34,
        "kemiskinan": 9.3,
        "tpt": 9.87,
        "tpak": 61.65
      },
      "2017": {
        "pertumbuhan": 5.81,
        "pdrb_adhk": 139739.34,
        "pdrb_perkapita_adhk": 62178.0,
        "ipm_lf": 79.98,
        "kemiskinan": 9.11,
        "tpt": 9.46,
        "tpak": 64.35
      },
      "2018": {
        "pertumbuhan": 5.92,
        "pdrb_adhk": 148007.14,
        "pdrb_perkapita_adhk": 65370.0,
        "ipm_lf": 80.65,
        "kemiskinan": 8.25,
        "tpt": 8.23,
        "tpak": 66.22
      },
      "2019": {
        "pertumbuhan": 5.93,
        "pdrb_adhk": 156780.58,
        "pdrb_perkapita_adhk": 68576.0,
        "ipm_lf": 80.97,
        "kemiskinan": 8.08,
        "tpt": 8.5,
        "tpak": 65.16
      },
      "2020": {
        "pertumbuhan": -1.98,
        "pdrb_adhk": 153669.95,
        "pdrb_perkapita_adhk": 63321.37,
        "ipm_lf": 81.31,
        "kemiskinan": 8.01,
        "tpt": 10.74,
        "tpak": 63.62
      },
      "2021": {
        "pertumbuhan": 2.62,
        "pdrb_adhk": 157689.37,
        "pdrb_perkapita_adhk": 64385.21,
        "ipm_lf": 81.58,
        "kemiskinan": 8.34,
        "tpt": 10.81,
        "tpak": 62.16
      },
      "2022": {
        "pertumbuhan": 4.71,
        "pdrb_adhk": 165120.01,
        "pdrb_perkapita_adhk": 67069.36,
        "ipm_lf": 82.13,
        "kemiskinan": 8.07,
        "tpt": 8.89,
        "tpak": 62.23
      },
      "2023": {
        "pertumbuhan": 5.04,
        "pdrb_adhk": 173445.69,
        "pdrb_perkapita_adhk": 70102.69,
        "ipm_lf": 82.61,
        "kemiskinan": 8.0,
        "tpt": 8.67,
        "tpak": 64.67
      },
      "2024": {
        "pertumbuhan": 5.07,
        "pdrb_adhk": 182242.59,
        "pdrb_perkapita_adhk": 73299.21,
        "ipm_lf": 83.23,
        "kemiskinan": 7.94,
        "tpt": 8.13,
        "tpak": 66.44
      },
      "2025": {
        "pertumbuhan": 5.1,
        "pdrb_adhk": 191540.51,
        "pdrb_perkapita_adhk": 76669.0,
        "ipm_lf": 83.74,
        "kemiskinan": 7.25,
        "tpt": 7.99,
        "tpak": 65.66
      }
    }
  },
  "1276": {
    "nama_wilayah": "Binjai",
    "series": {
      "2016": {
        "pertumbuhan": 5.54,
        "pdrb_adhk": 6935.55,
        "pdrb_perkapita_adhk": 25888.0,
        "ipm_lf": 74.11,
        "kemiskinan": 6.67,
        "tpt": 6.21,
        "tpak": 59.43
      },
      "2017": {
        "pertumbuhan": 5.39,
        "pdrb_adhk": 7309.57,
        "pdrb_perkapita_adhk": 26980.0,
        "ipm_lf": 74.65,
        "kemiskinan": 6.75,
        "tpt": 5.95,
        "tpak": 62.03
      },
      "2018": {
        "pertumbuhan": 5.46,
        "pdrb_adhk": 7708.59,
        "pdrb_perkapita_adhk": 28145.0,
        "ipm_lf": 75.21,
        "kemiskinan": 5.88,
        "tpt": 7.39,
        "tpak": 67.01
      },
      "2019": {
        "pertumbuhan": 5.51,
        "pdrb_adhk": 8133.54,
        "pdrb_perkapita_adhk": 29237.0,
        "ipm_lf": 75.89,
        "kemiskinan": 5.66,
        "tpt": 6.09,
        "tpak": 67.02
      },
      "2020": {
        "pertumbuhan": -1.83,
        "pdrb_adhk": 7984.46,
        "pdrb_perkapita_adhk": 27468.2,
        "ipm_lf": 76.45,
        "kemiskinan": 5.71,
        "tpt": 8.67,
        "tpak": 65.14
      },
      "2021": {
        "pertumbuhan": 2.23,
        "pdrb_adhk": 8162.78,
        "pdrb_perkapita_adhk": 27659.83,
        "ipm_lf": 76.57,
        "kemiskinan": 5.81,
        "tpt": 7.86,
        "tpak": 62.77
      },
      "2022": {
        "pertumbuhan": 4.18,
        "pdrb_adhk": 8503.58,
        "pdrb_perkapita_adhk": 28416.87,
        "ipm_lf": 77.5,
        "kemiskinan": 5.1,
        "tpt": 6.36,
        "tpak": 58.61
      },
      "2023": {
        "pertumbuhan": 4.75,
        "pdrb_adhk": 8907.14,
        "pdrb_perkapita_adhk": 29370.13,
        "ipm_lf": 78.11,
        "kemiskinan": 4.79,
        "tpt": 6.1,
        "tpak": 62.79
      },
      "2024": {
        "pertumbuhan": 4.66,
        "pdrb_adhk": 9322.08,
        "pdrb_perkapita_adhk": 30348.27,
        "ipm_lf": 78.67,
        "kemiskinan": 4.75,
        "tpt": 5.44,
        "tpak": 64.22
      },
      "2025": {
        "pertumbuhan": 4.5,
        "pdrb_adhk": 9741.6,
        "pdrb_perkapita_adhk": 31330.0,
        "ipm_lf": 79.2,
        "kemiskinan": 4.71,
        "tpt": 5.37,
        "tpak": 64.86
      }
    }
  },
  "1277": {
    "nama_wilayah": "Padangsidimpuan",
    "series": {
      "2016": {
        "pertumbuhan": 5.29,
        "pdrb_adhk": 3636.87,
        "pdrb_perkapita_adhk": 17081.0,
        "ipm_lf": 73.42,
        "kemiskinan": 8.32,
        "tpt": 3.94,
        "tpak": 67.89
      },
      "2017": {
        "pertumbuhan": 5.32,
        "pdrb_adhk": 3830.32,
        "pdrb_perkapita_adhk": 17732.0,
        "ipm_lf": 73.81,
        "kemiskinan": 8.25,
        "tpt": 3.78,
        "tpak": 70.86
      },
      "2018": {
        "pertumbuhan": 5.45,
        "pdrb_adhk": 4038.93,
        "pdrb_perkapita_adhk": 18452.0,
        "ipm_lf": 74.38,
        "kemiskinan": 7.69,
        "tpt": 5.19,
        "tpak": 72.76
      },
      "2019": {
        "pertumbuhan": 5.51,
        "pdrb_adhk": 4261.32,
        "pdrb_perkapita_adhk": 19041.0,
        "ipm_lf": 75.06,
        "kemiskinan": 7.26,
        "tpt": 4.34,
        "tpak": 73.16
      },
      "2020": {
        "pertumbuhan": -0.73,
        "pdrb_adhk": 4230.41,
        "pdrb_perkapita_adhk": 18864.13,
        "ipm_lf": 76.93,
        "kemiskinan": 7.4,
        "tpt": 7.45,
        "tpak": 73.24
      },
      "2021": {
        "pertumbuhan": 2.75,
        "pdrb_adhk": 4346.78,
        "pdrb_perkapita_adhk": 19035.26,
        "ipm_lf": 77.19,
        "kemiskinan": 7.53,
        "tpt": 7.18,
        "tpak": 68.69
      },
      "2022": {
        "pertumbuhan": 4.77,
        "pdrb_adhk": 4554.02,
        "pdrb_perkapita_adhk": 19604.23,
        "ipm_lf": 77.73,
        "kemiskinan": 6.89,
        "tpt": 7.76,
        "tpak": 64.41
      },
      "2023": {
        "pertumbuhan": 5.09,
        "pdrb_adhk": 4785.66,
        "pdrb_perkapita_adhk": 20259.58,
        "ipm_lf": 78.1,
        "kemiskinan": 6.85,
        "tpt": 7.57,
        "tpak": 68.9
      },
      "2024": {
        "pertumbuhan": 5.01,
        "pdrb_adhk": 5025.22,
        "pdrb_perkapita_adhk": 20932.57,
        "ipm_lf": 78.61,
        "kemiskinan": 6.23,
        "tpt": 7.17,
        "tpak": 68.53
      },
      "2025": {
        "pertumbuhan": 4.82,
        "pdrb_adhk": 5267.67,
        "pdrb_perkapita_adhk": 21603.0,
        "ipm_lf": 79.19,
        "kemiskinan": 5.61,
        "tpt": 7.0,
        "tpak": 69.78
      }
    }
  },
  "1278": {
    "nama_wilayah": "Gunungsitoli",
    "series": {
      "2016": {
        "pertumbuhan": 6.03,
        "pdrb_adhk": 2876.34,
        "pdrb_perkapita_adhk": 20890.0,
        "ipm_lf": 66.85,
        "kemiskinan": 23.43,
        "tpt": 6.26,
        "tpak": 67.62
      },
      "2017": {
        "pertumbuhan": 6.01,
        "pdrb_adhk": 3049.12,
        "pdrb_perkapita_adhk": 21892.0,
        "ipm_lf": 67.68,
        "kemiskinan": 21.66,
        "tpt": 6.0,
        "tpak": 70.58
      },
      "2018": {
        "pertumbuhan": 6.03,
        "pdrb_adhk": 3232.97,
        "pdrb_perkapita_adhk": 22941.0,
        "ipm_lf": 68.33,
        "kemiskinan": 18.44,
        "tpt": 5.99,
        "tpak": 68.32
      },
      "2019": {
        "pertumbuhan": 6.05,
        "pdrb_adhk": 3428.45,
        "pdrb_perkapita_adhk": 23944.0,
        "ipm_lf": 69.3,
        "kemiskinan": 16.23,
        "tpt": 5.58,
        "tpak": 71.67
      },
      "2020": {
        "pertumbuhan": 0.38,
        "pdrb_adhk": 3441.65,
        "pdrb_perkapita_adhk": 25344.25,
        "ipm_lf": 70.22,
        "kemiskinan": 16.41,
        "tpt": 5.94,
        "tpak": 62.82
      },
      "2021": {
        "pertumbuhan": 2.25,
        "pdrb_adhk": 3519.13,
        "pdrb_perkapita_adhk": 25496.68,
        "ipm_lf": 70.51,
        "kemiskinan": 16.45,
        "tpt": 4.8,
        "tpak": 62.95
      },
      "2022": {
        "pertumbuhan": 3.11,
        "pdrb_adhk": 3628.53,
        "pdrb_perkapita_adhk": 25830.23,
        "ipm_lf": 71.11,
        "kemiskinan": 14.81,
        "tpt": 3.65,
        "tpak": 66.11
      },
      "2023": {
        "pertumbuhan": 3.69,
        "pdrb_adhk": 3762.59,
        "pdrb_perkapita_adhk": 26332.06,
        "ipm_lf": 71.55,
        "kemiskinan": 14.78,
        "tpt": 3.67,
        "tpak": 67.77
      },
      "2024": {
        "pertumbuhan": 3.84,
        "pdrb_adhk": 3906.89,
        "pdrb_perkapita_adhk": 26900.87,
        "ipm_lf": 72.3,
        "kemiskinan": 14.72,
        "tpt": 3.3,
        "tpak": 71.12
      },
      "2025": {
        "pertumbuhan": 3.43,
        "pdrb_adhk": 4040.87,
        "pdrb_perkapita_adhk": 27393.0,
        "ipm_lf": 73.29,
        "kemiskinan": 13.85,
        "tpt": 3.29,
        "tpak": 71.14
      }
    }
  }
};

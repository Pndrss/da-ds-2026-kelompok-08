# Data Directory - DASI-DALIS

Direktori ini menyimpan data mentah BPS Sumatera Utara (`2016-2025`), hasil Data Cleaning terpisah (`data/cleaned/`), dan **1 CSV final** siap pakai hasil Data Processing (`data/processed/`).

## Struktur Direktori

```
data/
├── raw/
│   └── data_bps_sumut_2016_2025_long.csv    # Data mentah gabungan BPS (25.117 baris, format long)
├── cleaned/
│   ├── provinsi_sumut.csv                   # Hasil Cleaning Provinsi Sumut (10 baris: 2016-2025)
│   ├── kabupaten_kota.csv                   # Hasil Cleaning 33 Kabupaten/Kota (330 baris: 2016-2025)
│   └── sektor_lapangan_usaha.csv            # Hasil Cleaning 17 Sektor Lapangan Usaha (5.780 baris)
├── processed/
│   └── dataset_ekonomi_sumut_final.csv      # 1 CSV Final terintegrasi siap pakai (340 baris x 129 kolom, prediksi sebagai KOLOM)
└── README.md
```

---

## Ringkasan Dataset Final (`data/processed/dataset_ekonomi_sumut_final.csv`)

Pipeline `etl/process_dataset.py` menggabungkan 3 CSV bersih di `data/cleaned/` (Provinsi + Kabupaten/Kota + 17 Sektor Lapangan Usaha) mengikuti teori `W4S01`, `W5S01`, `K-Means`, & `Optimization` menjadi **tepat 1 file CSV final** (`340` baris x `129` kolom | `0` null):

- **Baris murni observasi aktual (`jenis_data = "Aktual"`)**: `34` wilayah (`1` Provinsi + `33` Kabupaten/Kota) x `10` tahun (`2016-2025`), **tidak ada baris kosong `tahun=2026`**.
- **Seluruh prediksi ditempatkan sebagai KOLOM**:
  - Prediksi berantai per tahun (*walk-forward causal* `tahun -> tahun + 1`): `tahun_target_prediksi`, `prediksi_ols_tahun_depan`, `prediksi_wma3_tahun_depan`, `prediksi_rata3_tahun_depan`, `prediksi_pertumbuhan_tahun_depan`, `selisih_prediksi_tahun_depan_pp`.
  - Proyeksi `2026`, klaster, & skor risiko per wilayah: `prediksi_pertumbuhan`, `prediksi_ols_2026`, `prediksi_wma3_2026`, `prediksi_rata3_2026`, `prediksi_pdrb_adhk_2026`, `skor_risiko`, `kategori_risiko`, `prediksi_risiko_ml`, `probabilitas_risiko_ml`, `klaster_ekonomi`, `kategori_klaster`.
- **Fitur olahan (`W4S01` & `W5S01`)**: agregat & 17 sektor PDRB (`a..rstu`), transformasi `log1p_*`, standardisasi `z_*`, normalisasi `minmax_*`, serta diskritisasi (`kategori_ipm_bps`, `kuartil_pdrb_adhk`).

---

## Sumber Data

- **Badan Pusat Statistik (BPS) Provinsi Sumatera Utara (`2016-2025`)**: `Tabel Excel resmi BPS`, `WebAPI SIMDASI`, `WebAPI dinamis`, `Publikasi BPS PDF`, `WebAPI tabel statis`.
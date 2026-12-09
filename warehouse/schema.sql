-- ==============================================================================
-- DASI-DALIS DATA WAREHOUSE SCHEMA (STAR SCHEMA FOR OLAP)
-- Provinsi Sumatera Utara Macroeconomic Analytics Warehouse
-- ==============================================================================

-- 1. DIMENSION TABLES

CREATE TABLE IF NOT EXISTS dim_wilayah (
    kode_wilayah INTEGER PRIMARY KEY,
    nama_wilayah VARCHAR(100) NOT NULL,
    tingkat_wilayah VARCHAR(50) NOT NULL, -- Kabupaten/Kota vs Provinsi
    zona_wilayah VARCHAR(50) -- Pantai Timur, Dataran Tinggi, Pantai Barat, Kepulauan Nias
);

CREATE TABLE IF NOT EXISTS dim_waktu (
    tahun INTEGER PRIMARY KEY,
    periode_label VARCHAR(50),
    fase_pemulihan VARCHAR(50) -- Pemulihan Awal (2021-2022), Ekspansi (2023-2025), Proyeksi (2026)
);

CREATE TABLE IF NOT EXISTS dim_indikator (
    kode_indikator VARCHAR(50) PRIMARY KEY,
    nama_indikator VARCHAR(100) NOT NULL,
    satuan VARCHAR(20) NOT NULL,
    arah_baik VARCHAR(10) NOT NULL, -- naik vs turun
    kategori_pilar VARCHAR(50) NOT NULL -- Pertumbuhan, Kesejahteraan, Ketenagakerjaan
);

-- 2. FACT TABLES

CREATE TABLE IF NOT EXISTS fact_ekonomi_wilayah (
    id_fact INTEGER PRIMARY KEY AUTOINCREMENT,
    kode_wilayah INTEGER NOT NULL,
    tahun INTEGER NOT NULL,
    jenis_data VARCHAR(20) NOT NULL, -- Aktual vs Prediksi
    pertumbuhan REAL,
    pdrb_adhk REAL,
    pdrb_perkapita_adhk REAL,
    ipm_lf REAL,
    kemiskinan REAL,
    tpt REAL,
    tpak REAL,
    arah_pertumbuhan VARCHAR(50),
    FOREIGN KEY (kode_wilayah) REFERENCES dim_wilayah(kode_wilayah),
    FOREIGN KEY (tahun) REFERENCES dim_waktu(tahun)
);

CREATE TABLE IF NOT EXISTS fact_klaster_prioritas (
    id_klaster INTEGER PRIMARY KEY AUTOINCREMENT,
    kode_wilayah INTEGER NOT NULL,
    tahun INTEGER NOT NULL,
    cluster_id INTEGER NOT NULL,
    kategori_cluster VARCHAR(50) NOT NULL, -- Tinggi, Menengah, Rendah / Berisiko
    jumlah_perlu_perbaikan INTEGER,
    jumlah_kritis INTEGER,
    jumlah_sudah_baik INTEGER,
    skor_urgensi REAL,
    FOREIGN KEY (kode_wilayah) REFERENCES dim_wilayah(kode_wilayah),
    FOREIGN KEY (tahun) REFERENCES dim_waktu(tahun)
);

-- 3. INDEXES FOR OLAP QUERY OPTIMIZATION
CREATE INDEX IF NOT EXISTS idx_fact_wilayah ON fact_ekonomi_wilayah(kode_wilayah);
CREATE INDEX IF NOT EXISTS idx_fact_tahun ON fact_ekonomi_wilayah(tahun);
CREATE INDEX IF NOT EXISTS idx_fact_jenis ON fact_ekonomi_wilayah(jenis_data);
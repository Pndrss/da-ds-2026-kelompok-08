-- ==============================================================================
-- DASI-DALIS POSTGRESQL DATA WAREHOUSE & OPERATIONAL SCHEMA
-- Provinsi Sumatera Utara Macroeconomic Analytics Warehouse
-- Compatible with PostgreSQL 14 / 15 / 16 / 17 / 18+ & pgAdmin 4
-- ==============================================================================

-- 1. DIMENSION TABLES (STAR SCHEMA)

CREATE TABLE IF NOT EXISTS dim_wilayah (
    kode_wilayah INT PRIMARY KEY,
    nama_wilayah VARCHAR(100) NOT NULL,
    tingkat_wilayah VARCHAR(50) NOT NULL,
    zona_wilayah VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS dim_waktu (
    tahun INT PRIMARY KEY,
    periode_label VARCHAR(50),
    fase_pemulihan VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS dim_indikator (
    kode_indikator VARCHAR(50) PRIMARY KEY,
    nama_indikator VARCHAR(100) NOT NULL,
    satuan VARCHAR(50) NOT NULL,
    arah_baik VARCHAR(20) NOT NULL,
    kategori_pilar VARCHAR(50) NOT NULL
);

-- 2. FACT TABLES (STAR SCHEMA)

CREATE TABLE IF NOT EXISTS fact_ekonomi_wilayah (
    id_fact SERIAL PRIMARY KEY,
    kode_wilayah INT NOT NULL REFERENCES dim_wilayah(kode_wilayah) ON DELETE CASCADE,
    tahun INT NOT NULL REFERENCES dim_waktu(tahun) ON DELETE CASCADE,
    jenis_data VARCHAR(20) NOT NULL,
    pertumbuhan DOUBLE PRECISION,
    pdrb_adhk DOUBLE PRECISION,
    pdrb_perkapita_adhk DOUBLE PRECISION,
    ipm_lf DOUBLE PRECISION,
    kemiskinan DOUBLE PRECISION,
    tpt DOUBLE PRECISION,
    tpak DOUBLE PRECISION,
    arah_pertumbuhan VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_fact_wilayah_tahun_jenis UNIQUE (kode_wilayah, tahun, jenis_data)
);

CREATE TABLE IF NOT EXISTS fact_klaster_prioritas (
    id_klaster SERIAL PRIMARY KEY,
    kode_wilayah INT NOT NULL REFERENCES dim_wilayah(kode_wilayah) ON DELETE CASCADE,
    tahun INT NOT NULL REFERENCES dim_waktu(tahun) ON DELETE CASCADE,
    cluster_id INT NOT NULL,
    kategori_cluster VARCHAR(50) NOT NULL,
    jumlah_perlu_perbaikan INT DEFAULT 0,
    jumlah_kritis INT DEFAULT 0,
    jumlah_sudah_baik INT DEFAULT 0,
    skor_urgensi DOUBLE PRECISION DEFAULT 0.0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_klaster_wilayah_tahun UNIQUE (kode_wilayah, tahun)
);

-- 3. OPERATIONAL / BACKEND TABLES (Used by Go API Gateway)

CREATE TABLE IF NOT EXISTS economic_records (
    id SERIAL PRIMARY KEY,
    kabupaten_kota VARCHAR(100) NOT NULL,
    tahun INT NOT NULL,
    pdrb_milyar DOUBLE PRECISION DEFAULT 0.0,
    ipm DOUBLE PRECISION DEFAULT 0.0,
    tingkat_kemiskinan_persen DOUBLE PRECISION DEFAULT 0.0,
    tingkat_pengangguran_persen DOUBLE PRECISION DEFAULT 0.0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_economic_kabupaten_tahun UNIQUE(kabupaten_kota, tahun)
);

CREATE TABLE IF NOT EXISTS files (
    id SERIAL PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    path VARCHAR(500) NOT NULL,
    size_bytes BIGINT NOT NULL,
    extension VARCHAR(50) NOT NULL,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id SERIAL PRIMARY KEY,
    method VARCHAR(10) NOT NULL,
    path VARCHAR(255) NOT NULL,
    status_code INT NOT NULL,
    latency_ms BIGINT NOT NULL,
    client_ip VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. PERFORMANCE INDEXES

CREATE INDEX IF NOT EXISTS idx_fact_wilayah ON fact_ekonomi_wilayah(kode_wilayah);
CREATE INDEX IF NOT EXISTS idx_fact_tahun ON fact_ekonomi_wilayah(tahun);
CREATE INDEX IF NOT EXISTS idx_fact_jenis ON fact_ekonomi_wilayah(jenis_data);
CREATE INDEX IF NOT EXISTS idx_economic_kabupaten ON economic_records(kabupaten_kota);
CREATE INDEX IF NOT EXISTS idx_economic_tahun ON economic_records(tahun);
CREATE INDEX IF NOT EXISTS idx_audit_created_at ON audit_logs(created_at);

-- 5. OLAP ANALYTICAL VIEWS FOR PGADMIN 4

CREATE OR REPLACE VIEW v_ringkasan_per_zona AS
SELECT 
    w.zona_wilayah,
    f.tahun,
    COUNT(DISTINCT f.kode_wilayah) AS jumlah_kabupaten_kota,
    ROUND(AVG(f.pertumbuhan)::numeric, 2) AS rata_rata_pertumbuhan,
    ROUND(AVG(f.kemiskinan)::numeric, 2) AS rata_rata_kemiskinan,
    ROUND(AVG(f.ipm_lf)::numeric, 2) AS rata_rata_ipm,
    ROUND(AVG(f.tpt)::numeric, 2) AS rata_rata_tpt,
    ROUND(SUM(f.pdrb_adhk)::numeric, 2) AS total_pdrb_miliar
FROM fact_ekonomi_wilayah f
JOIN dim_wilayah w ON f.kode_wilayah = w.kode_wilayah
WHERE f.jenis_data = 'Aktual'
GROUP BY w.zona_wilayah, f.tahun
ORDER BY f.tahun DESC, rata_rata_pertumbuhan DESC;

CREATE OR REPLACE VIEW v_proyeksi_risiko_2026 AS
SELECT 
    w.kode_wilayah,
    w.nama_wilayah,
    w.zona_wilayah,
    f.pertumbuhan AS proyeksi_pertumbuhan_2026,
    f.kemiskinan AS estimasi_kemiskinan,
    f.ipm_lf AS estimasi_ipm,
    f.arah_pertumbuhan,
    CASE 
        WHEN f.pertumbuhan < 4.20 OR f.kemiskinan > 13.5 THEN 'Prioritas Tinggi (Berisiko Melambat)'
        ELSE 'Resilien / Stabil'
    END AS status_intervensi
FROM fact_ekonomi_wilayah f
JOIN dim_wilayah w ON f.kode_wilayah = w.kode_wilayah
WHERE f.tahun = 2026
ORDER BY f.pertumbuhan ASC;
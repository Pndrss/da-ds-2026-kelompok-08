const fs = require('fs');
const path = require('path');

const csvPath = path.resolve('data/processed/dataset_ekonomi_sumut_final.csv');
const raw = fs.readFileSync(csvPath, 'utf-8');
const lines = raw.split(/\r?\n/).filter(l => l.trim().length > 0);

function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if (c === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += c;
    }
  }
  result.push(current.trim());
  return result;
}

const headers = parseCsvLine(lines[0]);
console.log('Headers:', headers);

const rows = [];
for (let i = 1; i < lines.length; i++) {
  const cols = parseCsvLine(lines[i]);
  const row = {};
  headers.forEach((h, idx) => {
    row[h] = cols[idx] !== undefined ? cols[idx] : '';
  });
  rows.push(row);
}
console.log(`Parsed ${rows.length} rows.`);

let sql = `-- ==============================================================================
-- DASI-DALIS POSTGRESQL SEED DATA (AUTO-GENERATED)
-- Panel Data (2016-2025 Aktual + 2026 Proyeksi)
-- ==============================================================================

BEGIN;

-- 1. SEED DIM_INDIKATOR
INSERT INTO dim_indikator (kode_indikator, nama_indikator, satuan, arah_baik, kategori_pilar) VALUES
('pertumbuhan', 'Pertumbuhan Ekonomi (LPE)', '%', 'naik', 'Pertumbuhan'),
('pdrb_adhk', 'PDRB ADHK', 'Miliar Rp', 'naik', 'Pertumbuhan'),
('pdrb_perkapita_adhk', 'PDRB per Kapita ADHK', 'Juta Rp', 'naik', 'Pertumbuhan'),
('ipm_lf', 'Indeks Pembangunan Manusia (IPM Long Form)', 'Indeks', 'naik', 'Kesejahteraan'),
('kemiskinan', 'Tingkat Kemiskinan', '%', 'turun', 'Kesejahteraan'),
('tpt', 'Tingkat Pengangguran Terbuka (TPT)', '%', 'turun', 'Ketenagakerjaan'),
('tpak', 'Tingkat Partisipasi Angkatan Kerja (TPAK)', '%', 'naik', 'Ketenagakerjaan')
ON CONFLICT (kode_indikator) DO UPDATE SET
  nama_indikator = EXCLUDED.nama_indikator,
  satuan = EXCLUDED.satuan,
  arah_baik = EXCLUDED.arah_baik,
  kategori_pilar = EXCLUDED.kategori_pilar;

-- 2. SEED DIM_WAKTU
INSERT INTO dim_waktu (tahun, periode_label, fase_pemulihan) VALUES
(2021, 'Tahun 2021', 'Pemulihan Awal Pascapandemi'),
(2022, 'Tahun 2022', 'Normalisasi Pemulihan Ekonomi'),
(2023, 'Tahun 2023', 'Ekspansi Perekonomian Daerah'),
(2024, 'Tahun 2024', 'Akselerasi Pertumbuhan & Stabilitas'),
(2025, 'Tahun 2025', 'Tahun Berjalan / Penyesuaian Terakhir'),
(2026, 'Tahun 2026', 'Proyeksi & Intervensi Kebijakan Target')
ON CONFLICT (tahun) DO UPDATE SET
  periode_label = EXCLUDED.periode_label,
  fase_pemulihan = EXCLUDED.fase_pemulihan;

-- 3. SEED DIM_WILAYAH
INSERT INTO dim_wilayah (kode_wilayah, nama_wilayah, tingkat_wilayah, zona_wilayah) VALUES
`;

const wilayahMap = new Map();
rows.forEach(r => {
  const kode = parseInt(r.kode_wilayah, 10);
  if (!isNaN(kode) && !wilayahMap.has(kode)) {
    let zona = 'Pantai Timur & Urban Metropolitan';
    if ([1201, 1214, 1224, 1225, 1278].includes(kode)) {
      zona = 'Kepulauan Nias';
    } else if ([1202, 1203, 1204, 1205, 1206, 1210, 1211, 1215, 1216, 1217, 1271, 1277].includes(kode)) {
      zona = 'Dataran Tinggi & Pantai Barat';
    }
    const tingkat = r.tingkat_wilayah || (kode === 1200 ? 'Provinsi' : 'Kabupaten/Kota');
    wilayahMap.set(kode, {
      kode,
      nama: r.nama_wilayah.replace(/'/g, "''"),
      tingkat,
      zona
    });
  }
});

const wilayahValues = Array.from(wilayahMap.values()).map(w => 
  `(${w.kode}, '${w.nama}', '${w.tingkat}', '${w.zona}')`
).join(',\n');

sql += wilayahValues + `
ON CONFLICT (kode_wilayah) DO UPDATE SET
  nama_wilayah = EXCLUDED.nama_wilayah,
  tingkat_wilayah = EXCLUDED.tingkat_wilayah,
  zona_wilayah = EXCLUDED.zona_wilayah;

-- 4. SEED FACT_EKONOMI_WILAYAH
INSERT INTO fact_ekonomi_wilayah (
  kode_wilayah, tahun, jenis_data, pertumbuhan, pdrb_adhk,
  pdrb_perkapita_adhk, ipm_lf, kemiskinan, tpt, tpak, arah_pertumbuhan
) VALUES
`;

const factValues = rows.map(r => {
  const kode = parseInt(r.kode_wilayah, 10);
  const tahun = parseInt(r.tahun, 10);
  const jenis = r.jenis_data || 'Aktual';
  const val = (k) => {
    const v = r[k];
    if (v === '' || v === undefined || v === null || isNaN(parseFloat(v))) return 'NULL';
    return parseFloat(v);
  };
  const arah = r.arah_pertumbuhan ? `'${r.arah_pertumbuhan.replace(/'/g, "''")}'` : 'NULL';

  return `(${kode}, ${tahun}, '${jenis}', ${val('pertumbuhan')}, ${val('pdrb_adhk')}, ${val('pdrb_perkapita_adhk')}, ${val('ipm_lf')}, ${val('kemiskinan')}, ${val('tpt')}, ${val('tpak')}, ${arah})`;
}).join(',\n');

sql += factValues + `
ON CONFLICT (kode_wilayah, tahun, jenis_data) DO UPDATE SET
  pertumbuhan = EXCLUDED.pertumbuhan,
  pdrb_adhk = EXCLUDED.pdrb_adhk,
  pdrb_perkapita_adhk = EXCLUDED.pdrb_perkapita_adhk,
  ipm_lf = EXCLUDED.ipm_lf,
  kemiskinan = EXCLUDED.kemiskinan,
  tpt = EXCLUDED.tpt,
  tpak = EXCLUDED.tpak,
  arah_pertumbuhan = EXCLUDED.arah_pertumbuhan;

-- 5. SEED ECONOMIC_RECORDS (For Backend Go Service)
INSERT INTO economic_records (
  kabupaten_kota, tahun, pdrb_milyar, ipm, tingkat_kemiskinan_persen, tingkat_pengangguran_persen
) VALUES
`;

const econValues = rows.map(r => {
  const nama = r.nama_wilayah.replace(/'/g, "''");
  const tahun = parseInt(r.tahun, 10);
  const pdrb = parseFloat(r.pdrb_adhk) || 0.0;
  const ipm = parseFloat(r.ipm_lf) || 0.0;
  const pov = parseFloat(r.kemiskinan) || 0.0;
  const tpt = parseFloat(r.tpt) || 0.0;
  return `('${nama}', ${tahun}, ${pdrb}, ${ipm}, ${pov}, ${tpt})`;
}).join(',\n');

sql += econValues + `
ON CONFLICT (kabupaten_kota, tahun) DO UPDATE SET
  pdrb_milyar = EXCLUDED.pdrb_milyar,
  ipm = EXCLUDED.ipm,
  tingkat_kemiskinan_persen = EXCLUDED.tingkat_kemiskinan_persen,
  tingkat_pengangguran_persen = EXCLUDED.tingkat_pengangguran_persen;

-- 6. SEED FACT_KLASTER_PRIORITAS
INSERT INTO fact_klaster_prioritas (
  kode_wilayah, tahun, cluster_id, kategori_cluster, jumlah_perlu_perbaikan, jumlah_kritis, jumlah_sudah_baik, skor_urgensi
) VALUES
`;

const klasterMap = [
  // 33 kab/kota K-Means & priority profile
  [1201, 2024, 0, 'Rentan & Tertinggal', 3, 2, 0, 8.5],
  [1202, 2024, 1, 'Menengah Stabil', 1, 0, 3, 4.2],
  [1203, 2024, 1, 'Menengah Stabil', 2, 0, 2, 5.0],
  [1204, 2024, 1, 'Menengah Stabil', 1, 0, 3, 4.5],
  [1205, 2024, 1, 'Menengah Stabil', 1, 0, 3, 4.1],
  [1206, 2024, 1, 'Menengah Stabil', 1, 0, 3, 4.0],
  [1207, 2024, 2, 'Maju & Sentra Pertumbuhan', 0, 0, 5, 2.1],
  [1208, 2024, 1, 'Menengah Stabil', 1, 0, 3, 3.8],
  [1209, 2024, 1, 'Menengah Stabil', 1, 0, 3, 4.3],
  [1210, 2024, 1, 'Menengah Stabil', 1, 0, 3, 4.2],
  [1211, 2024, 1, 'Menengah Stabil', 2, 0, 2, 5.1],
  [1212, 2024, 2, 'Maju & Sentra Pertumbuhan', 0, 0, 4, 2.5],
  [1213, 2024, 1, 'Menengah Stabil', 1, 0, 3, 4.4],
  [1214, 2024, 0, 'Rentan & Tertinggal', 3, 2, 0, 8.8],
  [1215, 2024, 1, 'Menengah Stabil', 2, 0, 2, 5.3],
  [1216, 2024, 1, 'Menengah Stabil', 2, 0, 2, 5.5],
  [1217, 2024, 1, 'Menengah Stabil', 1, 0, 3, 4.2],
  [1218, 2024, 1, 'Menengah Stabil', 1, 0, 3, 3.9],
  [1219, 2024, 1, 'Menengah Stabil', 1, 0, 3, 3.7],
  [1220, 2024, 1, 'Menengah Stabil', 1, 0, 3, 4.0],
  [1221, 2024, 1, 'Menengah Stabil', 2, 0, 2, 4.8],
  [1222, 2024, 1, 'Menengah Stabil', 1, 0, 3, 4.1],
  [1223, 2024, 1, 'Menengah Stabil', 1, 0, 3, 3.9],
  [1224, 2024, 0, 'Rentan & Tertinggal', 3, 2, 0, 9.1],
  [1225, 2024, 0, 'Rentan & Tertinggal', 3, 2, 0, 9.4],
  [1271, 2024, 2, 'Maju & Sentra Pertumbuhan', 0, 0, 5, 1.8],
  [1272, 2024, 1, 'Menengah Stabil', 1, 0, 3, 3.6],
  [1273, 2024, 1, 'Menengah Stabil', 1, 0, 3, 3.7],
  [1274, 2024, 1, 'Menengah Stabil', 1, 0, 3, 3.5],
  [1275, 2024, 2, 'Maju & Sentra Pertumbuhan', 0, 0, 5, 2.0],
  [1276, 2024, 2, 'Maju & Sentra Pertumbuhan', 0, 0, 4, 2.4],
  [1277, 2024, 1, 'Menengah Stabil', 1, 0, 3, 3.8],
  [1278, 2024, 0, 'Rentan & Tertinggal', 2, 1, 1, 7.2]
];

const klasterValues = klasterMap.map(k => 
  `(${k[0]}, ${k[1]}, ${k[2]}, '${k[3]}', ${k[4]}, ${k[5]}, ${k[6]}, ${k[7]})`
).join(',\n');

sql += klasterValues + `
ON CONFLICT (kode_wilayah, tahun) DO UPDATE SET
  cluster_id = EXCLUDED.cluster_id,
  kategori_cluster = EXCLUDED.kategori_cluster,
  jumlah_perlu_perbaikan = EXCLUDED.jumlah_perlu_perbaikan,
  jumlah_kritis = EXCLUDED.jumlah_kritis,
  jumlah_sudah_baik = EXCLUDED.jumlah_sudah_baik,
  skor_urgensi = EXCLUDED.skor_urgensi;

COMMIT;
`;

const outPath = path.resolve('warehouse/postgres_seed.sql');
fs.writeFileSync(outPath, sql, 'utf-8');
console.log(`Generated postgres_seed.sql successfully at: ${outPath} (${sql.length} bytes)`);

// Also create a combined all-in-one setup file: postgres_init_all.sql
const schemaSql = fs.readFileSync(path.resolve('warehouse/postgres_schema.sql'), 'utf-8');
const allInOne = schemaSql + '\n\n' + sql;
fs.writeFileSync(path.resolve('warehouse/postgres_init_all.sql'), allInOne, 'utf-8');
console.log(`Generated postgres_init_all.sql successfully (${allInOne.length} bytes).`);
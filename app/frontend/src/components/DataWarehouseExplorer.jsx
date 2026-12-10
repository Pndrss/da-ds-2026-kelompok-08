import { useState } from 'react'
import {
  IconDatabase,
  IconServer,
  IconLayers,
  IconCheck,
  IconActivity,
  IconTable
} from './Icons'

export default function DataWarehouseExplorer() {
  const [activeSchemaTab, setActiveSchemaTab] = useState('star')
  const [selectedTable, setSelectedTable] = useState('fact')

  const schemaInfo = {
    fact: {
      name: 'fact_pertumbuhan_ekonomi',
      type: 'Fact Table (Pusat Skema)',
      grain: '1 baris per Wilayah per Tahun (34 Wilayah [1 Provinsi + 33 Kab/Kota] × 10 Tahun = 340 baris Aktual 2016–2025; prediksi 2026 disimpan sebagai kolom)',
      desc: 'Menyimpan 129 atribut ekonomi makro, struktur Primer/Sekunder/Tersier, 17 sektor lapangan usaha (A–RSTU), serta kolom proyeksi 2026 & klasifikasi risiko ML.',
      columns: [
        { name: 'fact_id', type: 'BIGSERIAL', key: 'PK', desc: 'Primary key surrogate fact' },
        { name: 'wilayah_id', type: 'INT', key: 'FK', desc: 'Foreign key ke dim_wilayah' },
        { name: 'waktu_id', type: 'INT', key: 'FK', desc: 'Foreign key ke dim_waktu' },
        { name: 'lpe_persen', type: 'NUMERIC(5,2)', key: 'Measure', desc: 'Laju Pertumbuhan Ekonomi tahunan (%)' },
        { name: 'pdrb_adhk', type: 'NUMERIC(15,2)', key: 'Measure', desc: 'PDRB Atas Dasar Harga Konstan (Miliar Rp)' },
        { name: 'pdrb_perkapita', type: 'NUMERIC(12,2)', key: 'Measure', desc: 'PDRB per kapita ADHK (Juta Rp)' },
        { name: 'ipm_indeks', type: 'NUMERIC(5,2)', key: 'Measure', desc: 'Indeks Pembangunan Manusia (LF SP2020)' },
        { name: 'kemiskinan_persen', type: 'NUMERIC(5,2)', key: 'Measure', desc: 'Persentase Penduduk Miskin (%)' },
        { name: 'tpt_persen', type: 'NUMERIC(5,2)', key: 'Measure', desc: 'Tingkat Pengangguran Terbuka (%)' },
        { name: 'tpak_persen', type: 'NUMERIC(5,2)', key: 'Measure', desc: 'Partisipasi Angkatan Kerja (%)' },
        { name: 'pengeluaran_perkapita', type: 'NUMERIC(12,2)', key: 'Measure', desc: 'Pengeluaran Riil per Kapita Disesuaikan' },
      ]
    },
    dim_wilayah: {
      name: 'dim_wilayah',
      type: 'Dimension Table',
      grain: '1 baris per entitas administratif wilayah (33 Kabupaten/Kota + 1 Provinsi)',
      desc: 'Dimensi konteks spasial geografis untuk analisis komparasi dan regional rollup.',
      columns: [
        { name: 'wilayah_id', type: 'SERIAL', key: 'PK', desc: 'Surrogate primary key' },
        { name: 'kode_wilayah', type: 'VARCHAR(10)', key: 'NK', desc: 'Kode BPS / Kemendagri (e.g. 1201, 1271)' },
        { name: 'nama_wilayah', type: 'VARCHAR(100)', key: 'Attr', desc: 'Nama resmi Kabupaten/Kota' },
        { name: 'tipe_wilayah', type: 'VARCHAR(20)', key: 'Attr', desc: 'Kabupaten atau Kota' },
        { name: 'klaster_geografis', type: 'VARCHAR(50)', key: 'Attr', desc: 'Pantai Timur, Pantai Barat, Dataran Tinggi, Kepulauan Nias' },
        { name: 'ibukota', type: 'VARCHAR(50)', key: 'Attr', desc: 'Pusat pemerintahan kabupaten/kota' },
      ]
    },
    dim_waktu: {
      name: 'dim_waktu',
      type: 'Dimension Table',
      grain: '1 baris per periode tahun observasi aktual (2016 s.d. 2025)',
      desc: 'Dimensi waktu observasi untuk mendukung drill-down, roll-up, dan time-series trend analysis.',
      columns: [
        { name: 'waktu_id', type: 'SERIAL', key: 'PK', desc: 'Surrogate primary key' },
        { name: 'tahun', type: 'INT', key: 'NK', desc: 'Tahun kalender (2016-2025)' },
        { name: 'dekade', type: 'VARCHAR(10)', key: 'Attr', desc: 'Dekade 2010-an atau 2020-an' },
        { name: 'periode_rpjmd', type: 'VARCHAR(30)', key: 'Attr', desc: 'Periode Perencanaan RPJMD Sumut' },
        { name: 'is_proyeksi', type: 'BOOLEAN', key: 'Attr', desc: 'Flag observasi aktual vs prediksi masa depan' },
      ]
    },
    dim_indikator: {
      name: 'dim_indikator',
      type: 'Dimension Table',
      grain: '1 baris per definisi indikator ekonomi makro',
      desc: 'Metadata kamus data indikator, ambang batas peringatan dini, dan arah perbaikan.',
      columns: [
        { name: 'indikator_id', type: 'SERIAL', key: 'PK', desc: 'Surrogate primary key' },
        { name: 'kode_indikator', type: 'VARCHAR(30)', key: 'NK', desc: 'Kode singkatan (e.g. lpe, kemiskinan, ipm)' },
        { name: 'nama_indikator', type: 'VARCHAR(100)', key: 'Attr', desc: 'Nama lengkap indikator' },
        { name: 'satuan', type: 'VARCHAR(20)', key: 'Attr', desc: 'Persen (%), Indeks, Rupiah' },
        { name: 'arah_ideal', type: 'VARCHAR(10)', key: 'Attr', desc: 'Naik (pertumbuhan, IPM) vs Turun (kemiskinan, TPT)' },
        { name: 'ambang_batas_kritis', type: 'NUMERIC(8,2)', key: 'Attr', desc: 'Threshold peringatan dini risiko' },
      ]
    }
  }

  const selectedTableData = schemaInfo[selectedTable]

  return (
    <div className="dw-container">
      {/* Theoretical Foundation Banner */}
      <div className="theory-card">
        <div className="theory-header">
          <div className="theory-icon">
            <IconDatabase size={22} color="var(--accent-blue)" />
          </div>
          <div>
            <h3 className="theory-title">Arsitektur Data Warehouse & Dimensional Modeling</h3>
            <p className="theory-subtitle">
              Desain Skema Bintang (Star Schema), Karakteristik OLAP, dan Pemisahan Database Operasional vs Warehouse Analitik
            </p>
          </div>
        </div>

        <div className="dw-characteristics-grid">
          <div className="dw-char-card">
            <div className="dw-char-tag">Karakteristik 1</div>
            <h4>Subject-Oriented</h4>
            <p>Data diorganisasi secara tematik seputar topik bisnis utama: <em>Pertumbuhan Ekonomi Regional Sumatera Utara</em>, bukan proses transaksional kasir harian.</p>
          </div>
          <div className="dw-char-card">
            <div className="dw-char-tag">Karakteristik 2</div>
            <h4>Integrated</h4>
            <p>Mengintegrasikan data multi-sumber BPS (PDRB, IPM, Kemiskinan, Tenaga Kerja) menjadi format terpadu dengan standardisasi kode wilayah.</p>
          </div>
          <div className="dw-char-card">
            <div className="dw-char-tag">Karakteristik 3</div>
            <h4>Time-Variant</h4>
            <p>Mempertahankan rentang historis (2016–2025) dan proyeksi 2026 untuk memungkinkan analisis tren, YoY, dan perbandingan antar tahun.</p>
          </div>
          <div className="dw-char-card">
            <div className="dw-char-tag">Karakteristik 4</div>
            <h4>Non-Volatile</h4>
            <p>Data analitik bersifat <em>read-only</em> pasca ETL, menjamin konsistensi agregasi dan audit tanpa risiko terhapus saat query berjalan.</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs for DW Views */}
      <div className="tabs-container">
        <button
          className={`tab-btn ${activeSchemaTab === 'star' ? 'active' : ''}`}
          onClick={() => setActiveSchemaTab('star')}
        >
          <IconLayers size={16} />
          <span>Star Schema Explorer</span>
        </button>
        <button
          className={`tab-btn ${activeSchemaTab === 'oltp_olap' ? 'active' : ''}`}
          onClick={() => setActiveSchemaTab('oltp_olap')}
        >
          <IconServer size={16} />
          <span>Komparasi OLTP vs OLAP</span>
        </button>
        <button
          className={`tab-btn ${activeSchemaTab === 'etl' ? 'active' : ''}`}
          onClick={() => setActiveSchemaTab('etl')}
        >
          <IconActivity size={16} />
          <span>Pipeline ETL & Audit Log</span>
        </button>
      </div>

      {/* TAB 1: STAR SCHEMA EXPLORER */}
      {activeSchemaTab === 'star' && (
        <div className="schema-view-grid">
          {/* Left: Interactive Schema Diagram */}
          <div className="schema-diagram-card">
            <h4 className="card-heading">Diagram Hubungan Skema Bintang (Star Schema)</h4>
            <p className="card-subheading">Pilih tabel untuk meninjau struktur atribut, surrogate key, dan grain level.</p>

            <div className="star-schema-visual">
              {/* Central Fact Box */}
              <div
                className={`schema-node fact-node ${selectedTable === 'fact' ? 'selected' : ''}`}
                onClick={() => setSelectedTable('fact')}
              >
                <div className="node-badge">FACT TABLE</div>
                <div className="node-title">fact_pertumbuhan_ekonomi</div>
                <div className="node-grain">Grain: 1 Wilayah × 1 Tahun</div>
                <div className="node-measures-count">7 Measures Kuatitatif</div>
              </div>

              {/* Connecting Lines & Dimension Nodes */}
              <div className="dim-nodes-cluster">
                <div
                  className={`schema-node dim-node ${selectedTable === 'dim_wilayah' ? 'selected' : ''}`}
                  onClick={() => setSelectedTable('dim_wilayah')}
                >
                  <div className="node-badge dim">DIMENSION</div>
                  <div className="node-title">dim_wilayah</div>
                  <div className="node-desc">33 Kab/Kota + 1 Prov</div>
                </div>

                <div
                  className={`schema-node dim-node ${selectedTable === 'dim_waktu' ? 'selected' : ''}`}
                  onClick={() => setSelectedTable('dim_waktu')}
                >
                  <div className="node-badge dim">DIMENSION</div>
                  <div className="node-title">dim_waktu</div>
                  <div className="node-desc">2016 - 2026 (Tahunan & Proyeksi)</div>
                </div>

                <div
                  className={`schema-node dim-node ${selectedTable === 'dim_indikator' ? 'selected' : ''}`}
                  onClick={() => setSelectedTable('dim_indikator')}
                >
                  <div className="node-badge dim">DIMENSION</div>
                  <div className="node-title">dim_indikator</div>
                  <div className="node-desc">Kamus & Ambang Batas</div>
                </div>
              </div>
            </div>

            <div className="grain-explanation-box">
              <span className="badge-blue">Definisi Grain Kimball:</span>
              <p>
                <strong>Grain</strong> adalah tingkat kedalaman atomik dari fakta yang dicatat. Pada data warehouse ini, grain yang ditetapkan adalah <em>tingkat tahunan per entitas kabupaten/kota</em>. Tingkat grain ini dipilih secara optimal untuk analisis disparitas regional dan perumusan kebijakan fiskal Pemprov Sumut.
              </p>
            </div>
          </div>

          {/* Right: Table Detail Inspector */}
          <div className="schema-detail-card">
            <div className="detail-header">
              <div>
                <span className="table-type-badge">{selectedTableData.type}</span>
                <h3 className="detail-table-name">{selectedTableData.name}</h3>
              </div>
              <span className="badge-amber">{selectedTableData.columns.length} Kolom</span>
            </div>

            <p className="detail-table-desc">{selectedTableData.desc}</p>
            <div className="grain-pill">
              <strong>Grain Level:</strong> {selectedTableData.grain}
            </div>

            <div className="table-scroll-container">
              <table className="modern-data-table">
                <thead>
                  <tr>
                    <th>Kolom</th>
                    <th>Tipe Data</th>
                    <th>Key Type</th>
                    <th>Deskripsi</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedTableData.columns.map((col, idx) => (
                    <tr key={idx}>
                      <td><code className="code-col">{col.name}</code></td>
                      <td><span className="data-type-pill">{col.type}</span></td>
                      <td>
                        <span className={`key-badge ${col.key.toLowerCase()}`}>
                          {col.key}
                        </span>
                      </td>
                      <td className="desc-cell">{col.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: OLTP VS OLAP COMPARISON */}
      {activeSchemaTab === 'oltp_olap' && (
        <div className="comparison-card">
          <h4 className="card-heading">Perbandingan Paradigma: Database Operasional (OLTP) vs Data Warehouse (OLAP)</h4>
          <p className="card-subheading">Karakteristik arsitektur pemrosesan transaksi harian versus sistem pendukung keputusan analitik</p>

          <div className="table-scroll-container">
            <table className="modern-data-table comparison-matrix">
              <thead>
                <tr>
                  <th>Aspek Arsitektur</th>
                  <th className="highlight-oltp">Database Operasional (OLTP)</th>
                  <th className="highlight-olap">Data Warehouse (OLAP) - Sistem Ini</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Tujuan Utama</strong></td>
                  <td>Menjalankan proses transaksi harian (CRUD cepat, pencatatan upload)</td>
                  <td>Mendukung analisis eksekutif, pembuatan keputusan, dan pemodelan ML</td>
                </tr>
                <tr>
                  <td><strong>Isi & Rentang Data</strong></td>
                  <td>Data snapshot terkini, satu modul aplikasi spesifik</td>
                  <td>Data historis multi-tahun (2016–2025) & kolom proyeksi 2026 terintegrasi (129 kolom)</td>
                </tr>
                <tr>
                  <td><strong>Struktur Skema</strong></td>
                  <td>Ternormalisasi tinggi (3NF) guna mencegah anomali insert/update</td>
                  <td>Dimensional (Star Schema: Fact & Dimensions) dioptimalkan untuk query baca cepat</td>
                </tr>
                <tr>
                  <td><strong>Pola Akses Query</strong></td>
                  <td>Banyak operasi kecil per baris tunggal (INSERT, UPDATE)</td>
                  <td>Sedikit kueri besar yang memindai dan mengagregasi ribuan baris metrik</td>
                </tr>
                <tr>
                  <td><strong>Frekuensi Update</strong></td>
                  <td>Terus-menerus dan real-time pada tabel transaksi</td>
                  <td>Berkala lewat proses ETL batch dengan logging audit yang immutable</td>
                </tr>
                <tr>
                  <td><strong>Implementasi Tabel</strong></td>
                  <td>Tabel transaksi operasional (files, audit_logs)</td>
                  <td>Tabel fakta dan dimensi (Star Schema)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ETL PIPELINE & AUDIT LOG */}
      {activeSchemaTab === 'etl' && (
        <div className="etl-flow-card">
          <h4 className="card-heading">Alur Kerja ETL (Extract, Transform, Load) & Jaminan Kualitas Data</h4>
          <p className="card-subheading">Tahapan pembersihan data, validasi nilai, dan penyimpanan ke skema bintang.</p>

          <div className="etl-stages-pipeline">
            <div className="etl-stage-box">
              <div className="stage-num">01</div>
              <h5>Ekstraksi Data</h5>
              <p>Pengumpulan data indikator dari publikasi BPS Sumatera Utara dalam format CSV dan tabular.</p>
              <div className="stage-check"><IconCheck size={14} color="#10b981" /> 340 Baris (129 Kolom) Terverifikasi</div>
            </div>

            <div className="etl-stage-box">
              <div className="stage-num">02</div>
              <h5>Pembersihan & Transformasi</h5>
              <p>Pengecekan nilai hilang (missing values), standardisasi nama wilayah, dan penyesuaian tipe data.</p>
              <div className="stage-check"><IconCheck size={14} color="#10b981" /> Data Lengkap & Konsisten</div>
            </div>

            <div className="etl-stage-box">
              <div className="stage-num">03</div>
              <h5>Penyimpanan Warehouse</h5>
              <p>Pengelompokan ke tabel dimensi dan tabel fakta di PostgreSQL menggunakan Star Schema.</p>
              <div className="stage-check"><IconCheck size={14} color="#10b981" /> Star Schema Siap Dianalisis</div>
            </div>
          </div>

          <div className="audit-summary-strip">
            <div className="audit-item">
              <span className="audit-label">Status Database Target:</span>
              <span className="badge-green">PostgreSQL 16 Operational</span>
            </div>
            <div className="audit-item">
              <span className="audit-label">Audit Log Security:</span>
              <span className="badge-blue">SHA-256 Immutability Active</span>
            </div>
            <div className="audit-item">
              <span className="audit-label">Connection Pool:</span>
              <span className="badge-amber">25 Max Open / 5 Idle Connections</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
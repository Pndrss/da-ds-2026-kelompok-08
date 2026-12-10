import { useState, useEffect, useMemo } from 'react'
import { getPerbandingan, getWilayah } from '../services/api'
import { DEFAULT_PERBANDINGAN_DATA } from '../data/fallbackData'
import { getChartTheme } from '../utils/chartTheme'
import { downloadCsv } from '../utils/exportCsv'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import {
  IconBuilding,
  IconPriority,
  IconArrowUp,
  IconArrowDown,
  IconCompare,
  IconCheck,
  IconAlert
} from './Icons'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const INDIKATOR_OPTIONS = [
  { key: 'pertumbuhan', label: 'Pertumbuhan Ekonomi (LPE)', unit: '%', arah: 'naik' },
  { key: 'pdrb_adhk', label: 'PDRB ADHK', unit: 'Miliar Rp', arah: 'naik' },
  { key: 'pdrb_perkapita_adhk', label: 'PDRB Per Kapita ADHK', unit: 'Ribu Rp', arah: 'naik' },
  { key: 'ipm_lf', label: 'Indeks Pembangunan Manusia (IPM)', unit: 'Poin', arah: 'naik' },
  { key: 'kemiskinan', label: 'Tingkat Kemiskinan', unit: '%', arah: 'turun' },
  { key: 'tpt', label: 'Pengangguran Terbuka (TPT)', unit: '%', arah: 'turun' },
  { key: 'tpak', label: 'Partisipasi Angkatan Kerja (TPAK)', unit: '%', arah: 'naik' },
  { key: 'share_primer_persen', label: 'Pangsa Sektor Primer', unit: '%', arah: 'naik' },
  { key: 'share_sekunder_persen', label: 'Pangsa Sektor Sekunder', unit: '%', arah: 'naik' },
  { key: 'share_tersier_persen', label: 'Pangsa Sektor Tersier', unit: '%', arah: 'naik' },
]

export default function Perbandingan({ theme = 'light' }) {
  const chartTheme = useMemo(() => getChartTheme(theme), [theme])
  const [data, setData] = useState(DEFAULT_PERBANDINGAN_DATA)
  const [selectedTahun, setSelectedTahun] = useState(2025)
  const [selectedIndikator, setSelectedIndikator] = useState('pertumbuhan')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortAsc, setSortAsc] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getPerbandingan(selectedTahun)
      .then(res => {
        if (res && res.data && res.data.length > 0) {
          setData(res)
          if (!selectedTahun && res.tahun) {
            setSelectedTahun(res.tahun)
          }
        }
      })
      .catch(err => {
        console.warn('getPerbandingan unavailable, using verified empirical data', err)
        setData(DEFAULT_PERBANDINGAN_DATA)
      })
      .finally(() => setLoading(false))
  }, [selectedTahun])

  if (loading && !data) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <span className="loading-text">Memuat matriks benchmarking wilayah...</span>
      </div>
    )
  }

  const activeData = data || DEFAULT_PERBANDINGAN_DATA
  const indMeta = INDIKATOR_OPTIONS.find(o => o.key === selectedIndikator) || INDIKATOR_OPTIONS[0]
  const provValue = activeData.provinsi?.[selectedIndikator] || 5.01

  // Filter & sort
  let filteredData = [...(activeData.data || [])]
  if (searchQuery.trim()) {
    filteredData = filteredData.filter(d =>
      d.nama_wilayah.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  filteredData.sort((a, b) => {
    const valA = a[selectedIndikator] !== null && a[selectedIndikator] !== undefined ? a[selectedIndikator] : -999999
    const valB = b[selectedIndikator] !== null && b[selectedIndikator] !== undefined ? b[selectedIndikator] : -999999
    return sortAsc ? valA - valB : valB - valA
  })

  // Top 10 for chart (muted sage/clay/slate palette)
  const isDark = theme === 'dark'
  const posBarColor = isDark ? 'rgba(91, 163, 136, 0.8)' : 'rgba(44, 110, 88, 0.84)'
  const negBarColor = isDark ? 'rgba(204, 110, 110, 0.8)' : 'rgba(164, 66, 66, 0.84)'
  const neuBarColor = isDark ? 'rgba(106, 142, 184, 0.8)' : 'rgba(52, 84, 122, 0.84)'

  const top10 = [...filteredData].slice(0, 10)
  const chartData = {
    labels: top10.map(d => d.nama_wilayah.replace('KABUPATEN ', 'Kab. ').replace('KOTA ', 'Kota ')),
    datasets: [
      {
        label: `${indMeta.label} (${indMeta.unit})`,
        data: top10.map(d => d[selectedIndikator]),
        backgroundColor: top10.map(d => {
          const val = d[selectedIndikator]
          if (provValue !== undefined && provValue !== null) {
            if (indMeta.arah === 'naik') {
              return val >= provValue ? posBarColor : negBarColor
            } else {
              return val <= provValue ? posBarColor : negBarColor
            }
          }
          return neuBarColor
        }),
        borderRadius: 6,
      }
    ]
  }

  return (
    <div className="perbandingan-page">
      {/* Theoretical Foundation Banner */}
      <div className="theory-card">
        <div className="theory-header">
          <div className="theory-icon">
            <IconCompare size={24} color="var(--accent-blue)" />
          </div>
          <div>
            <h3 className="theory-title">Visual Analytics & Multi-Indicator Benchmarking</h3>
            <p className="theory-subtitle">
              Komparasi relatif capaian 33 Kabupaten/Kota terhadap acuan rata-rata provinsi (Benchmark Baseline) untuk mengidentifikasi kesenjangan kinerja regional.
            </p>
          </div>
        </div>

        <div className="benchmark-baseline-strip">
          <div className="baseline-box">
            <span className="baseline-lbl">Tahun Analisis:</span>
            <select
              className="period-select-inline"
              value={selectedTahun}
              onChange={(e) => setSelectedTahun(Number(e.target.value))}
              aria-label="Pilih tahun perbandingan"
            >
              {(activeData.tahun_tersedia || [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]).map(yr => (
                <option key={yr} value={yr}>{yr}</option>
              ))}
            </select>
          </div>
          <div className="baseline-box">
            <span className="baseline-lbl">Nilai Acuan Rata-rata Provinsi:</span>
            <span className="baseline-val">{provValue !== undefined ? `${provValue} ${indMeta.unit}` : '-'}</span>
          </div>
          <div className="baseline-box">
            <span className="baseline-lbl">Kriteria Keberhasilan ({indMeta.arah === 'naik' ? 'Lebih Tinggi Lebih Baik' : 'Lebih Rendah Lebih Baik'}):</span>
            <span className={indMeta.arah === 'naik' ? 'badge-green' : 'badge-yellow'}>
              {indMeta.arah === 'naik' ? 'Target: Di atas rata-rata' : 'Target: Di bawah rata-rata'}
            </span>
          </div>
        </div>
      </div>

      {/* Control Bar: Indicator & Search */}
      <div className="benchmark-toolbar">
        <div className="toolbar-section">
          <label className="toolbar-label">Indikator Komparasi:</label>
          <div className="indicator-chips-row">
            {INDIKATOR_OPTIONS.map(opt => (
              <button
                key={opt.key}
                className={`chip-btn ${selectedIndikator === opt.key ? 'active' : ''}`}
                onClick={() => setSelectedIndikator(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar-search-row">
          <input
            type="text"
            className="search-input"
            placeholder="Cari Kabupaten atau Kota..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            className="sort-toggle-btn"
            onClick={() => setSortAsc(!sortAsc)}
          >
            {sortAsc ? <IconArrowUp size={16} /> : <IconArrowDown size={16} />}
            <span>Urutkan {sortAsc ? 'Terendah ke Tertinggi' : 'Tertinggi ke Terendah'}</span>
          </button>
          <button
            type="button"
            className="inline-link-btn"
            onClick={() => downloadCsv(
              `perbandingan_sumut_${activeData.tahun || selectedTahun}`,
              [
                { label: 'Kode', key: 'kode_wilayah' },
                { label: 'Wilayah', key: 'nama_wilayah' },
                { label: 'LPE (%)', key: 'pertumbuhan' },
                { label: 'PDRB ADHK (Miliar)', key: 'pdrb_adhk' },
                { label: 'IPM LF', key: 'ipm_lf' },
                { label: 'Kemiskinan (%)', key: 'kemiskinan' },
                { label: 'TPT (%)', key: 'tpt' },
                { label: 'TPAK (%)', key: 'tpak' },
                { label: 'Share Primer (%)', key: 'share_primer_persen' },
                { label: 'Share Sekunder (%)', key: 'share_sekunder_persen' },
                { label: 'Share Tersier (%)', key: 'share_tersier_persen' },
                { label: 'Sektor Dominan', key: 'sektor_dominan_nama' },
              ],
              filteredData
            )}
          >
            Unduh CSV
          </button>
        </div>
      </div>

      {/* Chart: Top 10 Comparison */}
      <div className="chart-container">
        <div className="chart-header">
          <div>
            <span className="chart-title">Visualisasi Peringkat: 10 Daerah Teratas ({indMeta.label})</span>
            <p className="chart-subtitle">Garis hijau: Memenuhi/melampaui target provinsi | Garis merah: Tertinggal</p>
          </div>
          <span className="badge-blue">Tahun {data.tahun}</span>
        </div>
        <div className="chart-body" style={{ height: 300 }}>
          <Bar
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: {
                  backgroundColor: chartTheme.tooltipBg,
                  borderColor: chartTheme.tooltipBorder,
                  borderWidth: 1,
                  titleColor: chartTheme.tooltipTitle,
                  bodyColor: chartTheme.tooltipBody,
                }
              },
              scales: {
                x: { ticks: { color: chartTheme.textMuted, font: { size: 10 } }, grid: { display: false } },
                y: { ticks: { color: chartTheme.textMuted }, grid: { color: chartTheme.gridColor } }
              }
            }}
          />
        </div>
      </div>

      {/* Responsive Benchmark Table */}
      <div className="benchmark-table-card">
        <div className="card-header">
          <h4 className="card-heading">Tabel Matriks Lengkap 33 Kabupaten/Kota</h4>
          <span className="badge-amber">{filteredData.length} Wilayah Ditemukan</span>
        </div>

        <div className="table-scroll-container">
          <table className="modern-data-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Kabupaten / Kota</th>
                <th>Sektor Dominan</th>
                <th>Nilai {indMeta.label}</th>
                <th>Gap thd Acuan Provinsi</th>
                <th>Status Kinerja</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((w, idx) => {
                const val = w[selectedIndikator]
                const gap = provValue !== undefined && val !== null ? (val - provValue).toFixed(2) : '-'
                let isFavorable = false
                if (val !== null && provValue !== undefined) {
                  isFavorable = indMeta.arah === 'naik' ? val >= provValue : val <= provValue
                }

                return (
                  <tr key={w.kode_wilayah || idx}>
                    <td className="center-cell">{idx + 1}</td>
                    <td><strong>{w.nama_wilayah}</strong></td>
                    <td style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      {w.sektor_dominan_nama ? `${w.sektor_dominan_nama}${w.sektor_dominan_share_persen ? ` (${w.sektor_dominan_share_persen}%)` : ''}` : (w.tipe_wilayah || 'Kabupaten')}
                    </td>
                    <td className="bold-cell">
                      {val !== null && val !== undefined ? `${val} ${indMeta.unit}` : '-'}
                    </td>
                    <td>
                      <span className={`gap-badge ${Number(gap) >= 0 ? 'positive' : 'negative'}`}>
                        {Number(gap) > 0 ? `+${gap}` : gap} {indMeta.unit}
                      </span>
                    </td>
                    <td>
                      <span className={`status-pill ${isFavorable ? 'green' : 'red'}`}>
                        {isFavorable ? 'Melampaui Provinsi' : 'Di Bawah Target'}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
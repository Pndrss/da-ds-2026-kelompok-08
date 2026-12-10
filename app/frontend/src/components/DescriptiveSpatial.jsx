import { useState, useEffect } from 'react'
import { getTren, getWilayah, getOverview } from '../services/api'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'
import {
  IconTrend,
  IconBuilding,
  IconAlert,
  IconCheck,
  IconLayers,
  IconSparkles
} from './Icons'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const INDIKATOR_OPTS = [
  { key: 'pertumbuhan', label: 'Pertumbuhan Ekonomi (LPE)', unit: '%', type: 'growth' },
  { key: 'kemiskinan', label: 'Tingkat Kemiskinan', unit: '%', type: 'poverty' },
  { key: 'ipm_lf', label: 'Indeks Pembangunan Manusia (IPM)', unit: 'Poin', type: 'human' },
  { key: 'tpt', label: 'Pengangguran Terbuka (TPT)', unit: '%', type: 'unemp' },
  { key: 'pdrb_adhk', label: 'PDRB ADHK', unit: 'Miliar Rp', type: 'volume' },
  { key: 'pdrb_perkapita_adhk', label: 'PDRB per Kapita', unit: 'Juta Rp', type: 'percapita' },
]

export default function DescriptiveSpatial() {
  const [selectedIndikator, setSelectedIndikator] = useState('pertumbuhan')
  const [selectedWilayah, setSelectedWilayah] = useState(null)
  const [wilayahList, setWilayahList] = useState([])
  const [trenData, setTrenData] = useState(null)
  const [overviewData, setOverviewData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getWilayah().catch(() => []),
      getOverview().catch(() => null),
    ]).then(([wList, ov]) => {
      setWilayahList(wList.filter(w => w.tingkat_wilayah === 'Kabupaten/Kota'))
      setOverviewData(ov)
    })
  }, [])

  useEffect(() => {
    setLoading(true)
    getTren(selectedIndikator, selectedWilayah)
      .then(res => setTrenData(res))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [selectedIndikator, selectedWilayah])

  const indMeta = INDIKATOR_OPTS.find(i => i.key === selectedIndikator) || INDIKATOR_OPTS[0]

  // Statistical Metrics calculations (Mean, Median, StdDev, IQR)
  const seriesValues = (trenData?.data || []).map(d => d.nilai).filter(v => v !== null && v !== undefined)
  const calcStats = () => {
    if (!seriesValues.length) return { mean: 0, median: 0, std: 0, min: 0, max: 0, iqr: 0 }
    const sorted = [...seriesValues].sort((a, b) => a - b)
    const sum = sorted.reduce((a, b) => a + b, 0)
    const mean = sum / sorted.length
    const median = sorted.length % 2 === 0
      ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
      : sorted[Math.floor(sorted.length / 2)]
    const variance = sorted.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / sorted.length
    const std = Math.sqrt(variance)
    const q1 = sorted[Math.floor(sorted.length * 0.25)]
    const q3 = sorted[Math.floor(sorted.length * 0.75)]
    const iqr = q3 - q1
    return {
      mean: mean.toFixed(2),
      median: median.toFixed(2),
      std: std.toFixed(2),
      min: sorted[0].toFixed(2),
      max: sorted[sorted.length - 1].toFixed(2),
      iqr: iqr.toFixed(2),
      q1: q1.toFixed(2),
      q3: q3.toFixed(2),
    }
  }

  const stats = calcStats()

  // Chart configuration
  const chartConfigData = {
    labels: (trenData?.data || []).map(d => d.tahun),
    datasets: [
      {
        label: `${indMeta.label} (${indMeta.unit})`,
        data: (trenData?.data || []).map(d => d.nilai),
        borderColor: selectedIndikator === 'kemiskinan' ? '#ef4444' : selectedIndikator === 'ipm_lf' ? '#10b981' : '#3b82f6',
        backgroundColor: selectedIndikator === 'kemiskinan' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)',
        tension: 0.35,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 8,
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: 'var(--text-secondary)', font: { family: 'Inter', size: 12 } } },
      tooltip: {
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-light)',
        borderWidth: 1,
        titleColor: 'var(--text-primary)',
        bodyColor: 'var(--text-secondary)',
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y} ${indMeta.unit}`
        }
      }
    },
    scales: {
      x: { ticks: { color: 'var(--text-muted)' }, grid: { display: false } },
      y: { ticks: { color: 'var(--text-muted)' }, grid: { color: 'rgba(100, 116, 139, 0.15)' } }
    }
  }

  return (
    <div className="descriptive-container">
      {/* Theoretical Context Banner */}
      <div className="theory-card">
        <div className="theory-header">
          <div className="theory-icon">
            <IconTrend size={24} color="var(--accent-blue)" />
          </div>
          <div>
            <h3 className="theory-title">Statistik Deskriptif & Analisis Spasial: Ukuran Pemusatan, Dispersi & Kurtosis</h3>
            <p className="theory-subtitle">
              Analisis statistik deskriptif historis (2016–2025) pada 33 Kabupaten/Kota. Deteksi nilai ekstrim (Outliers) berbasis Interquartile Range (IQR) dan distribusi ketimpangan antar kawasan.
            </p>
          </div>
        </div>

        <div className="theory-concepts-pills">
          <span className="concept-pill"><strong>Ukuran Pemusatan:</strong> Rata-rata & Nilai Tengah</span>
          <span className="concept-pill"><strong>Ukuran Sebaran:</strong> Standar Deviasi & Rentang Antarkuartil (IQR)</span>
          <span className="concept-pill highlight-kurtosis"><strong>Fokus Perhatian:</strong> Kesenjangan Wilayah Kepulauan Nias</span>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="filter-card">
        <div className="filter-row">
          <div className="filter-group">
            <label className="filter-label">Pilih Indikator Analitik:</label>
            <div className="indicator-chips-row">
              {INDIKATOR_OPTS.map(ind => (
                <button
                  key={ind.key}
                  className={`chip-btn ${selectedIndikator === ind.key ? 'active' : ''}`}
                  onClick={() => setSelectedIndikator(ind.key)}
                >
                  {ind.label}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label className="filter-label">Filter Wilayah Khusus:</label>
            <select
              className="modern-select"
              value={selectedWilayah || ''}
              onChange={(e) => setSelectedWilayah(e.target.value || null)}
            >
              <option value="">Provinsi Sumatera Utara (Rata-rata 33 Kab/Kota)</option>
              {wilayahList.map(w => (
                <option key={w.kode_wilayah} value={w.kode_wilayah}>
                  {w.nama_wilayah}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Descriptive Statistics Metric Cards */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-label">Mean (Rata-rata Terhitung)</div>
          <div className="stat-value">{stats.mean} <span className="stat-unit">{indMeta.unit}</span></div>
          <div className="stat-detail">Posisi Pemusatan Rata-rata</div>
        </div>

        <div className="stat-card amber">
          <div className="stat-label">Median (Nilai Tengah)</div>
          <div className="stat-value">{stats.median} <span className="stat-unit">{indMeta.unit}</span></div>
          <div className="stat-detail">Kebal terhadap outlier ekstrim</div>
        </div>

        <div className="stat-card yellow">
          <div className="stat-label">Standar Deviasi</div>
          <div className="stat-value">{stats.std} <span className="stat-unit">{indMeta.unit}</span></div>
          <div className="stat-detail">Tingkat variasi data antardaerah</div>
        </div>

        <div className="stat-card red">
          <div className="stat-label">Rentang Antarkuartil (IQR)</div>
          <div className="stat-value">{stats.iqr} <span className="stat-unit">{indMeta.unit}</span></div>
          <div className="stat-detail">Sebaran nilai 50% data tengah</div>
        </div>

        <div className="stat-card green">
          <div className="stat-label">Rentang Nilai (Min - Max)</div>
          <div className="stat-value">{stats.min} – {stats.max}</div>
          <div className="stat-detail">Batas nilai terendah dan tertinggi</div>
        </div>
      </div>

      {/* Main Trend Line Chart */}
      <div className="chart-container">
        <div className="chart-header">
          <div>
            <h4 className="chart-title">
              Tren Historis {indMeta.label}: {selectedWilayah ? wilayahList.find(w => w.kode_wilayah === selectedWilayah)?.nama_wilayah : 'Rata-rata Provinsi Sumatera Utara'}
            </h4>
            <p className="chart-subtitle">Observasi tahunan panel data BPS 2016 s.d. 2025</p>
          </div>
          <span className="badge-blue">{trenData?.data?.length || 0} Periode Waktu</span>
        </div>

        <div className="chart-body" style={{ height: 350 }}>
          {loading ? (
            <div className="loading-container"><div className="loading-spinner" /></div>
          ) : (
            <Line data={chartConfigData} options={chartOptions} />
          )}
        </div>
      </div>

      {/* Leptokurtic & Spatial Disparity Analysis Card */}
      <div className="theory-deepdive-grid">
        <div className="deepdive-box">
          <div className="deepdive-header">
            <span className="badge-red">Analisis Nilai Khusus</span>
            <h4>Mengapa Data Kemiskinan di Nias Tetap Dipertahankan?</h4>
          </div>
          <p>
            Dalam pengolahan data, nilai yang sangat jauh dari rata-rata dapat berupa kesalahan pencatatan atau mencerminkan kondisi riil di lapangan.
          </p>
          <p>
            Tingkat kemiskinan di Kabupaten Nias Barat (22.68% pada 2025) dan Nias Utara berada jauh di atas rata-rata kabupaten/kota (9.57%). Data ini bukan kesalahan input, melainkan kondisi struktural yang memerlukan intervensi khusus.
          </p>
        </div>

        <div className="deepdive-box">
          <div className="deepdive-header">
            <span className="badge-amber">Dinamika Disparitas Spasial</span>
            <h4>Kesenjangan Koridor Pantai Timur vs Pantai Barat</h4>
          </div>
          <p>
            Terdapat jurang pembangunan ekonomi yang nyata antara koridor <strong>Pantai Timur</strong> (Medan, Deli Serdang, Asahan, Batubara) yang terhubung Jalan Tol Trans-Sumatera dan Pelabuhan Belawan/Kuala Tanjung, dibandingkan <strong>Kepulauan Nias & Pantai Barat</strong> yang mengalami hambatan konektivitas logistik.
          </p>
          <p>
            Intervensi kebijakan afirmatif infrastruktur konektivitas pelabuhan dan subsidi logistik merupakan syarat mutlak agar pertumbuhan ekonomi tidak tersentralisasi hanya di kawasan metropolitan Medan.
          </p>
        </div>
      </div>
    </div>
  )
}
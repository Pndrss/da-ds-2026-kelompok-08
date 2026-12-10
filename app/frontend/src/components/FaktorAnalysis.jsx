import { useState, useEffect, useMemo } from 'react'
import { getFaktor } from '../services/api'
import { DEFAULT_FAKTOR_DATA } from '../data/fallbackData'
import { getChartTheme } from '../utils/chartTheme'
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
  IconTrend,
  IconAlert,
  IconPriority,
  IconFactor,
  IconCheck,
  IconSparkles
} from './Icons'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default function FaktorAnalysis({ theme = 'dark' }) {
  const chartTheme = useMemo(() => getChartTheme(theme), [theme])
  const [data, setData] = useState(DEFAULT_FAKTOR_DATA)
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState('ranking') // 'ranking' | 'matrix'

  useEffect(() => {
    getFaktor()
      .then(res => {
        if (res && res.faktor_terpengaruh && res.faktor_terpengaruh.length > 0) {
          setData(res)
        }
      })
      .catch(err => {
        console.warn('getFaktor unavailable, using verified empirical data', err)
        setData(DEFAULT_FAKTOR_DATA)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading && !data) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <span className="loading-text">Menganalisis matriks korelasi diagnostik...</span>
      </div>
    )
  }

  const activeData = data || DEFAULT_FAKTOR_DATA
  const faktorList = activeData.faktor_terpengaruh || []
  const topPositif = [...faktorList].filter(f => f.korelasi > 0).sort((a, b) => b.korelasi - a.korelasi)[0]
  const topNegatif = [...faktorList].filter(f => f.korelasi < 0).sort((a, b) => a.korelasi - b.korelasi)[0]
  const signifikanCount = faktorList.filter(f => f.signifikan).length

  // Concise axis labels prevent left-edge clipping while tooltips keep the full label
  const shortAxisLabel = (label = '') => {
    const map = {
      'Tingkat Pengangguran Terbuka (TPT)': 'TPT (Pengangguran)',
      'Tingkat Partisipasi Angkatan Kerja (TPAK)': 'TPAK (Angkatan Kerja)',
      'Persentase Kemiskinan': 'Kemiskinan (%)',
      'PDRB per Kapita ADHK': 'PDRB / Kapita',
      'PDRB ADHK': 'PDRB ADHK',
      'Indeks Pembangunan Manusia (IPM)': 'IPM (LF)',
    }
    if (map[label]) return map[label]
    return label.length > 24 ? `${label.slice(0, 22)}..` : label
  }

  const isDark = theme === 'dark'
  const posFill = isDark ? 'rgba(91, 163, 136, 0.78)' : 'rgba(44, 110, 88, 0.82)'
  const posStroke = isDark ? '#5ba388' : '#2c6e58'
  const negFill = isDark ? 'rgba(204, 110, 110, 0.78)' : 'rgba(164, 66, 66, 0.82)'
  const negStroke = isDark ? '#cc6e6e' : '#a44242'

  // Horizontal bar chart data
  const fullLabels = faktorList.map(f => f.label)
  const chartLabels = fullLabels.map(shortAxisLabel)
  const chartValues = faktorList.map(f => f.korelasi)
  const chartColors = chartValues.map(v => (v >= 0 ? posFill : negFill))
  const chartBorderColors = chartValues.map(v => (v >= 0 ? posStroke : negStroke))

  const barData = {
    labels: chartLabels,
    datasets: [
      {
        label: 'Koefisien Korelasi Pearson (r) thd Pertumbuhan',
        data: chartValues,
        backgroundColor: chartColors,
        borderColor: chartBorderColors,
        borderWidth: 1,
        borderRadius: 6,
        barThickness: 22,
      },
    ],
  }

  const barOptions = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: { left: 6, right: 12 },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: chartTheme.tooltipBg,
        borderColor: chartTheme.tooltipBorder,
        borderWidth: 1,
        titleColor: chartTheme.tooltipTitle,
        bodyColor: chartTheme.tooltipBody,
        callbacks: {
          title: (items) => {
            const idx = items?.[0]?.dataIndex
            return idx !== undefined ? fullLabels[idx] : ''
          },
          label: (context) => ` r = ${context.parsed.x} (${context.parsed.x > 0 ? 'Korelasi Positif' : 'Korelasi Negatif'})`
        }
      },
    },
    scales: {
      x: {
        min: -1,
        max: 1,
        ticks: { color: chartTheme.textMuted, stepSize: 0.25 },
        grid: { color: chartTheme.gridColor },
      },
      y: {
        ticks: { color: chartTheme.textColor, autoSkip: false, font: { size: 11, weight: '600', family: 'inherit' } },
        grid: { display: false },
      },
    },
  }

  const matrixObj = activeData.matrix || {}
  const matrixKeys = Object.keys(matrixObj)
  const getMatrixColor = (val) => {
    if (val === 1) return isDark ? 'rgba(106, 142, 184, 0.22)' : 'rgba(52, 84, 122, 0.13)'
    if (val > 0.5) return isDark ? 'rgba(91, 163, 136, 0.28)' : 'rgba(44, 110, 88, 0.20)'
    if (val > 0) return isDark ? 'rgba(91, 163, 136, 0.12)' : 'rgba(44, 110, 88, 0.08)'
    if (val < -0.5) return isDark ? 'rgba(204, 110, 110, 0.28)' : 'rgba(164, 66, 66, 0.20)'
    if (val < 0) return isDark ? 'rgba(204, 110, 110, 0.12)' : 'rgba(164, 66, 66, 0.08)'
    return 'transparent'
  }

  return (
    <div className="faktor-page">
      {/* Executive Diagnostic Banner */}
      <div className="theory-card">
        <div className="theory-header">
          <div className="theory-icon">
            <IconFactor size={24} color="var(--accent-blue)" />
          </div>
          <div>
            <h3 className="theory-title">Analisis Faktor Penentu Pertumbuhan Ekonomi Daerah</h3>
            <p className="theory-subtitle">
              Identifikasi hubungan antarindikator ekonomi daerah untuk melihat faktor-faktor yang paling memengaruhi dinamika pertumbuhan ekonomi kabupaten dan kota di Sumatera Utara.
            </p>
          </div>
        </div>

        <div className="diagnostic-summary-strip">
          <div className="diag-kpi-box">
            <span className="diag-label">Pendorong Positif Terkuat:</span>
            <span className="diag-value positive">{topPositif?.label || 'IPM'} (+{topPositif?.korelasi})</span>
          </div>
          <div className="diag-kpi-box highlight-negative">
            <span className="diag-label">Tantangan Utama:</span>
            <span className="diag-value negative">{topNegatif?.label || 'Kemiskinan'} ({topNegatif?.korelasi})</span>
          </div>
          <div className="diag-kpi-box">
            <span className="diag-label">Indikator Paling Berpengaruh:</span>
            <span className="diag-value">{signifikanCount} dari {faktorList.length} Indikator</span>
          </div>
        </div>
      </div>

      {/* View Switcher: Ranking vs Full Matrix */}
      <div className="view-toggle-bar">
        <button
          className={`toggle-pill ${viewMode === 'ranking' ? 'active' : ''}`}
          onClick={() => setViewMode('ranking')}
        >
          Peringkat Pengaruh Faktor Terhadap Pertumbuhan
        </button>
        <button
          className={`toggle-pill ${viewMode === 'matrix' ? 'active' : ''}`}
          onClick={() => setViewMode('matrix')}
        >
          Matriks Korelasi Lengkap Seluruh Indikator
        </button>
      </div>

      {viewMode === 'ranking' ? (
        <div className="ranking-view-grid">
          {/* Horizontal Bar Chart */}
          <div className="chart-container">
            <div className="chart-header">
              <div>
                <span className="chart-title">Kekuatan & Arah Pengaruh Indikator Makro</span>
                <p className="chart-subtitle">Hubungan Indikator Daerah terhadap Pertumbuhan Ekonomi (Korelasi Pearson)</p>
              </div>
              <span className="editorial-meta-tag">Pearson r</span>
            </div>
            <div className="chart-body" style={{ height: 320 }}>
              <Bar data={barData} options={barOptions} />
            </div>
          </div>

          {/* Diagnostic Interpretation & Root Cause Drill-down */}
          <div className="diagnostic-insights-card">
            <h4 className="card-heading">Temuan Utama & Penjelasan Hubungan Indikator (Panel 2016–2025)</h4>
            <div className="insights-accordion">
              {topNegatif && (
                <div className="insight-item-box red-accent">
                  <div className="insight-title-row">
                    <span className="insight-title">Hambatan Terkuat: {topNegatif.label}</span>
                    <span className="badge-red mono-num">r = {topNegatif.korelasi}</span>
                  </div>
                  <p>{topNegatif.interpretasi || `Korelasi negatif menunjukkan bahwa meningkatnya ${topNegatif.label} berkaitan dengan penekanan daya beli dan perlambatan laju pertumbuhan daerah.`}</p>
                </div>
              )}

              {topPositif && (
                <div className="insight-item-box green-accent">
                  <div className="insight-title-row">
                    <span className="insight-title">Faktor Pendorong: {topPositif.label}</span>
                    <span className="badge-green mono-num">r = +{topPositif.korelasi}</span>
                  </div>
                  <p>{topPositif.interpretasi || `${topPositif.label} berkorelasi positif terhadap ekspansi pertumbuhan ekonomi kabupaten/kota di Sumatera Utara.`}</p>
                </div>
              )}

              {faktorList.filter(f => f.indikator !== topNegatif?.indikator && f.indikator !== topPositif?.indikator).slice(0, 2).map((f) => (
                <div key={f.indikator} className="insight-item-box yellow-accent">
                  <div className="insight-title-row">
                    <span className="insight-title">{f.label}</span>
                    <span className="badge-yellow mono-num">r = {f.korelasi > 0 ? `+${f.korelasi}` : f.korelasi} · {f.kekuatan}</span>
                  </div>
                  <p>{f.interpretasi || `Memiliki hubungan ${f.arah} tingkat ${f.kekuatan?.toLowerCase()} terhadap pertumbuhan ekonomi regional.`}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Full Heatmap Matrix View */
        <div className="matrix-card">
          <div className="chart-header">
            <div>
              <span className="chart-title">Matriks Hubungan Antar Semua Indikator (Korelasi Pearson)</span>
              <p className="chart-subtitle">Nilai korelasi antar seluruh pasangan indikator makro (Rentang -1.0 sampai +1.0)</p>
            </div>
          </div>

          <div className="table-scroll-container">
            <table className="correlation-matrix-table">
              <thead>
                <tr>
                  <th>Indikator</th>
                  {matrixKeys.map(k => (
                    <th key={k}>
                      <code>{matrixObj[k]?.label || k}</code>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrixKeys.map(rowKey => (
                  <tr key={rowKey}>
                    <td className="row-header-cell">{matrixObj[rowKey]?.label || rowKey}</td>
                    {matrixKeys.map(colKey => {
                      const val = matrixObj[rowKey]?.values?.[colKey] ?? matrixObj[rowKey]?.[colKey]
                      const isDiag = rowKey === colKey
                      return (
                        <td
                          key={colKey}
                          style={{
                            backgroundColor: getMatrixColor(val),
                            textAlign: 'center',
                            fontWeight: isDiag ? 700 : 500,
                          }}
                        >
                          {val !== undefined && val !== null ? Number(val).toFixed(2) : '-'}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="matrix-legend-row">
            <span className="legend-label">Legenda Warna:</span>
            <span className="legend-chip green-strong">Korelasi Positif Kuat (di atas +0.50)</span>
            <span className="legend-chip green-soft">Korelasi Positif (0 sampai +0.50)</span>
            <span className="legend-chip neutral">Netral / Diagonal (1.0)</span>
            <span className="legend-chip red-soft">Korelasi Negatif (-0.50 sampai 0)</span>
            <span className="legend-chip red-strong">Korelasi Negatif Kuat (di bawah -0.50)</span>
          </div>
        </div>
      )}
    </div>
  )
}
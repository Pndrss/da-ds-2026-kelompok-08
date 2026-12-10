import { useState, useEffect, useMemo } from 'react'
import { getKlasifikasi } from '../services/api'
import { DEFAULT_KLASIFIKASI_DATA } from '../data/fallbackData'
import { getChartTheme } from '../utils/chartTheme'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const INDIKATOR_ORDER = ['pertumbuhan', 'pdrb_adhk', 'pdrb_perkapita_adhk', 'ipm_lf', 'kemiskinan', 'tpt', 'tpak']

export default function Klasifikasi({ theme = 'dark' }) {
  const chartTheme = useMemo(() => getChartTheme(theme), [theme])
  const [data, setData] = useState(DEFAULT_KLASIFIKASI_DATA)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('pertumbuhan')

  useEffect(() => {
    getKlasifikasi()
      .then(res => {
        if (res && res.pertumbuhan) {
          setData(res)
        }
      })
      .catch(err => {
        console.warn('getKlasifikasi unavailable, using verified empirical data', err)
        setData(DEFAULT_KLASIFIKASI_DATA)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading && !data) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <span className="loading-text">Memuat klasifikasi indikator daerah...</span>
      </div>
    )
  }

  const activeData = data || DEFAULT_KLASIFIKASI_DATA
  const available = INDIKATOR_ORDER.filter(k => activeData[k])
  const current = activeData[activeTab] || activeData.pertumbuhan || DEFAULT_KLASIFIKASI_DATA.pertumbuhan

  // Chart: Distribution (calm sage / ochre / clay palette)
  const isDark = theme === 'dark'
  const chartData = {
    labels: available.map(k => activeData[k].label.length > 18 ? activeData[k].label.substring(0, 18) + '..' : activeData[k].label),
    datasets: [
      { label: 'Tumbuh / Membaik', data: available.map(k => activeData[k].ringkasan.tumbuh), backgroundColor: isDark ? 'rgba(91, 163, 136, 0.78)' : 'rgba(44, 110, 88, 0.82)', borderRadius: 5 },
      { label: 'Stagnan', data: available.map(k => activeData[k].ringkasan.stagnan), backgroundColor: isDark ? 'rgba(199, 152, 80, 0.78)' : 'rgba(179, 130, 54, 0.82)', borderRadius: 5 },
      { label: 'Berisiko Melambat', data: available.map(k => activeData[k].ringkasan.berisiko), backgroundColor: isDark ? 'rgba(204, 110, 110, 0.78)' : 'rgba(164, 66, 66, 0.82)', borderRadius: 5 },
    ],
  }

  return (
    <>
      {/* Overview Chart */}
      <div className="chart-container">
        <div className="chart-header">
          <span className="chart-title">Distribusi Klasifikasi Seluruh Indikator</span>
        </div>
        <div className="chart-body" style={{ height: 300 }}>
          <Bar data={chartData} options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'top', labels: { color: chartTheme.textSecondary, font: { family: 'inherit', size: 11 } } },
              tooltip: {
                backgroundColor: chartTheme.tooltipBg,
                borderColor: chartTheme.tooltipBorder,
                borderWidth: 1,
                titleColor: chartTheme.tooltipTitle,
                bodyColor: chartTheme.tooltipBody,
              },
            },
            scales: {
              x: { stacked: true, ticks: { color: chartTheme.textMuted, font: { size: 10 } }, grid: { display: false } },
              y: { stacked: true, ticks: { color: chartTheme.textMuted }, grid: { color: chartTheme.gridColor } },
            },
          }} />
        </div>
      </div>

      {/* Tabs for each indicator */}
      <div className="tabs">
        {available.map(k => (
          <button key={k} className={`tab ${activeTab === k ? 'active' : ''}`} onClick={() => setActiveTab(k)}>
            {activeData[k].label}
          </button>
        ))}
      </div>

      {/* Summary */}
      <div className="stats-grid">
        <div className="stat-card green">
          <div className="stat-icon">
            <span className="risk-dot rendah" style={{ width: 12, height: 12 }} />
          </div>
          <div className="stat-label">{current.arah_baik === 'naik' ? 'Tumbuh' : 'Membaik'}</div>
          <div className="stat-value">{current.ringkasan.tumbuh}</div>
          <div className="stat-detail">wilayah</div>
        </div>
        <div className="stat-card yellow">
          <div className="stat-icon">
            <span className="risk-dot sedang" style={{ width: 12, height: 12 }} />
          </div>
          <div className="stat-label">Stagnan</div>
          <div className="stat-value">{current.ringkasan.stagnan}</div>
          <div className="stat-detail">wilayah</div>
        </div>
        <div className="stat-card red">
          <div className="stat-icon">
            <span className="risk-dot tinggi" style={{ width: 12, height: 12 }} />
          </div>
          <div className="stat-label">Berisiko</div>
          <div className="stat-value">{current.ringkasan.berisiko}</div>
          <div className="stat-detail">wilayah</div>
        </div>
      </div>

      {/* Detail Tables */}
      <div className="grid-3">
        {['tumbuh', 'stagnan', 'berisiko'].map(kat => (
          <div key={kat} className="card">
            <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className={`risk-dot ${kat === 'tumbuh' ? 'rendah' : kat === 'stagnan' ? 'sedang' : 'tinggi'}`} />
              <span>{kat === 'tumbuh' ? (current.arah_baik === 'naik' ? 'Tumbuh' : 'Membaik') : kat === 'stagnan' ? 'Stagnan' : 'Berisiko Melambat'}</span>
            </div>
            {current.detail[kat].length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', padding: '16px 0' }}>Tidak ada wilayah</div>
            ) : (
              <div className="table-container" style={{ marginTop: 8 }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Wilayah</th>
                      <th>Nilai</th>
                      <th>Perubahan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(current.detail[kat] || []).map(w => {
                      const val = w.nilai_terbaru ?? w.nilai
                      const chg = w.perubahan_terakhir ?? w.perubahan ?? 0
                      return (
                        <tr key={w.kode_wilayah}>
                          <td style={{ fontWeight: 600 }}>{w.nama_wilayah}</td>
                          <td className="mono-num">{val}</td>
                          <td className="mono-num" style={{ color: chg >= 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                            {chg > 0 ? '+' : ''}{chg}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  )
}
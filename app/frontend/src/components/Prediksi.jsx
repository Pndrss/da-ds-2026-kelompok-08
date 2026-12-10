import { useState, useEffect } from 'react'
import { getPrediksi, getModelComparison, predictRisk } from '../services/api'
import { DEFAULT_PREDIKSI_STUDIO_DATA } from '../data/fallbackData'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { IconPrediction, IconClassification, IconArrowUp, IconArrowDown } from './Icons'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default function Prediksi() {
  const [data, setData] = useState(null)
  const [modelComp, setModelComp] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('prediksi')

  // Simulator Form State
  const [simInput, setSimInput] = useState({
    pertumbuhan_lag1: 4.2,
    kemiskinan: 9.5,
    ipm_lf: 74.0,
    tpt: 5.2,
    tpak: 69.5,
    pdrb_adhk: 18500,
  })
  const [simResult, setSimResult] = useState(null)
  const [simulating, setSimulating] = useState(false)
  const [simError, setSimError] = useState(null)

  useEffect(() => {
    Promise.all([
      getPrediksi().catch(() => null),
      getModelComparison().catch(() => null),
    ]).then(([predData, compData]) => {
      setData(predData)
      setModelComp(compData || DEFAULT_PREDIKSI_STUDIO_DATA)
    }).finally(() => setLoading(false))
  }, [])

  const handleSimulate = async (e) => {
    e.preventDefault()
    setSimulating(true)
    setSimError(null)
    try {
      // Input sanitization & boundary enforcement
      const sanitized = {
        pertumbuhan_lag1: Math.min(100, Math.max(-50, parseFloat(simInput.pertumbuhan_lag1) || 0)),
        kemiskinan: Math.min(100, Math.max(0, parseFloat(simInput.kemiskinan) || 0)),
        ipm_lf: Math.min(100, Math.max(0, parseFloat(simInput.ipm_lf) || 0)),
        tpt: Math.min(100, Math.max(0, parseFloat(simInput.tpt) || 0)),
        tpak: Math.min(100, Math.max(0, parseFloat(simInput.tpak) || 0)),
        pdrb_adhk: Math.min(10000000, Math.max(0, parseFloat(simInput.pdrb_adhk) || 0)),
      }
      const res = await predictRisk(sanitized)
      setSimResult(res)
    } catch (err) {
      setSimError(err.response?.data?.detail || 'Gagal melakukan simulasi risiko. Silakan cek input.')
    } finally {
      setSimulating(false)
    }
  }

  if (loading) return <div className="loading-container"><div className="loading-spinner" /><span className="loading-text">Memuat model dan prediksi...</span></div>
  if (!data) return null

  const sortedData = [...data.data].sort((a, b) => {
    if (sortBy === 'prediksi') return (b.prediksi_pertumbuhan || 0) - (a.prediksi_pertumbuhan || 0)
    if (sortBy === 'risiko') return (b.skor_risiko || 0) - (a.skor_risiko || 0)
    return a.nama_wilayah.localeCompare(b.nama_wilayah)
  })

  const riskColor = (kat) => {
    if (!kat) return 'badge-blue'
    const k = kat.toLowerCase()
    if (k.includes('tinggi') || k.includes('lambat')) return 'badge-red'
    if (k.includes('sedang') || k.includes('stagnan')) return 'badge-yellow'
    return 'badge-green'
  }

  const chartData = {
    labels: sortedData.map(d => d.nama_wilayah.length > 14 ? d.nama_wilayah.substring(0, 14) + '..' : d.nama_wilayah),
    datasets: [
      {
        label: 'Prediksi 2026 (%)',
        data: sortedData.map(d => d.prediksi_pertumbuhan),
        backgroundColor: sortedData.map(d => {
          const k = d.kategori_risiko?.toLowerCase() || ''
          if (k.includes('tinggi')) return 'rgba(239,68,68,0.7)'
          if (k.includes('sedang')) return 'rgba(245,158,11,0.7)'
          return 'rgba(16,185,129,0.7)'
        }),
        borderRadius: 4,
      },
      {
        label: 'Aktual 2025 (%)',
        data: sortedData.map(d => d.pertumbuhan_acuan_2025),
        backgroundColor: 'rgba(59,130,246,0.4)',
        borderRadius: 4,
      },
    ],
  }

  return (
    <>
      {/* Summary Stats */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon" style={{ display: 'inline-flex', padding: 6, borderRadius: 6, background: 'rgba(59,130,246,0.1)' }}>
            <IconPrediction size={18} color="var(--accent-blue)" />
          </div>
          <div className="stat-label">Rata-rata Prediksi</div>
          <div className="stat-value">{data.statistik.rata_rata}%</div>
          <div className="stat-detail">Tahun {data.tahun_prediksi}</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon" style={{ display: 'inline-flex', padding: 6, borderRadius: 6, background: 'rgba(16,185,129,0.1)' }}>
            <IconClassification size={18} color="var(--accent-green)" />
          </div>
          <div className="stat-label">Median</div>
          <div className="stat-value">{data.statistik.median}%</div>
        </div>
        <div className="stat-card cyan">
          <div className="stat-icon" style={{ display: 'inline-flex', padding: 6, borderRadius: 6, background: 'rgba(6,182,212,0.1)' }}>
            <IconArrowUp size={18} color="var(--accent-cyan)" />
          </div>
          <div className="stat-label">Maksimum</div>
          <div className="stat-value">{data.statistik.maksimum}%</div>
        </div>
        <div className="stat-card red">
          <div className="stat-icon" style={{ display: 'inline-flex', padding: 6, borderRadius: 6, background: 'rgba(239,68,68,0.1)' }}>
            <IconArrowDown size={18} color="var(--accent-red)" />
          </div>
          <div className="stat-label">Minimum</div>
          <div className="stat-value">{data.statistik.minimum}%</div>
        </div>
      </div>

      {/* BAB V: Machine Learning Model Comparison Section */}
      {modelComp && modelComp.models_comparison && (
        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '4px solid var(--accent-blue)' }}>
          <div className="chart-header">
            <div>
              <span className="card-title" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                Evaluasi & Perbandingan Model Machine Learning (Tanpa Target Leakage)
              </span>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
                {modelComp.split_strategy || 'Time-Based Split (Train 2017–2023 / Test 2024–2025)'} · 4 algoritma teregularisasi dengan 16 fitur (makro + lag sektor). Target: Macro F1 ≥ 0.70, Recall ≥ 70%, & train-test gap minimal.
              </p>
            </div>
          </div>

          <div className="table-container" style={{ marginTop: '1rem' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Algoritma Model</th>
                  <th>Akurasi</th>
                  <th>Macro F1-Score</th>
                  <th>Recall (Berisiko Melambat)</th>
                  <th>Status KPI</th>
                </tr>
              </thead>
              <tbody>
                {modelComp.models_comparison.map((m, idx) => (
                  <tr key={idx} style={{ background: m.algorithm.includes('Random Forest') ? 'rgba(59,130,246,0.06)' : 'transparent' }}>
                    <td style={{ fontWeight: 600 }}>
                      {m.algorithm}
                      {m.algorithm.includes('Random Forest') && (
                        <span className="badge badge-green" style={{ marginLeft: 8, fontSize: '0.7rem' }}>Model Terbaik</span>
                      )}
                    </td>
                    <td>{(m.accuracy * 100).toFixed(2)}%</td>
                    <td>
                      <span style={{ fontWeight: 600, color: m.target_f1_achieved ? '#34d399' : '#f59e0b' }}>
                        {m.macro_f1}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 600, color: m.target_recall_achieved ? '#34d399' : '#f59e0b' }}>
                        {(m.recall_berisiko_melambat * 100).toFixed(1)}%
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${m.target_recall_achieved ? 'badge-green' : 'badge-yellow'}`}>
                        {m.target_recall_achieved ? 'Lulus Recall ≥ 0.70' : 'Evaluasi Standar'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Feature Importances */}
          {modelComp.best_model?.feature_importance && (
            <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Faktor Determinan Paling Berpengaruh (Feature Importance - Random Forest):
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                {modelComp.best_model.feature_importance.map((fi, i) => (
                  <span key={i} className="badge badge-blue" style={{ fontSize: '0.75rem', padding: '4px 8px' }}>
                    {fi.feature}: {(fi.importance * 100).toFixed(1)}%
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Interactive Policy Simulator Form */}
      <div className="card" style={{ marginBottom: '1.5rem', background: 'var(--card-bg)' }}>
        <div className="chart-header">
          <div>
            <span className="card-title" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
              Simulator Prediksi Risiko Pertumbuhan Ekonomi Daerah
            </span>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
              Simulasi interaktif berbasis model machine learning Random Forest untuk identifikasi dini status perlambatan ekonomi wilayah.
            </p>
          </div>
        </div>

        <form onSubmit={handleSimulate} style={{ marginTop: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                Pertumbuhan Tahun Lalu (%)
              </label>
              <input
                type="number"
                step="0.01"
                min="-20"
                max="30"
                className="select-control"
                style={{ width: '100%', boxSizing: 'border-box' }}
                value={simInput.pertumbuhan_lag1}
                onChange={e => setSimInput({ ...simInput, pertumbuhan_lag1: e.target.value })}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                Persentase Kemiskinan (%)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="100"
                className="select-control"
                style={{ width: '100%', boxSizing: 'border-box' }}
                value={simInput.kemiskinan}
                onChange={e => setSimInput({ ...simInput, kemiskinan: e.target.value })}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                Indeks Pembangunan Manusia (IPM)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="100"
                className="select-control"
                style={{ width: '100%', boxSizing: 'border-box' }}
                value={simInput.ipm_lf}
                onChange={e => setSimInput({ ...simInput, ipm_lf: e.target.value })}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                Tingkat Pengangguran Terbuka / TPT (%)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="100"
                className="select-control"
                style={{ width: '100%', boxSizing: 'border-box' }}
                value={simInput.tpt}
                onChange={e => setSimInput({ ...simInput, tpt: e.target.value })}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                Tingkat Partisipasi Kerja / TPAK (%)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="100"
                className="select-control"
                style={{ width: '100%', boxSizing: 'border-box' }}
                value={simInput.tpak}
                onChange={e => setSimInput({ ...simInput, tpak: e.target.value })}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>
                PDRB ADHK (Miliar Rp)
              </label>
              <input
                type="number"
                step="1"
                min="0"
                max="1000000"
                className="select-control"
                style={{ width: '100%', boxSizing: 'border-box' }}
                value={simInput.pdrb_adhk}
                onChange={e => setSimInput({ ...simInput, pdrb_adhk: e.target.value })}
                required
              />
            </div>
          </div>

          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              type="submit"
              disabled={simulating}
              className="select-control"
              style={{
                background: 'var(--accent-blue)',
                color: '#fff',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                padding: '8px 20px',
                borderRadius: 6,
              }}
            >
              {simulating ? 'Memproses Simulasi...' : 'Jalankan Simulasi Prediksi'}
            </button>
            {simError && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>{simError}</span>}
          </div>
        </form>

        {simResult && (
          <div style={{
            marginTop: '1.25rem',
            padding: '1rem',
            borderRadius: 8,
            background: simResult.status_color === 'red' ? 'rgba(239,68,68,0.1)' : simResult.status_color === 'yellow' ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)',
            border: `1px solid ${simResult.status_color === 'red' ? '#ef4444' : simResult.status_color === 'yellow' ? '#f59e0b' : '#10b981'}`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Hasil Klasifikasi Model:</span>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: 2 }}>
                  Status: <span style={{ color: simResult.status_color === 'red' ? '#ef4444' : simResult.status_color === 'yellow' ? '#f59e0b' : '#10b981' }}>{simResult.predicted_status}</span>
                </div>
              </div>
              <div>
                <span className="badge badge-blue">
                  Confidence: {(simResult.confidence * 100).toFixed(1)}%
                </span>
              </div>
            </div>

            <p style={{ margin: '8px 0 0 0', fontSize: '0.9rem', lineHeight: 1.5 }}>
              <strong>Rekomendasi Kebijakan:</strong> {simResult.rekomendasi}
            </p>

            {simResult.class_probabilities && (
              <div style={{ marginTop: 8, display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {Object.entries(simResult.class_probabilities).map(([cls, prob]) => (
                  <span key={cls}>
                    {cls}: {((prob || 0) * 100).toFixed(1)}%
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Chart */}
      <div className="chart-container">
        <div className="chart-header">
          <span className="chart-title">Prediksi vs Aktual per Wilayah</span>
        </div>
        <div className="chart-body" style={{ height: 400 }}>
          <Bar data={chartData} options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: 'top', labels: { color: '#8892a8', font: { family: 'Inter', size: 11 } } },
              tooltip: { backgroundColor: '#1a2035', borderColor: '#2a3a5c', borderWidth: 1 },
            },
            scales: {
              x: { ticks: { color: '#5a6478', font: { size: 9 }, maxRotation: 45 }, grid: { display: false } },
              y: { ticks: { color: '#5a6478' }, grid: { color: 'rgba(30,42,69,0.5)' } },
            },
          }} />
        </div>
      </div>

      {/* Detail Table */}
      <div className="card">
        <div className="chart-header">
          <span className="card-title">Detail Prediksi per Wilayah</span>
          <div className="controls-row">
            <select className="select-control" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="prediksi">Urutkan: Prediksi</option>
              <option value="risiko">Urutkan: Skor Risiko</option>
              <option value="nama">Urutkan: Nama</option>
            </select>
          </div>
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Wilayah</th>
                <th>Prediksi 2026</th>
                <th>Aktual 2025</th>
                <th>Selisih</th>
                <th>Skor Risiko</th>
                <th>Kategori</th>
                <th>Model</th>
              </tr>
            </thead>
            <tbody>
              {sortedData.map((d, i) => (
                <tr key={d.kode_wilayah}>
                  <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{d.nama_wilayah}</td>
                  <td style={{ fontWeight: 600 }}>{d.prediksi_pertumbuhan}%</td>
                  <td>{d.pertumbuhan_acuan_2025}%</td>
                  <td style={{ color: (d.selisih || 0) >= 0 ? '#34d399' : '#f87171' }}>
                    {d.selisih > 0 ? '+' : ''}{d.selisih}%
                  </td>
                  <td>
                    <div className="risk-bar">
                      <div className={`risk-dot ${(d.kategori_risiko || '').toLowerCase()}`} />
                      {d.skor_risiko}
                    </div>
                  </td>
                  <td><span className={`badge ${riskColor(d.kategori_risiko)}`}>{d.kategori_risiko || '-'}</span></td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{d.model_prediksi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
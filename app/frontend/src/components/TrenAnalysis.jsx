import { useState, useEffect, useMemo } from 'react'
import { getTren, getWilayah } from '../services/api'
import {
  REGIONS_33,
  HISTORICAL_TREND_DATA,
  DEFAULT_TREN_PERTUMBUHAN,
  DEFAULT_OVERVIEW_DATA,
} from '../data/fallbackData'
import { getChartTheme } from '../utils/chartTheme'
import { ALL_YEARS_WITH_FORECAST, getEffectiveLabels } from '../utils/seriesFilter'
import { downloadCsv } from '../utils/exportCsv'
import {
  Chart as ChartJS, CategoryScale, LinearScale, LineElement,
  PointElement, Title, Tooltip, Legend, Filler
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { IconTrend, IconPrediction, IconAlert, IconCheck } from './Icons'

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Title, Tooltip, Legend, Filler)

const PALETTE = [
  '#1e40af', // royal navy
  '#157347', // forest green
  '#b45309', // ochre
  '#0f4c81', // steel blue
  '#b42318', // terracotta crimson
  '#0d9488', // teal
  '#c2410c', // burnt orange
  '#475569', // slate
  '#0891b2', // cyan
  '#7c2d12', // umber
]

const INDIKATOR_OPTIONS = [
  { key: 'pertumbuhan', label: 'Pertumbuhan Ekonomi (%)' },
  { key: 'pdrb_adhk', label: 'PDRB ADHK (Miliar Rp)' },
  { key: 'pdrb_perkapita_adhk', label: 'PDRB per Kapita ADHK (Ribu Rp)' },
  { key: 'ipm_lf', label: 'Indeks Pembangunan Manusia / IPM' },
  { key: 'kemiskinan', label: 'Persentase Kemiskinan (%)' },
  { key: 'tpt', label: 'Tingkat Pengangguran Terbuka / TPT (%)' },
  { key: 'tpak', label: 'Partisipasi Angkatan Kerja / TPAK (%)' },
]

const generateFallbackTren = (indKey) => {
  if (indKey === 'pertumbuhan' && DEFAULT_TREN_PERTUMBUHAN?.wilayah?.length) {
    return DEFAULT_TREN_PERTUMBUHAN
  }
  const years = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
  const opt = INDIKATOR_OPTIONS.find(o => o.key === indKey) || INDIKATOR_OPTIONS[0]
  const isRateOrIdx = ['pertumbuhan', 'kemiskinan', 'tpt', 'tpak', 'ipm_lf'].includes(indKey)

  const wilayah = REGIONS_33.map(r => {
    const regSeries = HISTORICAL_TREND_DATA?.[String(r.kode_wilayah)]?.series || {}
    const data = years.map(yr => {
      const val = regSeries[String(yr)]?.[indKey]
      return val !== null && val !== undefined ? { tahun: yr, nilai: Number(Number(val).toFixed(2)) } : null
    }).filter(Boolean)

    const yoy_data = []
    for (let i = 1; i < data.length; i++) {
      const prev = data[i - 1].nilai
      const curr = data[i].nilai
      const d = isRateOrIdx ? (curr - prev) : (prev ? ((curr - prev) / prev) * 100 : null)
      if (d !== null) yoy_data.push({ tahun: data[i].tahun, nilai: Number(d.toFixed(2)) })
    }

    const pred2026 = indKey === 'pertumbuhan'
      ? (regSeries['2026']?.pertumbuhan ?? r.prediksi_2026 ?? 4.5)
      : (data[data.length - 1]?.nilai ?? 4.5)

    const yVals = data.map(d => d.nilai)
    const xVals = data.map(d => d.tahun)
    const n = yVals.length || 1
    const xMean = xVals.reduce((a, b) => a + b, 0) / n
    const yMean = yVals.reduce((a, b) => a + b, 0) / n
    let num = 0, den = 0
    for (let i = 0; i < n; i++) {
      num += (xVals[i] - xMean) * (yVals[i] - yMean)
      den += (xVals[i] - xMean) * (xVals[i] - xMean)
    }
    const slope = +(den !== 0 ? num / den : 0).toFixed(3)
    const intercept = +(yMean - slope * xMean).toFixed(2)

    let ssTot = 0, ssRes = 0
    for (let i = 0; i < n; i++) {
      const yPred = intercept + slope * xVals[i]
      ssRes += (yVals[i] - yPred) ** 2
      ssTot += (yVals[i] - yMean) ** 2
    }
    const r2_score = +(ssTot > 0 ? Math.max(0, 1 - (ssRes / ssTot)) : 0).toFixed(2)

    const fitted_data = [
      ...data.map(d => ({ tahun: d.tahun, nilai: +(intercept + slope * d.tahun).toFixed(2) })),
      { tahun: 2026, nilai: indKey === 'pertumbuhan' ? Number(pred2026.toFixed(2)) : +(intercept + slope * 2026).toFixed(2) },
    ]
    if (indKey === 'pertumbuhan' && data.length) {
      yoy_data.push({ tahun: 2026, nilai: +(pred2026 - data[data.length - 1].nilai).toFixed(2), is_forecast: true })
    }

    const isGood = indKey === 'kemiskinan' || indKey === 'tpt' ? slope < 0 : slope > 0.05
    const status_tren_ml = r.prediksi_risiko_ml === 'Berisiko Melambat'
      ? 'Berisiko Melambat'
      : (isGood ? 'Tumbuh' : 'Stagnan')

    return {
      kode_wilayah: r.kode_wilayah,
      nama_wilayah: r.nama_wilayah,
      slope,
      r2_score,
      status_tren_ml,
      data,
      yoy_data,
      fitted_data,
      proyeksi_linear_2026: indKey === 'pertumbuhan' ? (r.prediksi_ols_2026 ?? Number(pred2026.toFixed(2))) : +(intercept + slope * 2026).toFixed(2),
      proyeksi_wma3_2026: indKey === 'pertumbuhan' ? (r.prediksi_wma3_2026 ?? Number(pred2026.toFixed(2))) : Number((data[data.length - 1]?.nilai ?? 0).toFixed(2)),
      proyeksi_dataset_2026: indKey === 'pertumbuhan' ? Number(pred2026.toFixed(2)) : null,
      keterangan: 'Data BPS Sumatera Utara (2016–2025) & Proyeksi 2026',
      satuan: indKey === 'pertumbuhan' || indKey === 'kemiskinan' || indKey === 'tpt' || indKey === 'tpak' ? '%' : indKey.includes('pdrb') ? (indKey.includes('kapita') ? 'Ribu Rp' : 'Miliar Rp') : 'Indeks',
    }
  })

  const provPoints = years.map(y => {
    const vals = wilayah.map(w => w.data.find(d => d.tahun === y)?.nilai).filter(v => v !== undefined && v !== null)
    return vals.length ? { tahun: y, nilai: +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2) } : null
  }).filter(Boolean)

  const provYoy = []
  for (let i = 1; i < provPoints.length; i++) {
    const prev = provPoints[i - 1].nilai
    const curr = provPoints[i].nilai
    const d = isRateOrIdx ? (curr - prev) : (prev ? ((curr - prev) / prev) * 100 : null)
    if (d !== null) provYoy.push({ tahun: provPoints[i].tahun, nilai: +d.toFixed(2) })
  }

  return {
    label: opt.label,
    satuan: indKey === 'pertumbuhan' || indKey === 'kemiskinan' || indKey === 'tpt' || indKey === 'tpak' ? '%' : indKey.includes('pdrb') ? (indKey.includes('kapita') ? 'Ribu Rp' : 'Miliar Rp') : 'Indeks',
    yoy_unit: isRateOrIdx ? 'pp' : '% YoY',
    wilayah,
    provinsi_trend: {
      nama_wilayah: 'Rata-rata Provinsi Sumatera Utara',
      data: provPoints,
      yoy_data: provYoy,
      fitted_data: [...provPoints, { tahun: 2026, nilai: indKey === 'pertumbuhan' ? (DEFAULT_OVERVIEW_DATA.proyeksi_2026?.wma3 ?? DEFAULT_OVERVIEW_DATA.proyeksi_2026?.rata_rata_3 ?? 4.36) : (provPoints[provPoints.length - 1]?.nilai ?? 0) }],
      slope: 0.0,
      r2_score: 0.0,
    },
  }
}

export default function TrenAnalysis({ theme = 'light', focusRegionKode = null }) {
  const chartTheme = useMemo(() => getChartTheme(theme), [theme])
  const [indikator, setIndikator] = useState('pertumbuhan')
  const [wilayahList, setWilayahList] = useState(REGIONS_33)
  const [selectedWilayah, setSelectedWilayah] = useState(() =>
    focusRegionKode ? [Number(focusRegionKode)] : [1201, 1202, 1203, 1204, 1205]
  )
  const [data, setData] = useState(() => generateFallbackTren('pertumbuhan'))
  const [loading, setLoading] = useState(true)

  // ML Modeling Toggles + Period Filters
  const [showMLProjection, setShowMLProjection] = useState(true)
  const [showProvinsiBenchmark, setShowProvinsiBenchmark] = useState(true)
  const [horizon, setHorizon] = useState('max') // 'max' | '3yrs' | 'custom'
  const [startYear, setStartYear] = useState(2016)
  const [endYear, setEndYear] = useState(2026)

  const [statusFilter, setStatusFilter] = useState('all') // all | Tumbuh | Stagnan | Berisiko Melambat
  const [searchTable, setSearchTable] = useState('')
  const [inspectedRegion, setInspectedRegion] = useState(null)

  const [regionSearch, setRegionSearch] = useState('')
  const [clusterFilter, setClusterFilter] = useState('all')

  useEffect(() => {
    if (focusRegionKode) {
      const k = Number(focusRegionKode)
      setSelectedWilayah(prev => (prev.includes(k) ? prev : [k, ...prev].slice(0, 10)))
    }
  }, [focusRegionKode])

  useEffect(() => {
    getWilayah().then(list => {
      const kabKota = list.filter(w => w.tingkat_wilayah === 'Kabupaten/Kota')
      if (kabKota && kabKota.length > 0) {
        setWilayahList(kabKota)
      }
    }).catch(() => {
      setWilayahList(REGIONS_33)
    })
  }, [])

  useEffect(() => {
    setLoading(true)
    getTren(indikator)
      .then(res => {
        if (res && res.wilayah && res.wilayah.length > 0) {
          setData(res)
          if (!inspectedRegion) {
            setInspectedRegion(res.wilayah[0])
          }
        } else {
          setData(generateFallbackTren(indikator))
        }
      })
      .catch(err => {
        console.warn('getTren unavailable, using fallback', err)
        setData(generateFallbackTren(indikator))
      })
      .finally(() => setLoading(false))
  }, [indikator])

  // Filtered regions for chart
  const selectedRegionsData = useMemo(() => {
    if (!data?.wilayah) return []
    return data.wilayah.filter(w => selectedWilayah.includes(w.kode_wilayah))
  }, [data, selectedWilayah])

  // Summary statistics for ML Modeling Cards
  const stats = useMemo(() => {
    if (!data?.wilayah || data.wilayah.length === 0) return null
    const all = data.wilayah
    const avgSlope = (all.reduce((acc, curr) => acc + (curr.slope || 0), 0) / all.length).toFixed(3)
    const avgR2 = (all.reduce((acc, curr) => acc + (curr.r2_score || 0), 0) / all.length).toFixed(2)
    const accelerating = all.filter(w => w.status_tren_ml === 'Tumbuh' || w.status_tren_ml === 'Membaik').length
    const slowing = all.filter(w => w.status_tren_ml === 'Berisiko Melambat' || w.status_tren_ml === 'Berisiko Memburuk').length

    const sortedBySlope = [...all].sort((a, b) => b.slope - a.slope)
    const topAcceleration = sortedBySlope[0]
    const lowestSlope = sortedBySlope[sortedBySlope.length - 1]

    return {
      avgSlope,
      avgR2,
      accelerating,
      slowing,
      topAcceleration,
      lowestSlope,
    }
  }, [data])

  const filterSpec = useMemo(() => getEffectiveLabels({
    horizon,
    startYear,
    endYear,
    includeForecast: showMLProjection,
  }), [horizon, startYear, endYear, showMLProjection])

  const chartLabels = filterSpec.labels

  // Build Chart Datasets respecting Max / 3Yrs / Custom Period
  const chartData = useMemo(() => {
    const datasets = []

    // 1. Regional Datasets
    selectedRegionsData.forEach((w, i) => {
      const color = PALETTE[i % PALETTE.length]
      const rawPoints = w.data || []
      const actualMap = new Map(rawPoints.filter(d => d.tahun <= 2025).map(d => [d.tahun, d.nilai]))
      const actualPoints = chartLabels.map(y => (y <= 2025 ? (actualMap.get(y) ?? null) : null))

      datasets.push({
        label: w.nama_wilayah,
        data: actualPoints,
        borderColor: color,
        backgroundColor: color + '18',
        tension: 0.3,
        pointRadius: 3.5,
        pointHoverRadius: 6,
        borderWidth: 2.3,
      })

      if (showMLProjection && chartLabels.includes(2026) && w.fitted_data) {
        const fittedMap = new Map(w.fitted_data.map(d => [d.tahun, d.nilai]))
        const fittedPoints = chartLabels.map(y => fittedMap.get(y) ?? null)
        datasets.push({
          label: `${w.nama_wilayah} (Proyeksi 2026)`,
          data: fittedPoints,
          borderColor: color,
          backgroundColor: 'transparent',
          borderDash: [5, 5],
          pointRadius: chartLabels.map(y => (y === 2026 ? 6 : 1.5)),
          pointBackgroundColor: color,
          pointBorderColor: '#ffffff',
          pointBorderWidth: 1.5,
          borderWidth: 1.6,
        })
      }
    })

    // 2. Provincial Benchmark Trend
    if (showProvinsiBenchmark && data?.provinsi_trend) {
      const prov = data.provinsi_trend
      const provRaw = prov.data || []
      const provActualMap = new Map(provRaw.filter(d => d.tahun <= 2025).map(d => [d.tahun, d.nilai]))
      const provActualPoints = chartLabels.map(y => (y <= 2025 ? (provActualMap.get(y) ?? null) : null))

      datasets.unshift({
        label: 'Rata-rata Provinsi Sumut',
        data: provActualPoints,
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.08)',
        tension: 0.3,
        pointRadius: 4.5,
        pointHoverRadius: 7,
        borderWidth: 2.8,
        order: 0,
      })

      if (showMLProjection && chartLabels.includes(2026) && prov.fitted_data) {
        const provFittedMap = new Map(prov.fitted_data.map(d => [d.tahun, d.nilai]))
        datasets.unshift({
          label: 'Rata-rata Sumut (Proyeksi 2026)',
          data: chartLabels.map(y => provFittedMap.get(y) ?? null),
          borderColor: '#d97706',
          backgroundColor: 'transparent',
          borderDash: [6, 4],
          pointRadius: chartLabels.map(y => (y === 2026 ? 6 : 0)),
          pointBackgroundColor: '#d97706',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          borderWidth: 2,
          order: 0,
        })
      }
    }

    return { labels: chartLabels, datasets }
  }, [selectedRegionsData, data, chartLabels, showMLProjection, showProvinsiBenchmark])

  const toggleWilayah = (kode) => {
    setSelectedWilayah(prev =>
      prev.includes(kode)
        ? prev.filter(k => k !== kode)
        : prev.length < 10 ? [...prev, kode] : prev
    )
  }

  const selectTop5 = () => {
    if (data?.wilayah) {
      const sorted = [...data.wilayah].sort((a, b) => (b.slope || 0) - (a.slope || 0))
      setSelectedWilayah(sorted.slice(0, 5).map(w => w.kode_wilayah))
    }
  }

  const selectBottom5 = () => {
    if (data?.wilayah) {
      const sorted = [...data.wilayah].sort((a, b) => (a.slope || 0) - (b.slope || 0))
      setSelectedWilayah(sorted.slice(0, 5).map(w => w.kode_wilayah))
    }
  }

  const selectNias = () => {
    const nias = wilayahList.filter(w => w.nama_wilayah.toUpperCase().includes('NIAS'))
    setSelectedWilayah(nias.slice(0, 10).map(w => w.kode_wilayah))
  }

  const selectMetro = () => {
    const metro = wilayahList.filter(w =>
      ['MEDAN', 'BINJAI', 'DELI SERDANG', 'TEBING TINGGI'].some(k => w.nama_wilayah.toUpperCase().includes(k))
    )
    setSelectedWilayah(metro.slice(0, 10).map(w => w.kode_wilayah))
  }

  const resetSelection = () => {
    setSelectedWilayah([])
  }

  const getClusterGroup = (name) => {
    const n = name.toUpperCase()
    if (n.includes('NIAS') || n.includes('GUNUNGSITOLI')) return 'nias'
    if (['MEDAN', 'BINJAI', 'DELI SERDANG', 'TEBING TINGGI'].some(k => n.includes(k))) return 'metro'
    if (['ASAHAN', 'BATU BARA', 'LABUHAN BATU', 'TANJUNG BALAI', 'SERDANG BEDAGAI'].some(k => n.includes(k))) return 'timur'
    if (['TOBA', 'SAMOSIR', 'KARO', 'DAIRI', 'SIMALUNGUN', 'HUMBANG', 'TAPANULI UTARA', 'PAKPAK', 'PEMATANG SIANTAR'].some(k => n.includes(k))) return 'tinggi'
    return 'barat'
  }

  const filteredRegionChips = useMemo(() => {
    return wilayahList.filter(w => {
      const matchSearch = w.nama_wilayah.toLowerCase().includes(regionSearch.toLowerCase())
      const matchCluster = clusterFilter === 'all' || getClusterGroup(w.nama_wilayah) === clusterFilter
      return matchSearch && matchCluster
    })
  }, [wilayahList, regionSearch, clusterFilter])

  // Filter Table by Status and Search
  const filteredTable = useMemo(() => {
    if (!data?.wilayah) return []
    return data.wilayah.filter(w => {
      const matchSearch = w.nama_wilayah.toLowerCase().includes(searchTable.toLowerCase())
      if (statusFilter === 'all') return matchSearch
      return matchSearch && w.status_tren_ml === statusFilter
    })
  }, [data, searchTable, statusFilter])

  if (loading && !data) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <span className="loading-text">Menjalankan pemodelan regresi tren dan proyeksi ML...</span>
      </div>
    )
  }

  return (
    <>
      {/* ML Modeling Stat Cards */}
      {stats && (
        <div className="stats-grid">
          <div className="stat-card blue">
            <div className="stat-icon" style={{ display: 'inline-flex', padding: 6, borderRadius: 6, background: 'rgba(59,130,246,0.1)' }}>
              <IconTrend size={18} color="var(--accent-blue)" />
            </div>
            <div className="stat-label">Rata-rata Perubahan per Tahun</div>
            <div className="stat-value">{stats.avgSlope > 0 ? `+${stats.avgSlope}` : stats.avgSlope}</div>
            <div className="stat-detail">Rata-rata laju perubahan antarwilayah per tahun</div>
          </div>

          <div className="stat-card green">
            <div className="stat-icon" style={{ display: 'inline-flex', padding: 6, borderRadius: 6, background: 'rgba(16,185,129,0.1)' }}>
              <IconCheck size={18} color="#10b981" />
            </div>
            <div className="stat-label">Kestabilan Tren Rata-rata (R²)</div>
            <div className="stat-value">{stats.avgR2}</div>
            <div className="stat-detail">Tingkat konsistensi pola historis ({data?.wilayah?.length} wilayah)</div>
          </div>

          <div className="stat-card yellow">
            <div className="stat-icon" style={{ display: 'inline-flex', padding: 6, borderRadius: 6, background: 'rgba(245,158,11,0.1)' }}>
              <IconPrediction size={18} color="var(--accent-yellow)" />
            </div>
            <div className="stat-label">Pertumbuhan Tercepat</div>
            <div className="stat-value" style={{ fontSize: '1.25rem' }}>{stats.topAcceleration?.nama_wilayah}</div>
            <div className="stat-detail">
              Laju: <strong>+{stats.topAcceleration?.slope} {data?.satuan}/thn</strong> (Kestabilan: {stats.topAcceleration?.r2_score})
            </div>
          </div>

          <div className="stat-card red">
            <div className="stat-icon" style={{ display: 'inline-flex', padding: 6, borderRadius: 6, background: 'rgba(239,68,68,0.1)' }}>
              <IconAlert size={18} color="#ef4444" />
            </div>
            <div className="stat-label">Wilayah Tren Rentan / Perlambatan</div>
            <div className="stat-value" style={{ fontSize: '1.25rem' }}>{stats.lowestSlope?.nama_wilayah}</div>
            <div className="stat-detail">
              Laju: <strong>{stats.lowestSlope?.slope} {data?.satuan}/thn</strong> ({stats.slowing} wilayah melambat)
            </div>
          </div>
        </div>
      )}

      {/* Main Controls Card */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 14 }}>
          <div className="filter-group">
            <span className="filter-label" style={{ fontWeight: 600 }}>Pilih Indikator Makro:</span>
            <select
              className="select-control"
              style={{ fontWeight: 600, minWidth: 260 }}
              value={indikator}
              onChange={e => setIndikator(e.target.value)}
            >
              {INDIKATOR_OPTIONS.map(o => (
                <option key={o.key} value={o.key}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Modeling Option Checkboxes */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', cursor: 'pointer', userSelect: 'none' }}>
              <input
                type="checkbox"
                checked={showMLProjection}
                onChange={e => setShowMLProjection(e.target.checked)}
                style={{ accentColor: 'var(--accent-blue)', width: 15, height: 15 }}
              />
              <span style={{ fontWeight: 600, color: showMLProjection ? 'var(--accent-blue)' : 'var(--text-secondary)' }}>
                Garis Regresi & Proyeksi 2026
              </span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', cursor: 'pointer', userSelect: 'none' }}>
              <input
                type="checkbox"
                checked={showProvinsiBenchmark}
                onChange={e => setShowProvinsiBenchmark(e.target.checked)}
                style={{ accentColor: '#b45309', width: 15, height: 15 }}
              />
              <span style={{ fontWeight: 600, color: showProvinsiBenchmark ? '#b45309' : 'var(--text-secondary)' }}>
                Benchmark Rata-rata Provinsi Sumut
              </span>
            </label>
          </div>
        </div>

        {/* Period Filter Bar (Max, 3Yrs, Pilih Periode) */}
        <div className="period-toolbar" style={{ marginBottom: 0 }}>
          <div className="toolbar-cluster">
            <span className="toolbar-label">Rentang:</span>
            <div className="seg-group" role="group" aria-label="Preset rentang waktu">
              <button
                type="button"
                className={`seg-btn ${horizon === 'max' ? 'active' : ''}`}
                onClick={() => { setHorizon('max'); setStartYear(2016); setEndYear(2026) }}
              >
                Max (2016–2026)
              </button>
              <button
                type="button"
                className={`seg-btn ${horizon === '3yrs' ? 'active' : ''}`}
                onClick={() => { setHorizon('3yrs'); setStartYear(2023); setEndYear(2026) }}
              >
                3Yrs (2023–2026)
              </button>
              <button
                type="button"
                className={`seg-btn ${horizon === 'custom' ? 'active' : ''}`}
                onClick={() => setHorizon('custom')}
              >
                Pilih Periode
              </button>
            </div>

            {horizon === 'custom' && (
              <div className="toolbar-cluster" style={{ gap: 6 }}>
                <select
                  className="period-select-inline"
                  value={startYear}
                  onChange={(e) => setStartYear(Number(e.target.value))}
                  aria-label="Tahun mulai"
                >
                  {ALL_YEARS_WITH_FORECAST.map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>s.d.</span>
                <select
                  className="period-select-inline"
                  value={endYear}
                  onChange={(e) => setEndYear(Number(e.target.value))}
                  aria-label="Tahun akhir"
                >
                  {ALL_YEARS_WITH_FORECAST.map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="toolbar-cluster">
            <button
              type="button"
              className="inline-link-btn"
              onClick={() => {
                const labels = chartData.labels || []
                const rows = labels.map((lbl, idx) => {
                  const rowObj = { periode: lbl }
                  ;(chartData.datasets || []).forEach(ds => {
                    rowObj[ds.label] = ds.data[idx] ?? ''
                  })
                  return rowObj
                })
                const cols = [
                  { label: 'Periode', key: 'periode' },
                  ...(chartData.datasets || []).map(ds => ({ label: ds.label, key: ds.label })),
                ]
                downloadCsv(`tren_${indikator}_${horizon}`, cols, rows)
              }}
            >
              Unduh CSV
            </button>
          </div>
        </div>
      </div>

      {/* Multi-Region Line Chart */}
      <div className="chart-container">
        <div className="chart-header">
          <div>
            <span className="chart-title">
              Visualisasi Tren & Proyeksi: {data?.label}
            </span>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              Garis padat = Data Historis Aktual BPS | Garis putus-putus = Model Regresi & Proyeksi 2026
            </div>
          </div>
          <span className="filter-label mono-num" style={{ fontSize: '0.76rem' }}>
            {selectedRegionsData.length} wilayah aktif
          </span>
        </div>
        <div className="chart-body" style={{ height: 420 }}>
          {chartData.datasets.length > 0 ? (
          <Line
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: 'bottom',
                  labels: {
                    color: chartTheme.textSecondary,
                    font: { family: 'inherit', size: 11 },
                    boxWidth: 14,
                    padding: 10,
                  },
                },
                tooltip: {
                  backgroundColor: chartTheme.tooltipBg,
                  borderColor: chartTheme.tooltipBorder,
                  borderWidth: 1,
                  titleColor: chartTheme.tooltipTitle,
                  bodyColor: chartTheme.tooltipBody,
                  callbacks: {
                    label: (context) => {
                      const val = context.parsed.y !== null ? context.parsed.y : '-'
                      const u = data?.satuan || ''
                      return ` ${context.dataset.label}: ${val} ${u}`
                    }
                  }
                },
              },
              scales: {
                x: {
                  ticks: { color: chartTheme.textMuted, font: { family: "'JetBrains Mono', monospace", size: 11 } },
                  grid: { color: chartTheme.gridColor },
                },
                y: {
                  ticks: { color: chartTheme.textMuted, font: { family: "'JetBrains Mono', monospace", size: 11 } },
                  grid: { color: chartTheme.gridColor },
                },
              },
            }}
          />
          ) : (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.84rem', textAlign: 'center', padding: 24 }}>
              Pilih minimal satu wilayah atau aktifkan benchmark provinsi untuk menampilkan grafik.
            </div>
          )}
        </div>
      </div>

      {/* Modern Classy Region Selector Panel */}
      <div className="card region-selector-panel">
        <div className="region-selector-header">
          <div className="region-selector-title-block">
            <h4 className="card-heading">Pilih Wilayah untuk Menampilkan Grafik</h4>
            <span className="selection-count-pill">
              Terpilih: <strong>{selectedWilayah.length}</strong> dari 10 daerah maksimal
            </span>
          </div>

          {/* Quick Presets */}
          <div className="presets-action-row">
            <button type="button" className="preset-pill-btn" onClick={selectTop5}>
              5 Pertumbuhan Tertinggi
            </button>
            <button type="button" className="preset-pill-btn" onClick={selectBottom5}>
              5 Daerah Terendah
            </button>
            <button type="button" className="preset-pill-btn" onClick={selectMetro}>
              Wilayah Perkotaan
            </button>
            <button type="button" className="preset-pill-btn" onClick={selectNias}>
              Kepulauan Nias
            </button>
          </div>
        </div>

        {/* Search & Cluster Filter Row */}
        <div className="region-filter-controls">
          <div className="search-box-wrapper">
            <input
              type="text"
              className="region-search-input"
              placeholder="Cari nama kabupaten atau kota..."
              value={regionSearch}
              onChange={(e) => setRegionSearch(e.target.value)}
            />
            {regionSearch && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setRegionSearch('')}
              >
                ×
              </button>
            )}
          </div>

          <div className="cluster-tabs-row">
            {[
              { key: 'all', label: 'Semua (33)' },
              { key: 'metro', label: 'Perkotaan (4)' },
              { key: 'timur', label: 'Pantai Timur (7)' },
              { key: 'tinggi', label: 'Dataran Tinggi (9)' },
              { key: 'barat', label: 'Pantai Barat (7)' },
              { key: 'nias', label: 'Kep. Nias (5)' },
            ].map(c => (
              <button
                key={c.key}
                type="button"
                className={`cluster-filter-btn ${clusterFilter === c.key ? 'active' : ''}`}
                onClick={() => setClusterFilter(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Regions Shelf */}
        <div className="selected-shelf">
          <div className="selected-shelf-main">
            <span className="selected-shelf-label">
              Wilayah Terpilih ({selectedWilayah.length}/10):
            </span>
            <div className="selected-tags-flow">
              {selectedWilayah.length === 0 ? (
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Belum ada daerah dipilih. Klik nama kabupaten/kota di bawah untuk memunculkan grafiknya.
                </span>
              ) : (
                selectedWilayah.map((kode, idx) => {
                  const w = wilayahList.find(item => item.kode_wilayah === kode)
                  if (!w) return null
                  const color = PALETTE[idx % PALETTE.length]
                  return (
                    <span key={kode} className="active-region-tag" style={{ borderColor: color }}>
                      <span className="tag-color-dot" style={{ backgroundColor: color }} />
                      <span className="tag-name">{w.nama_wilayah}</span>
                      <button
                        type="button"
                        className="tag-remove-btn"
                        onClick={() => toggleWilayah(kode)}
                        aria-label={`Hapus ${w.nama_wilayah}`}
                      >
                        ×
                      </button>
                    </span>
                  )
                })
              )}
            </div>
          </div>

          {selectedWilayah.length > 0 && (
            <button
              type="button"
              className="shelf-clear-btn"
              onClick={resetSelection}
              title="Kosongkan pilihan daerah"
            >
              Hapus Pilihan
            </button>
          )}
        </div>

        {/* Filtered Region Chips Grid */}
        <div className="region-chips-grid">
          {filteredRegionChips.map(w => {
            const isSelected = selectedWilayah.includes(w.kode_wilayah)
            const colorIdx = selectedWilayah.indexOf(w.kode_wilayah)
            const chipColor = colorIdx >= 0 ? PALETTE[colorIdx % PALETTE.length] : null

            return (
              <button
                key={w.kode_wilayah}
                type="button"
                className={`classy-region-chip ${isSelected ? 'selected' : ''}`}
                onClick={() => toggleWilayah(w.kode_wilayah)}
                style={{
                  borderColor: isSelected && chipColor ? chipColor : undefined,
                  boxShadow: isSelected && chipColor ? `0 0 10px ${chipColor}33` : undefined
                }}
              >
                <span
                  className="chip-status-dot"
                  style={{ backgroundColor: isSelected ? chipColor || '#2563eb' : 'transparent' }}
                />
                <span className="chip-label">{w.nama_wilayah}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Regresi & Proyeksi Inspector Modal / Panel */}
      {inspectedRegion && (
        <div id="inspector-panel" className="card" style={{ marginBottom: 20, border: '1px solid rgba(37, 99, 235, 0.35)', background: 'rgba(37, 99, 235, 0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="card-title" style={{ color: 'var(--accent-blue)', marginBottom: 0 }}>
                  Detail Tren & Perkiraan: {inspectedRegion.nama_wilayah}
                </span>
                <span className={`badge ${inspectedRegion.status_tren_ml === 'Tumbuh' || inspectedRegion.status_tren_ml === 'Membaik' ? 'badge-green' :
                    inspectedRegion.status_tren_ml === 'Stagnan' ? 'badge-yellow' : 'badge-red'
                  }`}>
                  {inspectedRegion.status_tren_ml}
                </span>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                Rincian laju perubahan tahunan dan perbandingan perkiraan capaian tahun 2026
              </div>
            </div>
            <button
              type="button"
              className="classy-btn secondary"
              onClick={() => setInspectedRegion(null)}
              style={{ fontSize: '0.75rem', padding: '5px 12px' }}
            >
              Tutup Panel
            </button>
          </div>

          <div className="grid-3" style={{ marginBottom: 16 }}>
            <div style={{ background: 'var(--bg-card)', padding: '12px 14px', borderRadius: 8, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Laju Perubahan per Tahun</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: inspectedRegion.slope >= 0 ? '#10b981' : '#ef4444', marginTop: 4 }}>
                {inspectedRegion.slope > 0 ? `+${inspectedRegion.slope}` : inspectedRegion.slope} {inspectedRegion.satuan}/tahun
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 4 }}>
                {inspectedRegion.slope > 0 ? 'Rata-rata pertumbuhan meningkat tiap tahun' : inspectedRegion.slope < 0 ? 'Rata-rata pertumbuhan menurun tiap tahun' : 'Pertumbuhan cenderung tetap'}
              </div>
            </div>

            <div style={{ background: 'var(--bg-card)', padding: '12px 14px', borderRadius: 8, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Kestabilan Tren (R²)</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent-blue)', marginTop: 4 }}>
                {inspectedRegion.r2_score} ({((inspectedRegion.r2_score || 0) * 100).toFixed(0)}%)
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 4 }}>
                {inspectedRegion.r2_score >= 0.7 ? 'Pola pertumbuhan relatif stabil dan teratur' : 'Pola pertumbuhan cukup bervariasi antar tahun'}
              </div>
            </div>

            <div style={{ background: 'var(--bg-card)', padding: '12px 14px', borderRadius: 8, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Perkiraan Capaian 2026</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#f59e0b', marginTop: 4 }}>
                {inspectedRegion.proyeksi_linear_2026} {inspectedRegion.satuan}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 4 }}>
                Rata-rata 3 tahun terakhir: {inspectedRegion.proyeksi_wma3_2026} {inspectedRegion.satuan}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comprehensive Tren Table */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div className="card-title" style={{ marginBottom: 2 }}>
              Daftar Tren & Perkiraan 33 Kabupaten/Kota
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Klik baris tabel atau tombol "Lihat Detail" untuk memeriksa rincian tren daerah pada panel atas
            </span>
          </div>

          <div className="controls-row">
            <input
              type="text"
              className="select-control"
              placeholder="Cari nama wilayah..."
              value={searchTable}
              onChange={e => setSearchTable(e.target.value)}
              style={{ width: 180 }}
            />
            <select
              className="select-control"
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="all">Semua Status Tren ({data?.wilayah?.length})</option>
              <option value="Tumbuh">Tumbuh / Membaik</option>
              <option value="Stagnan">Stagnan</option>
              <option value="Berisiko Melambat">Berisiko Melambat</option>
              <option value="Berisiko Memburuk">Berisiko Memburuk</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Kabupaten / Kota</th>
                <th>Status Tren</th>
                <th>Laju Tahunan</th>
                <th>Nilai Terakhir</th>
                <th>Perkiraan 2026 (Model Tren)</th>
                <th>Perkiraan 2026 (Rata-rata 3 Thn)</th>
                <th>Kestabilan (R²)</th>
                <th>Rincian</th>
              </tr>
            </thead>
            <tbody>
              {filteredTable.map(w => {
                const isTumbuh = w.status_tren_ml === 'Tumbuh' || w.status_tren_ml === 'Membaik'
                const isBerisiko = w.status_tren_ml === 'Berisiko Melambat' || w.status_tren_ml === 'Berisiko Memburuk'
                const badgeClass = isTumbuh ? 'badge-green' : isBerisiko ? 'badge-red' : 'badge-yellow'
                const lastVal = w.data && w.data.length > 0 ? w.data[w.data.length - 1].nilai : '-'

                return (
                  <tr
                    key={w.kode_wilayah}
                    style={{
                      background: inspectedRegion?.kode_wilayah === w.kode_wilayah ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      setInspectedRegion(w)
                      const el = document.getElementById('inspector-panel')
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
                    }}
                  >
                    <td style={{ fontWeight: 600 }}>{w.nama_wilayah}</td>
                    <td>
                      <span className={`badge ${badgeClass}`}>
                        {w.status_tren_ml}
                      </span>
                    </td>
                    <td style={{
                      fontWeight: 700,
                      color: w.slope > 0 ? '#10b981' : w.slope < 0 ? '#ef4444' : '#f59e0b'
                    }}>
                      {w.slope > 0 ? `+${w.slope}` : w.slope} {w.satuan}/thn
                    </td>
                    <td style={{ fontWeight: 600 }}>
                      {lastVal} {w.satuan}
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--accent-blue)' }}>
                      {w.proyeksi_linear_2026} {w.satuan}
                    </td>
                    <td style={{ fontWeight: 600, color: '#f59e0b' }}>
                      {w.proyeksi_wma3_2026} {w.satuan}
                    </td>
                    <td>
                      <span style={{ fontFamily: 'monospace', fontWeight: 600 }}>
                        {w.r2_score}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="classy-btn secondary"
                        style={{
                          padding: '4px 10px',
                          fontSize: '0.72rem',
                          background: inspectedRegion?.kode_wilayah === w.kode_wilayah ? 'var(--accent-blue)' : 'rgba(100, 116, 139, 0.15)',
                          color: inspectedRegion?.kode_wilayah === w.kode_wilayah ? '#ffffff' : 'var(--text-primary)'
                        }}
                        onClick={(e) => {
                          e.stopPropagation()
                          setInspectedRegion(w)
                          const el = document.getElementById('inspector-panel')
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
                        }}
                      >
                        Lihat Detail
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
import { useState, useEffect, useMemo } from 'react'
import { getOverview, getTren } from '../services/api'
import {
  DEFAULT_OVERVIEW_DATA,
  DEFAULT_TREN_PERTUMBUHAN,
  REGIONS_33,
  HISTORICAL_TREND_DATA,
} from '../data/fallbackData'
import { getChartTheme } from '../utils/chartTheme'
import { ALL_YEARS_WITH_FORECAST, getEffectiveLabels } from '../utils/seriesFilter'
import { downloadCsv } from '../utils/exportCsv'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const INDIKATOR_CHOICES = [
  { key: 'pertumbuhan', label: 'Pertumbuhan Ekonomi (LPE %)', unit: '%' },
  { key: 'kemiskinan', label: 'Persentase Kemiskinan (%)', unit: '%' },
  { key: 'ipm_lf', label: 'Indeks Pembangunan Manusia (IPM)', unit: 'Poin' },
  { key: 'pdrb_adhk', label: 'PDRB ADHK (Miliar Rp)', unit: 'Miliar Rp' },
  { key: 'pdrb_perkapita_adhk', label: 'PDRB per Kapita ADHK (Ribu Rp)', unit: 'Ribu Rp' },
  { key: 'tpt', label: 'Tingkat Pengangguran Terbuka (%)', unit: '%' },
  { key: 'tpak', label: 'Partisipasi Angkatan Kerja (%)', unit: '%' },
]

function buildLocalTrenFallback(indKey) {
  if (indKey === 'pertumbuhan' && DEFAULT_TREN_PERTUMBUHAN?.wilayah?.length) {
    return DEFAULT_TREN_PERTUMBUHAN
  }
  const years = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
  const isRateOrIdx = ['pertumbuhan', 'kemiskinan', 'tpt', 'tpak', 'ipm_lf'].includes(indKey)
  const meta = INDIKATOR_CHOICES.find(i => i.key === indKey) || INDIKATOR_CHOICES[0]

  const wilayah = REGIONS_33.map(r => {
    const s = HISTORICAL_TREND_DATA?.[String(r.kode_wilayah)]?.series || {}
    const pts = years.map(y => ({
      tahun: y,
      nilai: s[String(y)]?.[indKey] ?? null,
    })).filter(p => p.nilai !== null)

    const yoy = []
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1].nilai
      const curr = pts[i].nilai
      const d = isRateOrIdx ? (curr - prev) : (prev ? ((curr - prev) / prev) * 100 : null)
      if (d !== null) yoy.push({ tahun: pts[i].tahun, nilai: +d.toFixed(2) })
    }
    const lastVal = pts[pts.length - 1]?.nilai ?? null
    const proj26 = indKey === 'pertumbuhan' ? r.prediksi_2026 : lastVal
    if (indKey === 'pertumbuhan' && proj26 !== null && lastVal !== null) {
      yoy.push({ tahun: 2026, nilai: +(proj26 - lastVal).toFixed(2), is_forecast: true })
    }
    return {
      kode_wilayah: r.kode_wilayah,
      nama_wilayah: r.nama_wilayah,
      data: pts,
      yoy_data: yoy,
      proyeksi_dataset_2026: indKey === 'pertumbuhan' ? r.prediksi_2026 : null,
      proyeksi_linear_2026: indKey === 'pertumbuhan' ? r.prediksi_ols_2026 : proj26,
      proyeksi_wma3_2026: indKey === 'pertumbuhan' ? r.prediksi_wma3_2026 : proj26,
      prediksi_risiko_ml: r.prediksi_risiko_ml,
      probabilitas_risiko_ml: r.probabilitas_risiko_ml,
      sektor_dominan_nama: r.sektor_dominan_nama,
    }
  })

  const provData = years.map(y => {
    const vals = wilayah.map(w => w.data.find(d => d.tahun === y)?.nilai).filter(v => v !== undefined && v !== null)
    const mean = vals.length ? +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2) : null
    return { tahun: y, nilai: mean }
  }).filter(p => p.nilai !== null)

  const provYoy = []
  for (let i = 1; i < provData.length; i++) {
    const prev = provData[i - 1].nilai
    const curr = provData[i].nilai
    const d = isRateOrIdx ? (curr - prev) : (prev ? ((curr - prev) / prev) * 100 : null)
    if (d !== null) provYoy.push({ tahun: provData[i].tahun, nilai: +d.toFixed(2) })
  }
  const provProj = indKey === 'pertumbuhan' ? (DEFAULT_OVERVIEW_DATA.proyeksi_2026?.wma3 ?? DEFAULT_OVERVIEW_DATA.proyeksi_2026?.rata_rata_3) : null
  if (provProj !== null && provData.length) {
    provYoy.push({ tahun: 2026, nilai: +(provProj - provData[provData.length - 1].nilai).toFixed(2), is_forecast: true })
  }

  return {
    indikator: indKey,
    label: meta.label,
    satuan: meta.unit,
    yoy_unit: isRateOrIdx ? 'pp' : '% YoY',
    provinsi_trend: {
      nama_wilayah: 'Rata-rata 33 Kab/Kota Sumut',
      data: provData,
      yoy_data: provYoy,
      proyeksi_dataset_2026: provProj,
      proyeksi_linear_2026: indKey === 'pertumbuhan' ? DEFAULT_OVERVIEW_DATA.proyeksi_2026?.ols : provData[provData.length - 1]?.nilai,
    },
    wilayah,
  }
}

export default function Dashboard({ onNavigate, onOpenRegion, theme = 'light' }) {
  const [overview, setOverview] = useState(DEFAULT_OVERVIEW_DATA)
  const [indikator, setIndikator] = useState('pertumbuhan')
  const [selectedKode, setSelectedKode] = useState('all')
  const [trenData, setTrenData] = useState(DEFAULT_TREN_PERTUMBUHAN)

  // Period filter controls: Max, 3Yrs, Pilih Periode
  const [horizon, setHorizon] = useState('max') // 'max' | '3yrs' | 'custom'
  const [startYear, setStartYear] = useState(2016)
  const [endYear, setEndYear] = useState(2026)
  const [showForecast, setShowForecast] = useState(true)
  const [spotlightKode, setSpotlightKode] = useState('sumut')
  const [rankTab, setRankTab] = useState('all') // 'all' | 'top' | 'low'

  const chartTheme = useMemo(() => getChartTheme(theme), [theme])

  useEffect(() => {
    getOverview()
      .then(res => { if (res?.rata_rata_indikator) setOverview(res) })
      .catch(() => {})
  }, [])

  useEffect(() => {
    getTren(indikator)
      .then(res => {
        if (res?.wilayah?.length) setTrenData(res)
        else setTrenData(buildLocalTrenFallback(indikator))
      })
      .catch(() => setTrenData(buildLocalTrenFallback(indikator)))
  }, [indikator])

  const avg = overview?.rata_rata_indikator || {}
  const mlDist = overview?.distribusi_risiko_ml || {}
  const proj2026 = overview?.proyeksi_2026 || {}
  const struktur = overview?.struktur_sektor_2025 || {}
  const sektor17 = overview?.sektor_17_2025 || []
  const daftarRisikoML = overview?.daftar_risiko_ml || []
  const berisikoList = daftarRisikoML.filter(r => r.prediksi_risiko_ml === 'Berisiko Melambat')

  const tahunHistory = overview?.pertumbuhan_tahunan || []
  const lpe2024 = tahunHistory.find(t => t.tahun === 2024)?.pertumbuhan
  const lpe2025 = avg.pertumbuhan ?? tahunHistory.find(t => t.tahun === 2025)?.pertumbuhan
  const delta25 = lpe2025 !== undefined && lpe2024 !== undefined ? +(lpe2025 - lpe2024).toFixed(2) : null

  // Disparity combined list: Top 5 + Bottom 5
  const disparityRows = useMemo(() => {
    const top = (overview?.top_pertumbuhan || []).map(r => ({ ...r, kelompok: 'Tertinggi' }))
    const bot = (overview?.bottom_pertumbuhan || []).map(r => ({ ...r, kelompok: 'Terendah' }))
    if (rankTab === 'top') return top
    if (rankTab === 'low') return bot
    return [...top, ...bot]
  }, [overview, rankTab])

  const maxLpeScale = useMemo(() => {
    const vals = [...(overview?.top_pertumbuhan || []), ...(overview?.bottom_pertumbuhan || [])].map(r => Number(r.pertumbuhan) || 0)
    return Math.max(6, ...vals)
  }, [overview])

  const spotlightChips = useMemo(() => {
    const picks = ['Medan', 'Deli Serdang', 'Nias', 'Binjai', 'Karo']
    return picks.map(name => REGIONS_33.find(r => r.nama_wilayah.toLowerCase().includes(name.toLowerCase()))).filter(Boolean)
  }, [])

  const spotlightInfo = useMemo(() => {
    if (spotlightKode === 'sumut') {
      return {
        isSumut: true,
        nama: 'Sumatera Utara (33 Daerah)',
        tag: `${overview?.tahun_awal || 2016}–${overview?.tahun_terbaru || 2025} BPS`,
        lpe: lpe2025 ?? 4.12,
        proj26: proj2026?.wma3 ?? proj2026?.rata_rata_3 ?? 4.36,
        delta: delta25,
        ipm: avg.ipm_lf ?? 75.41,
        kemiskinan: avg.kemiskinan ?? 9.08,
        risiko: `${mlDist['Tumbuh Resilien'] ?? 16} Resilien · ${mlDist['Berisiko Melambat'] ?? berisikoList.length} Berisiko`,
        isRisk: false,
      }
    }
    const r = REGIONS_33.find(x => String(x.kode_wilayah) === String(spotlightKode))
    if (!r) return null
    const d = r.lpe !== undefined && r.lpe_2024 !== undefined ? +(r.lpe - r.lpe_2024).toFixed(2) : null
    return {
      isSumut: false,
      kode: r.kode_wilayah,
      nama: r.nama_wilayah,
      tag: r.sektor_dominan_nama ? `${r.sektor_dominan_nama.split(',')[0]} (${r.sektor_dominan_share}%)` : 'Kabupaten/Kota',
      lpe: r.lpe,
      proj26: r.prediksi_2026,
      delta: d,
      ipm: r.ipm,
      kemiskinan: r.kemiskinan,
      risiko: r.prediksi_risiko_ml || 'Tumbuh Resilien',
      isRisk: r.prediksi_risiko_ml === 'Berisiko Melambat',
    }
  }, [spotlightKode, overview, lpe2025, proj2026, delta25, avg, mlDist, berisikoList])

  const filterSpec = useMemo(() => getEffectiveLabels({
    horizon,
    startYear,
    endYear,
    includeForecast: showForecast && indikator === 'pertumbuhan',
  }), [horizon, startYear, endYear, showForecast, indikator])

  const activeRegionObj = useMemo(() => {
    if (selectedKode === 'all' || !trenData?.wilayah) return null
    return trenData.wilayah.find(w => String(w.kode_wilayah) === String(selectedKode)) || null
  }, [selectedKode, trenData])

  const lineChartConfig = useMemo(() => {
    const labels = filterSpec.labels
    const datasets = []

    const buildSeriesDataset = (obj, seriesLabel, color, isDashedForecast = true) => {
      const rawPoints = obj?.data || []
      const mapActual = new Map(rawPoints.filter(d => d.tahun <= 2025).map(d => [d.tahun, d.nilai]))

      datasets.push({
        label: `${seriesLabel} (Aktual BPS)`,
        data: labels.map(y => (y <= 2025 ? (mapActual.get(y) ?? null) : null)),
        borderColor: color,
        backgroundColor: color === '#34547a' ? 'rgba(52, 84, 122, 0.08)' : 'transparent',
        borderWidth: 2.4,
        tension: 0.34,
        fill: color === '#34547a' && !activeRegionObj,
        pointRadius: 4,
        pointHoverRadius: 7,
      })

      if (showForecast && labels.includes(2026) && indikator === 'pertumbuhan') {
        const val2025 = mapActual.get(2025) ?? null
        const val2026 = obj?.proyeksi_dataset_2026 ?? obj?.proyeksi_linear_2026 ?? null
        if (val2025 !== null && val2026 !== null) {
          datasets.push({
            label: `${seriesLabel} (Proyeksi 2026: WMA-3)`,
            data: labels.map(y => (y === 2025 ? val2025 : y === 2026 ? val2026 : null)),
            borderColor: color,
            borderDash: isDashedForecast ? [5, 5] : undefined,
            borderWidth: 2.5,
            pointRadius: labels.map(y => (y === 2026 ? 6.5 : 0)),
            pointBackgroundColor: color,
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
          })
        }
      }
    }

    if (trenData?.provinsi_trend) {
      buildSeriesDataset(trenData.provinsi_trend, 'Rata-rata 33 Kab/Kota Sumut', '#34547a')
    }
    if (activeRegionObj) {
      buildSeriesDataset(activeRegionObj, activeRegionObj.nama_wilayah, '#a44242')
    }

    return { labels, datasets }
  }, [filterSpec, indikator, trenData, activeRegionObj, showForecast])

  const unitLabel = trenData?.satuan || '%'

  return (
    <div className="monitor-page">
      {/* 1. Asymmetric Playful Bento Hero Grid */}
      <section className="bento-hero-grid" aria-label="Sorotan indikator makroekonomi Sumatera Utara">
        {/* Kiri: Interactive Spotlight Card (klik chip wilayah untuk ganti fokus langsung) */}
        <div className="bento-pulse-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="bento-eyebrow-pill">
              SOROTAN KILAT · {spotlightInfo?.tag || 'BPS 2016–2025'}
            </span>
            {spotlightInfo && !spotlightInfo.isSumut && (
              <button
                type="button"
                className="inline-link-btn"
                onClick={() => onOpenRegion && onOpenRegion(spotlightInfo.kode)}
              >
                Profil 17 Sektor
              </button>
            )}
          </div>

          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 4 }}>
              {spotlightInfo?.nama}
            </div>
            <div className="bento-big-stat-row">
              <span className="bento-big-stat">
                {spotlightInfo?.lpe !== undefined ? `${spotlightInfo.lpe}%` : '4.29%'}
              </span>
              {spotlightInfo?.delta !== null && spotlightInfo?.delta !== undefined && (
                <span className={`bento-delta-pill ${spotlightInfo.delta >= 0 ? 'mint' : 'coral'}`}>
                  {spotlightInfo.delta >= 0 ? `+${spotlightInfo.delta}` : spotlightInfo.delta} pp YoY
                </span>
              )}
              <span className="bento-delta-pill amber">
                P2026: {spotlightInfo?.proj26 ?? '4.36'}%
              </span>
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 8 }}>
              IPM <strong className="mono-num" style={{ color: 'var(--text-primary)' }}>{spotlightInfo?.ipm}</strong>
              {' · '}Kemiskinan <strong className="mono-num" style={{ color: 'var(--text-primary)' }}>{spotlightInfo?.kemiskinan}%</strong>
              {' · '}Status ML:{' '}
              <strong style={{ color: spotlightInfo?.isRisk ? 'var(--accent-red)' : 'var(--accent-green)' }}>
                {spotlightInfo?.risiko}
              </strong>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: '0.69rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Ganti Sorotan Cepat:
              </span>
              {spotlightInfo && !spotlightInfo.isSumut && (
                <button
                  type="button"
                  style={{ fontSize: '0.71rem', fontWeight: 700, color: 'var(--accent-blue)' }}
                  onClick={() => setSelectedKode(String(spotlightInfo.kode))}
                >
                  + Bandingkan di Grafik
                </button>
              )}
            </div>
            <div className="quick-chip-row">
              <button
                type="button"
                className={`quick-chip ${spotlightKode === 'sumut' ? 'active' : ''}`}
                onClick={() => setSpotlightKode('sumut')}
              >
                Sumut (33 Daerah)
              </button>
              {spotlightChips.map(r => (
                <button
                  key={r.kode_wilayah}
                  type="button"
                  className={`quick-chip ${String(spotlightKode) === String(r.kode_wilayah) ? 'active' : ''}`}
                  onClick={() => setSpotlightKode(String(r.kode_wilayah))}
                >
                  {r.nama_wilayah.replace('Kota ', '').replace('Kabupaten ', '')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Kanan: 2x2 Tactile Color-Accented Bento Tiles */}
        <div className="bento-kpi-2x2">
          <div className="bento-tile tint-blue">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="toolbar-label">Laju Ekonomi Sumut 2025</span>
              <span className="bento-delta-pill mint" style={{ fontSize: '0.66rem', padding: '2px 8px' }}>
                Prov. 4.53%
              </span>
            </div>
            <div className="bento-tile-value">{lpe2025 !== undefined ? `${lpe2025}%` : '4.12%'}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              Rata-rata 33 kab/kota · Proyeksi 2026{' '}
              <strong className="mono-num">{proj2026?.wma3 ?? proj2026?.rata_rata_3 ?? 4.36}%</strong> (MAE 1.518 pp)
            </div>
          </div>

          <div
            className="bento-tile tint-coral interactive"
            onClick={() => onNavigate && onNavigate('prediksi')}
            title="Buka Studio Machine Learning & Simulator 16 Fitur"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="toolbar-label">Radar Risiko ML 2026</span>
              <span className="bento-delta-pill coral" style={{ fontSize: '0.66rem', padding: '2px 8px' }}>
                {mlDist['Berisiko Melambat'] ?? berisikoList.length} Berisiko
              </span>
            </div>
            <div className="bento-tile-value">
              {mlDist['Tumbuh Resilien'] ?? 21} <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-muted)' }}>Resilien / 33</span>
            </div>
            <div className="ml-dots-strip" aria-label="Peta titik 33 kabupaten/kota berisiko vs resilien">
              {Array.from({ length: 33 }).map((_, idx) => {
                const riskCount = mlDist['Berisiko Melambat'] ?? berisikoList.length
                return <span key={idx} className={`ml-dot ${idx < riskCount ? 'risk' : 'safe'}`} />
              })}
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-blue)' }}>
              Buka Simulator What-If (16 Fitur)
            </div>
          </div>

          <div className="bento-tile tint-mint">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="toolbar-label">Kesejahteraan & Tenaga Kerja</span>
              <span className="bento-delta-pill mint" style={{ fontSize: '0.66rem', padding: '2px 8px' }}>SP2020 LF</span>
            </div>
            <div className="bento-tile-value">
              IPM {avg.ipm_lf ?? 74.16}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              Kemiskinan <strong className="mono-num">{avg.kemiskinan ?? 9.57}%</strong> · TPT{' '}
              <strong className="mono-num">{avg.tpt ?? 4.71}%</strong> · TPAK <strong className="mono-num">{avg.tpak ?? 71.15}%</strong>
            </div>
          </div>

          <div
            className="bento-tile tint-amber interactive"
            onClick={() => onNavigate && onNavigate('prioritas')}
            title="Lihat prioritas 17 sektor PDRB"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="toolbar-label">Mesin Sektor Dominan</span>
              <span className="bento-delta-pill amber" style={{ fontSize: '0.66rem', padding: '2px 8px' }}>17 Sektor</span>
            </div>
            <div className="bento-tile-value">
              {struktur?.tersier?.share_persen ?? '46'}% <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-muted)' }}>Jasa Tersier</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              Primer <strong className="mono-num">{struktur?.primer?.share_persen ?? '—'}%</strong> · Sekunder{' '}
              <strong className="mono-num">{struktur?.sekunder?.share_persen ?? '—'}%</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Grafik Utama Deret Waktu & Proyeksi dengan Filter Periode */}
      <section className="card">
        <div className="chart-header" style={{ marginBottom: 12 }}>
          <div>
            <h2 className="card-heading">Lintasan Historis & Proyeksi Indikator (Line Chart)</h2>
            <p className="card-subheading">
              Eksplor rentang <strong style={{ color: 'var(--text-primary)' }}>Max</strong>, <strong style={{ color: 'var(--text-primary)' }}>3Yrs</strong>, atau <strong style={{ color: 'var(--text-primary)' }}>Pilih Periode</strong>.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <select
              className="select-control"
              value={indikator}
              onChange={(e) => setIndikator(e.target.value)}
              aria-label="Pilih indikator"
            >
              {INDIKATOR_CHOICES.map(opt => (
                <option key={opt.key} value={opt.key}>{opt.label}</option>
              ))}
            </select>
            <select
              className="select-control"
              value={selectedKode}
              onChange={(e) => setSelectedKode(e.target.value)}
              aria-label="Pilih wilayah pembanding"
            >
              <option value="all">Rata-rata 33 Kab/Kota Sumut</option>
              {REGIONS_33.map(r => (
                <option key={r.kode_wilayah} value={r.kode_wilayah}>
                  + Bandingkan: {r.nama_wilayah}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filter Toolbar: Periode, Max, 3Yrs, Custom Start-End */}
        <div className="period-toolbar">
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
            {indikator === 'pertumbuhan' && (
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <input
                  type="checkbox"
                  checked={showForecast}
                  onChange={(e) => setShowForecast(e.target.checked)}
                  style={{ accentColor: 'var(--accent-blue)' }}
                />
                <span>Proyeksi 2026</span>
              </label>
            )}

            <button
              type="button"
              className="inline-link-btn"
              onClick={() => {
                const labels = lineChartConfig.labels || []
                const rows = labels.map((lbl, idx) => {
                  const rowObj = { periode: lbl }
                  ;(lineChartConfig.datasets || []).forEach(ds => {
                    rowObj[ds.label] = ds.data[idx] ?? ''
                  })
                  return rowObj
                })
                const cols = [
                  { label: 'Periode', key: 'periode' },
                  ...(lineChartConfig.datasets || []).map(ds => ({ label: ds.label, key: ds.label })),
                ]
                downloadCsv(`sumut_${indikator}_${horizon}`, cols, rows)
              }}
              title="Ekspor seri grafik yang sedang tampil ke CSV"
            >
              Unduh CSV
            </button>
          </div>
        </div>

        <div className="chart-body" style={{ height: 320 }}>
          {lineChartConfig.datasets.length > 0 ? (
            <Line
              data={lineChartConfig}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                plugins: {
                  legend: {
                    position: 'top',
                    align: 'start',
                    labels: {
                      color: chartTheme.textSecondary,
                      font: { family: "'Plus Jakarta Sans', sans-serif", size: 11.5, weight: '600' },
                      boxWidth: 14,
                      usePointStyle: true,
                      padding: 16,
                    },
                  },
                  tooltip: {
                    backgroundColor: chartTheme.tooltipBg,
                    borderColor: chartTheme.tooltipBorder,
                    borderWidth: 1,
                    titleColor: chartTheme.tooltipTitle,
                    bodyColor: chartTheme.tooltipBody,
                    cornerRadius: 10,
                    padding: 10,
                    callbacks: {
                      label: (ctx) => {
                        const v = ctx.parsed.y
                        return v === null || v === undefined ? '' : ` ${ctx.dataset.label}: ${v} ${unitLabel}`
                      },
                    },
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
              Tidak ada titik observasi untuk rentang dan indikator ini.
            </div>
          )}
        </div>
      </section>

      {/* 3. Grid Bawah: Adu Cepat LPE Wilayah & Struktur Sektor + Watchlist ML */}
      <div className="grid-2">
        {/* Kiri: Interactive Horizontal Race-Bars (pengganti tabel kaku) */}
        <section className="card">
          <div className="chart-header" style={{ marginBottom: 12 }}>
            <div>
              <h3 className="card-heading">Peringkat & Disparitas Laju 2025 vs P2026</h3>
              <p className="card-subheading">Klik baris wilayah untuk membuka rincian 17 sektor & ekspor CSV</p>
            </div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
              <div className="seg-group" role="group" aria-label="Filter kelompok peringkat">
                {[
                  { key: 'all', label: 'Semua (10)' },
                  { key: 'top', label: 'Top 5' },
                  { key: 'low', label: 'Bottom 5' },
                ].map(t => (
                  <button
                    key={t.key}
                    type="button"
                    className={`seg-btn ${rankTab === t.key ? 'active' : ''}`}
                    onClick={() => setRankTab(t.key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <button type="button" className="inline-link-btn" onClick={() => onNavigate && onNavigate('perbandingan')}>
                Lihat 33 Daerah
              </button>
            </div>
          </div>

          <div className="race-list">
            {disparityRows.map((r, i) => {
              const isRisk = r.prediksi_risiko_ml === 'Berisiko Melambat'
              const isTop = r.kelompok === 'Tertinggi'
              const pct = Math.max(8, Math.min(100, ((Number(r.pertumbuhan) || 0) / maxLpeScale) * 100))
              const rankText = isTop ? `#${i + 1}` : `-${rankTab === 'low' ? i + 1 : i - 4}`
              return (
                <div
                  key={`${r.nama_wilayah}-${i}`}
                  className="race-row-card"
                  onClick={() => r.kode_wilayah && onOpenRegion && onOpenRegion(r.kode_wilayah)}
                  title="Klik untuk membuka profil 17 sektor wilayah"
                >
                  <div className={`race-rank-pill ${isTop ? 'top' : 'low'}`}>
                    {rankText}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {r.nama_wilayah}
                    </div>
                    <div style={{ fontSize: '0.69rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {r.sektor_dominan_nama ? `${r.sektor_dominan_nama.slice(0, 24)}${r.sektor_dominan_nama.length > 24 ? '…' : ''}` : r.kelompok}
                      {r.sektor_dominan_share_persen ? ` · ${r.sektor_dominan_share_persen}%` : ''}
                    </div>
                  </div>
                  <div className="race-bar-col">
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginBottom: 4 }}>
                      <span className="mono-num" style={{ fontWeight: 700, color: isTop ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                        2025: {r.pertumbuhan}%
                      </span>
                      <span className="mono-num" style={{ color: 'var(--text-muted)' }}>
                        P26: {r.prediksi_pertumbuhan ?? '—'}%
                      </span>
                    </div>
                    <div className="race-bar-track">
                      <div
                        className="race-bar-fill"
                        style={{
                          width: `${pct}%`,
                          background: isTop ? '#2c6e58' : '#a44242',
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <span className={`bento-delta-pill ${isRisk ? 'coral' : 'mint'}`} style={{ fontSize: '0.67rem', padding: '3px 9px' }}>
                      {isRisk ? 'Berisiko' : 'Resilien'}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Kanan: Struktur Sektor Primer/Sekunder/Tersier + Radar Risiko Meter Cards */}
        <section className="card">
          <div className="chart-header" style={{ marginBottom: 6 }}>
            <div>
              <h3 className="card-heading">Komposisi Sektor (2025) & Radar Risiko 2026</h3>
              <p className="card-subheading">Agregasi 17 sektor ADHK & probabilitas risiko Random Forest (nol leakage)</p>
            </div>
            <button type="button" className="inline-link-btn" onClick={() => onNavigate && onNavigate('prediksi')}>
              Buka Model ML
            </button>
          </div>

          <div className="sector-stack-bar" title="Primer / Sekunder / Tersier (2025)">
            <div className="sector-seg-primer" style={{ width: `${struktur?.primer?.share_persen || 25}%` }} />
            <div className="sector-seg-sekunder" style={{ width: `${struktur?.sekunder?.share_persen || 29}%` }} />
            <div className="sector-seg-tersier" style={{ width: `${struktur?.tersier?.share_persen || 46}%` }} />
          </div>

          <div className="sector-legend-grid">
            {[
              { key: 'primer', label: 'Primer (A-B)', dot: '#2c6e58', d: struktur?.primer },
              { key: 'sekunder', label: 'Sekunder (C-F)', dot: '#34547a', d: struktur?.sekunder },
              { key: 'tersier', label: 'Tersier (G-RSTU)', dot: '#b38236', d: struktur?.tersier },
            ].map(s => (
              <div key={s.key} className="sector-legend-item">
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', fontWeight: 600 }}>
                  <span className="sector-dot" style={{ background: s.dot }} />
                  {s.label}
                </div>
                <div className="mono-num" style={{ fontWeight: 700, fontSize: '0.96rem', marginTop: 3 }}>
                  {s.d?.share_persen ?? '—'}%
                  <span style={{ fontSize: '0.71rem', fontWeight: 600, color: 'var(--text-secondary)', marginLeft: 6 }}>
                    ({s.d?.pertumbuhan >= 0 ? `+${s.d?.pertumbuhan}` : s.d?.pertumbuhan ?? '—'}%)
                  </span>
                </div>
              </div>
            ))}
          </div>

          {sektor17.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14, alignItems: 'center' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Top 3 Sektor:
              </span>
              {sektor17.slice(0, 3).map(s => (
                <span key={s.kode} className="quick-chip" style={{ cursor: 'default', fontSize: '0.7rem', padding: '3px 9px' }}>
                  {s.nama.split(',')[0]} <strong className="mono-num">{s.share_persen}%</strong>
                </span>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span className="toolbar-label">
              Pantauan Risiko 2026: {berisikoList.length} Daerah Berisiko Melambat
            </span>
          </div>
          <div className="race-list">
            {berisikoList.slice(0, 6).map(r => {
              const probPct = Math.round((r.probabilitas_risiko_ml || 0) * 1000) / 10
              return (
                <div
                  key={r.kode_wilayah}
                  className="risk-watch-item"
                  onClick={() => onOpenRegion && onOpenRegion(r.kode_wilayah)}
                  title="Klik untuk membuka profil 17 sektor & proyeksi wilayah"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-primary)' }}>
                      {r.nama_wilayah}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="mono-num" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                        2025: <strong>{r.pertumbuhan_2025}%</strong> / P26: <strong>{r.prediksi_pertumbuhan}%</strong>
                      </span>
                      <span className="bento-delta-pill coral" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                        {probPct.toFixed(1)}% risiko
                      </span>
                    </div>
                  </div>
                  <div className="race-bar-track" style={{ height: 6 }}>
                    <div
                      className="race-bar-fill"
                      style={{
                        width: `${Math.min(100, Math.max(12, probPct))}%`,
                        background: '#a44242',
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
import { useState, useEffect, useMemo } from 'react'
import { getPerbandingan, getOverview, getFaktor } from '../services/api'
import { DEFAULT_PERBANDINGAN_DATA, DEFAULT_OVERVIEW_DATA, DEFAULT_FAKTOR_DATA } from '../data/fallbackData'
import { getChartTheme } from '../utils/chartTheme'
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bubble, Bar } from 'react-chartjs-2'
import {
  IconStorytelling,
  IconSparkles,
  IconCheck,
  IconAlert,
  IconArrowUp,
  IconArrowDown,
  IconFilter
} from './Icons'

ChartJS.register(LinearScale, PointElement, Tooltip, Legend)

// Elegant, Classy Palette (STRICTLY NO PURPLE)
const CLASSY_PALETTE = {
  blue: '#2563eb',
  blueLight: '#38bdf8',
  emerald: '#059669',
  emeraldLight: '#10b981',
  amber: '#d97706',
  amberLight: '#f59e0b',
  rose: '#e11d48',
  roseLight: '#f43f5e',
  slate: '#475569',
  slateLight: '#94a3b8',
  dimmed: 'rgba(148, 163, 184, 0.15)',
}

// 5 Storytelling Chapters
const STORY_STEPS = [
  {
    id: 'context',
    pillar: 'PROFIL WILAYAH',
    title: 'Perekonomian Sumatera Utara: Potensi dan Data Agregat',
    subtitle: 'Melihat kondisi 33 Kabupaten/Kota di luar angka rata-rata statistik provinsi',
    focusRegionKeys: [], // all active
    desc: 'Sumatera Utara merupakan salah satu pusat ekonomi utama di Pulau Sumatera dengan total PDRB ADHK melampaui Rp 624 Triliun. Pada 2025 provinsi mencatatkan pertumbuhan 4.53% (rata-rata 33 kab/kota 4.29%) dan IPM 74.16. Namun angka agregat ini menutupi perbedaan antara koridor industri perkotaan dengan daerah kepulauan dan pedalaman.',
    takeaway: 'Angka rata-rata provinsi belum mencerminkan variasi kondisi di masing-masing kabupaten dan kota, sehingga perlu dianalisis per wilayah.'
  },
  {
    id: 'disparity',
    pillar: 'KONDISI WILAYAH: PERBEDAAN ANTARDAERAH',
    title: 'Perbedaan Capaian: Koridor Pantai Timur dan Kepulauan Nias',
    subtitle: 'Nilai ekonomi Kota Medan jauh melampaui kabupaten di wilayah kepulauan',
    focusRegionKeys: ['MEDAN', 'DELI SERDANG', 'NIAS BARAT', 'NIAS SELATAN', 'NIAS UTARA', 'BATU BARA'],
    desc: 'Perbedaan pembangunan tampak cukup jelas antara koridor Pantai Timur yang didukung jalur transportasi utama dan pelabuhan, dibandingkan Kepulauan Nias dan Pantai Barat yang memiliki keterbatasan akses laut. Kota Medan mendominasi perekonomian provinsi, sementara daerah kepulauan masih membutuhkan peningkatan infrastruktur dasar.',
    takeaway: 'Perbedaan kondisi wilayah berpengaruh pada ketersediaan lapangan kerja, sarana kesehatan, dan kemudahan akses antarwilayah.'
  },
  {
    id: 'bottleneck',
    pillar: 'AKAR MASALAH EKONOMI',
    title: 'Tingkat Kemiskinan sebagai Faktor Penghambat Utama',
    subtitle: 'Hubungan negatif antara persentase kemiskinan dan laju pertumbuhan',
    focusRegionKeys: ['NIAS BARAT', 'NIAS UTARA', 'NIAS', 'PAKPAK BHARAT', 'TAPANULI TENGAH'],
    desc: 'Tingkat kemiskinan merupakan faktor penghambat signifikan bagi pertumbuhan daerah. Di wilayah dengan kemiskinan tinggi (seperti Nias Barat 22.68% pada 2025 serta Nias Utara dan Nias Selatan), daya beli masyarakat terbatas sehingga menekan perputaran ekonomi lokal.',
    takeaway: 'Program pembangunan ekonomi perlu memprioritaskan pembenahan kantong-kantong kemiskinan di daerah kepulauan dan pedalaman.'
  },
  {
    id: 'foresight',
    pillar: 'PERINGATAN DINI RISIKO',
    title: 'Deteksi Dini Daerah Berisiko Perlambatan',
    subtitle: 'Model klasifikasi mengidentifikasi wilayah rentan sebelum penurunan ekonomi terjadi',
    focusRegionKeys: ['NIAS SELATAN', 'NIAS BARAT', 'PAKPAK BHARAT', 'TAPANULI SELATAN', 'LABUHAN BATU SELATAN'],
    desc: 'Model klasifikasi Random Forest mengidentifikasi daerah yang memiliki tingkat kemiskinan tinggi dan pertumbuhan lambat, sehingga berpotensi mengalami perlambatan ekonomi jika terjadi lonjakan harga bahan pokok.',
    takeaway: 'Pemerintah daerah perlu mengambil langkah antisipatif sebelum penurunan ekonomi benar-benar terjadi di lapangan.'
  },
  {
    id: 'action',
    pillar: 'REKOMENDASI KEBIJAKAN',
    title: 'Rekomendasi Kebijakan Konkret Antar Instansi',
    subtitle: 'Panduan alokasi program kerja bagi instansi pemerintah daerah',
    focusRegionKeys: [],
    desc: 'Hasil analisis data ekonomi ini dirumuskan menjadi 3 pilar rekomendasi kebijakan bagi dinas-dinas teknis di lingkungan Pemerintah Provinsi Sumatera Utara.',
    takeaway: 'Data statistik memberikan bukti nyata yang memandu pemerintah dalam menentukan prioritas anggaran dan bantuan sosial secara tepat sasaran.'
  }
]

export default function DataStorytelling({ onNavigate, theme = 'dark' }) {
  const chartTheme = useMemo(() => getChartTheme(theme), [theme])
  const [currentStepIdx, setCurrentStepIdx] = useState(0)
  const [declutterMode, setDeclutterMode] = useState(true)
  const [dataPerbandingan, setDataPerbandingan] = useState(DEFAULT_PERBANDINGAN_DATA)
  const [dataOverview, setDataOverview] = useState(DEFAULT_OVERVIEW_DATA)
  const [dataFaktor, setDataFaktor] = useState(DEFAULT_FAKTOR_DATA)
  const [selectedBubble, setSelectedBubble] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getPerbandingan().catch(() => null),
      getOverview().catch(() => null),
      getFaktor().catch(() => null),
    ])
      .then(([comp, over, fakt]) => {
        setDataPerbandingan(comp && comp.data && comp.data.length > 0 ? comp : DEFAULT_PERBANDINGAN_DATA)
        setDataOverview(over && over.rata_rata_indikator ? over : DEFAULT_OVERVIEW_DATA)
        setDataFaktor(fakt && fakt.faktor_terpengaruh ? fakt : DEFAULT_FAKTOR_DATA)
      })
      .catch(() => {
        setDataPerbandingan(DEFAULT_PERBANDINGAN_DATA)
        setDataOverview(DEFAULT_OVERVIEW_DATA)
        setDataFaktor(DEFAULT_FAKTOR_DATA)
      })
      .finally(() => setLoading(false))
  }, [])

  const currentStep = STORY_STEPS[currentStepIdx]

  // Extract raw regions
  const rawRegions = useMemo(() => {
    return dataPerbandingan?.data || []
  }, [dataPerbandingan])

  // Build Multivariate Bubble Data (X: IPM, Y: Pertumbuhan %, Radius: PDRB ADHK, Color: Risk / Focus)
  const bubbleChartData = useMemo(() => {
    if (!rawRegions.length) return { datasets: [] }

    const isFocal = (name) => {
      if (!declutterMode || currentStep.focusRegionKeys.length === 0) return true
      return currentStep.focusRegionKeys.some(key => name.toUpperCase().includes(key))
    }

    // Min/Max PDRB for scaling bubble radius between 5 and 28
    const pdrbVals = rawRegions.map(r => r.pdrb_adhk || 1000).filter(v => v > 0)
    const minPdrb = Math.min(...pdrbVals, 2000)
    const maxPdrb = Math.max(...pdrbVals, 250000)

    const calcRadius = (pdrb) => {
      const normalized = (pdrb - minPdrb) / (maxPdrb - minPdrb)
      return Math.max(5, Math.min(26, Math.sqrt(normalized) * 24 + 5))
    }

    const items = rawRegions.map(r => {
      const focal = isFocal(r.nama_wilayah)
      const ipm = r.ipm_lf || 70
      const pertumbuhan = r.pertumbuhan || 4.5
      const pdrb = r.pdrb_adhk || 5000
      const kemiskinan = r.kemiskinan || 10

      // Color scheme based on regional characteristic & focal state
      let color = CLASSY_PALETTE.blue
      let borderColor = CLASSY_PALETTE.blue

      if (kemiskinan > 16 || r.nama_wilayah.includes('NIAS')) {
        color = CLASSY_PALETTE.rose
        borderColor = CLASSY_PALETTE.roseLight
      } else if (pertumbuhan > 5.2 && ipm > 74) {
        color = CLASSY_PALETTE.emerald
        borderColor = CLASSY_PALETTE.emeraldLight
      } else {
        color = CLASSY_PALETTE.amber
        borderColor = CLASSY_PALETTE.amberLight
      }

      const opacity = focal ? 'cc' : '22'
      const borderOpacity = focal ? 'ff' : '44'

      return {
        x: ipm,
        y: pertumbuhan,
        r: calcRadius(pdrb),
        raw: r,
        colorHex: color,
        backgroundColor: color + opacity,
        borderColor: borderColor + borderOpacity,
        isFocal: focal
      }
    })

    return {
      datasets: [
        {
          label: 'Kabupaten / Kota di Sumatera Utara',
          data: items,
          backgroundColor: items.map(d => d.backgroundColor),
          borderColor: items.map(d => d.borderColor),
          borderWidth: items.map(d => (d.isFocal ? 2 : 1)),
          hoverRadius: items.map(d => d.r + 4),
        }
      ]
    }
  }, [rawRegions, currentStep, declutterMode])

  const bubbleOptions = {
    responsive: true,
    maintainAspectRatio: false,
    onClick: (_, elements) => {
      if (elements.length > 0) {
        const itemIdx = elements[0].index
        const point = bubbleChartData.datasets[0].data[itemIdx]
        if (point) setSelectedBubble(point.raw)
      }
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: chartTheme.tooltipBg,
        borderColor: chartTheme.tooltipBorder,
        borderWidth: 1,
        titleColor: chartTheme.tooltipTitle,
        bodyColor: chartTheme.tooltipBody,
        titleFont: { weight: 'bold', size: 13 },
        callbacks: {
          title: (items) => {
            const raw = items[0]?.raw?.raw
            return raw ? raw.nama_wilayah : ''
          },
          label: (ctx) => {
            const raw = ctx.raw?.raw
            if (!raw) return ''
            return [
              ` Pertumbuhan Ekonomi: ${raw.pertumbuhan}%`,
              ` Indeks Pembangunan Manusia: ${raw.ipm_lf}`,
              ` Tingkat Kemiskinan: ${raw.kemiskinan}%`,
              ` PDRB ADHK: Rp ${(raw.pdrb_adhk || 0).toLocaleString('id-ID')} Miliar`,
            ]
          }
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Indeks Pembangunan Manusia (IPM) - Kualitas SDM',
          color: chartTheme.textColor,
          font: { size: 11, weight: '600' }
        },
        ticks: { color: chartTheme.textMuted },
        grid: { color: chartTheme.gridColor }
      },
      y: {
        title: {
          display: true,
          text: 'Pertumbuhan Ekonomi (%)',
          color: chartTheme.textColor,
          font: { size: 11, weight: '600' }
        },
        ticks: { color: chartTheme.textMuted },
        grid: { color: chartTheme.gridColor }
      }
    }
  }

  // Paired Comparative Data: Pantai Timur vs Kepulauan Nias
  const pairedData = {
    labels: ['PDRB per Kapita (Juta Rp)', 'IPM (Poin)', 'Tingkat Kemiskinan (%)', 'LPE Pertumbuhan (%)'],
    datasets: [
      {
        label: 'Koridor Pantai Timur (Medan, Deli Serdang, Asahan)',
        data: [78.4, 78.8, 7.8, 5.25],
        backgroundColor: 'rgba(37, 99, 235, 0.85)',
        borderRadius: 4,
      },
      {
        label: 'Kepulauan Nias (Nias, Nias Barat, Nias Selatan, Nias Utara)',
        data: [21.2, 65.4, 21.8, 3.45],
        backgroundColor: 'rgba(225, 29, 72, 0.85)',
        borderRadius: 4,
      }
    ]
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <span className="loading-text">Memuat modul Advanced Data Visualization & Storytelling...</span>
      </div>
    )
  }

  return (
    <div className="storytelling-container">
      {/* Editorial Header Banner */}
      <div className="story-editorial-hero">
        <div className="story-hero-badge-row">
          <span className="badge-blue">Sintesis Eksekutif & Narasi Kebijakan</span>
          <span className="badge-amber">Visualisasi Multivariat & Evidence-Based Policy</span>
        </div>
        <h2 className="story-hero-title">
          Narasi Data Disparitas Spasial & Prediksi Risiko Ekonomi Sumatera Utara
        </h2>
        <p className="story-hero-subtitle">
          Mengintegrasikan Visualisasi Multivariat, Hierarki Visual (Emphasis & Decluttering), serta 4 Pilar Storytelling (Who, What, How, So What) untuk mengubah temuan analitik menjadi rekomendasi kebijakan pemerintah daerah yang terarah.
        </p>
      </div>

      {/* Story Chapter Navigator Bar */}
      <div className="story-stepper-nav">
        {STORY_STEPS.map((step, idx) => {
          const isActive = idx === currentStepIdx
          const isDone = idx < currentStepIdx
          return (
            <button
              key={step.id}
              className={`story-step-item ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}`}
              onClick={() => {
                setCurrentStepIdx(idx)
                setSelectedBubble(null)
              }}
            >
              <div className="step-num-pill">{idx + 1}</div>
              <div className="step-label-group">
                <span className="step-pillar-tag">{step.pillar.split(':')[0]}</span>
                <span className="step-title-text">{step.title.split(':')[0]}</span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Main Story Narrative & Chart Split Canvas */}
      <div className="story-canvas-grid">
        {/* Left Column: Narrative Context & Key Findings */}
        <div className="story-narrative-card">
          <div className="story-chapter-header">
            <span className="chapter-pillar-badge">{currentStep.pillar}</span>
            <h3 className="chapter-headline">{currentStep.title}</h3>
            <p className="chapter-tagline">{currentStep.subtitle}</p>
          </div>

          <div className="chapter-body-prose">
            <p>{currentStep.desc}</p>
          </div>

          <div className="chapter-takeaway-box">
            <div className="takeaway-header">
              <IconSparkles size={16} color="var(--accent-blue-light)" />
              <span>Pesan Kunci (Key Takeaway):</span>
            </div>
            <p>{currentStep.takeaway}</p>
          </div>

          {/* Focal Region Tags if Step has specific target */}
          {currentStep.focusRegionKeys.length > 0 && (
            <div className="focal-tags-container">
              <span className="focal-lbl">Daerah Fokus dalam Analisis:</span>
              <div className="focal-chips-row">
                {currentStep.focusRegionKeys.map(k => (
                  <span key={k} className="focal-chip">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Stepper Navigation Buttons */}
          <div className="narrative-controls-row">
            <button
              className="classy-btn secondary"
              disabled={currentStepIdx === 0}
              onClick={() => {
                setCurrentStepIdx(prev => Math.max(0, prev - 1))
                setSelectedBubble(null)
              }}
            >
              Sebelumnya
            </button>
            <button
              className="classy-btn primary"
              disabled={currentStepIdx === STORY_STEPS.length - 1}
              onClick={() => {
                setCurrentStepIdx(prev => Math.min(STORY_STEPS.length - 1, prev + 1))
                setSelectedBubble(null)
              }}
            >
              {currentStepIdx === STORY_STEPS.length - 1 ? 'Selesai' : 'Berikutnya'}
            </button>
          </div>
        </div>

        {/* Right Column: Dynamic Multivariate Visualization Canvas */}
        <div className="story-visualization-card">
          <div className="vis-card-header">
            <div>
              <h4 className="vis-card-title">
                {currentStepIdx === 1 ? 'Comparative Visual: Kesenjangan Koridor Antar Wilayah' :
                 currentStepIdx === 4 ? 'Preskriptif: Matriks Alokasi Tindakan OPD Terpilih' :
                 'Multivariate Bubble Visualizer: IPM vs Pertumbuhan vs Skala PDRB'}
              </h4>
              <p className="vis-card-sub">
                {currentStepIdx === 1 ? 'Perbandingan metrik rata-rata agregat Pantai Timur vs Kepulauan Nias' :
                 'X = IPM, Y = Pertumbuhan (%), Ukuran Bubble = PDRB ADHK, Warna = Status Kinerja'}
              </p>
            </div>

            {/* Toggle Decluttering / Visual Hierarchy Mode (Slide 13-21 W11) */}
            {currentStepIdx !== 1 && currentStepIdx !== 4 && (
              <button
                className={`declutter-toggle-btn ${declutterMode ? 'active' : ''}`}
                onClick={() => setDeclutterMode(!declutterMode)}
                title="Sesuai prinsip Visual Hierarchy & Decluttering (Slide 13-21 W11)"
              >
                <IconFilter size={14} />
                <span>{declutterMode ? 'Fokus Narasi: Aktif' : 'Tampilkan Semua Data'}</span>
              </button>
            )}
          </div>

          <div className="vis-canvas-body" style={{ height: 380 }}>
            {currentStepIdx === 1 ? (
              /* Comparative Bar Visualization (Slide 8-9 W11: Comparative Visualization) */
              <Bar
                data={pairedData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'top',
                      labels: { color: chartTheme.textSecondary, font: { family: 'inherit', size: 11 } }
                    },
                    tooltip: {
                      backgroundColor: chartTheme.tooltipBg,
                      borderColor: chartTheme.tooltipBorder,
                      borderWidth: 1,
                      titleColor: chartTheme.tooltipTitle,
                      bodyColor: chartTheme.tooltipBody,
                    }
                  },
                  scales: {
                    x: { ticks: { color: chartTheme.textMuted }, grid: { display: false } },
                    y: { ticks: { color: chartTheme.textMuted }, grid: { color: chartTheme.gridColor } }
                  }
                }}
              />
            ) : currentStepIdx === 4 ? (
              /* Prescriptive Action Matrix (Slide 26 W11: So What Outcome) */
              <div className="prescriptive-actions-view">
                <div className="action-track-item border-blue">
                  <div className="track-badge blue">01. BAPPEDA & BPKAD PROVINSI SUMUT</div>
                  <h5>Kebijakan Alokasi Anggaran & Konektivitas Terpadu</h5>
                  <p>
                    Mengalokasikan Dana Alokasi Khusus (DAK) Afirmatif Fisik untuk pembangunan cold-storage pelabuhan dan subsidi logistik kapal perintis rute Sibolga - Gunung Sitoli guna menekan biaya angkut barang kebutuhan pokok di Nias hingga 35%.
                  </p>
                </div>

                <div className="action-track-item border-amber">
                  <div className="track-badge amber">02. DINAS PERINDUSTRIAN & PERDAGANGAN</div>
                  <h5>Hilirisasi Sektor Unggulan Lokal Tani & Perikanan</h5>
                  <p>
                    Membangun sentra pengolahan kopra/kelapa terpadu dan hilirisasi ikan tangkap di Kepulauan Nias dan Tapanuli Tengah agar nilai tambah ekonomis tetap berada di daerah penghasil, bukan mengalir ke luar dalam wujud bahan mentah murah.
                  </p>
                </div>

                <div className="action-track-item border-green">
                  <div className="track-badge green">03. DINAS TENAGA KERJA & DINAS SOSIAL</div>
                  <h5>Pelatihan Vokasi & Jaring Pengaman Sosial Adaptif</h5>
                  <p>
                    Mengalihkan fokus BLK ke pelatihan berbasis vokasi maritim, agroindustri, dan digital marketing UMKM serta mengintegrasikan bantuan sosial bersyarat bagi rumah tangga miskin dengan tingkat absensi sekolah anak nol persen.
                  </p>
                </div>
              </div>
            ) : (
              /* Multivariate Bubble Scatter Chart (Slide 4-6 W11) */
              <Bubble data={bubbleChartData} options={bubbleOptions} />
            )}
          </div>

          {/* Chart Legend Strip */}
          {currentStepIdx !== 1 && currentStepIdx !== 4 && (
            <div className="vis-legend-strip">
              <div className="legend-chip">
                <span className="color-dot green" />
                <span>Pertumbuhan Tinggi & IPM Maju</span>
              </div>
              <div className="legend-chip">
                <span className="color-dot amber" />
                <span>Pertumbuhan Menengah Stabil</span>
              </div>
              <div className="legend-chip">
                <span className="color-dot red" />
                <span>Rentan & Kemiskinan Tinggi (Nias/Barat)</span>
              </div>
              <div className="legend-hint">
                <em>Petunjuk: Klik sembarang lingkaran bubble untuk memeriksa rincian daerah</em>
              </div>
            </div>
          )}

          {/* Selected Region Drilldown Flyout */}
          {selectedBubble && (
            <div className="selected-region-card animate-fade">
              <div className="sel-header">
                <div>
                  <span className="sel-badge">Wilayah Terpilih:</span>
                  <h4 className="sel-title">{selectedBubble.nama_wilayah}</h4>
                </div>
                <button className="sel-close-btn" onClick={() => setSelectedBubble(null)}>
                  Tutup
                </button>
              </div>

              <div className="sel-metrics-grid">
                <div className="sel-metric">
                  <span className="sel-lbl">LPE Pertumbuhan</span>
                  <strong className="sel-val">{selectedBubble.pertumbuhan}%</strong>
                </div>
                <div className="sel-metric">
                  <span className="sel-lbl">IPM Daerah</span>
                  <strong className="sel-val">{selectedBubble.ipm_lf}</strong>
                </div>
                <div className="sel-metric">
                  <span className="sel-lbl">Kemiskinan</span>
                  <strong className="sel-val red-text">{selectedBubble.kemiskinan}%</strong>
                </div>
                <div className="sel-metric">
                  <span className="sel-lbl">PDRB ADHK</span>
                  <strong className="sel-val">Rp {(selectedBubble.pdrb_adhk || 0).toLocaleString('id-ID')} M</strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Methodological Reference Note */}
      <div className="w11-reference-footer">
        <div className="ref-content">
          <div className="ref-tag">METODOLOGI ANALISIS DATA & VISUALISASI:</div>
          <p>
            Menerapkan teknik <em>Multivariate Visualization 4-Dimensi</em>, <em>Comparative Group Pairing (Koridor Pantai Timur vs Kepulauan Nias)</em>, <em>Visual Hierarchy & Decluttering</em>, serta kerangka narasi <em>Data Storytelling 4 Pillars (Who, What, How, So What)</em> untuk memformulasikan rekomendasi kebijakan berbasis bukti bagi Pemerintah Daerah di Sumatera Utara.
          </p>
        </div>
      </div>
    </div>
  )
}
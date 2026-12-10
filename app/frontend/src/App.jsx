import { useState, useEffect } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import DataStorytelling from './components/DataStorytelling'
import TrenAnalysis from './components/TrenAnalysis'
import MachineLearningStudio from './components/MachineLearningStudio'
import Klasifikasi from './components/Klasifikasi'
import FaktorAnalysis from './components/FaktorAnalysis'
import Perbandingan from './components/Perbandingan'
import PrioritasSektor from './components/PrioritasSektor'
import DataWarehouseExplorer from './components/DataWarehouseExplorer'
import RegionQuickModal from './components/RegionQuickModal'
import {
  IconMenu,
  IconClose,
  IconSun,
  IconMoon
} from './components/Icons'

const MAIN_NAV = [
  { key: 'dashboard', label: 'Beranda' },
  { key: 'tren', label: 'Tren & Proyeksi' },
  { key: 'prediksi', label: 'Model Risiko ML' },
  { key: 'storytelling', label: 'Disparitas Wilayah' },
  { key: 'analisis', label: 'Sektor & Korelasi' },
  { key: 'warehouse', label: 'Skema Data' },
]

const SEKTORAL_SUBTABS = [
  { key: 'faktor', label: 'Korelasi Variabel' },
  { key: 'perbandingan', label: 'Perbandingan 33 Daerah' },
  { key: 'prioritas', label: 'Prioritas Sektor' },
  { key: 'klasifikasi', label: 'Klasifikasi Indikator' },
]

const PAGE_META = {
  dashboard: {
    title: 'Statistik & Proyeksi Ekonomi Sumatera Utara',
    subtitle: 'Pemantauan 33 Kabupaten/Kota (BPS Aktual 2016–2025 & Proyeksi 2026)'
  },
  storytelling: {
    title: 'Disparitas & Struktur Antarwilayah',
    subtitle: 'Perbandingan daya tahan ekonomi koridor pantai timur, dataran tinggi, dan kepulauan Nias'
  },
  tren: {
    title: 'Analisis Deret Waktu & Proyeksi Pertumbuhan',
    subtitle: 'Data historis BPS 2016–2025, filter rentang waktu, serta proyeksi 2026 (WMA-3 & OLS)'
  },
  prediksi: {
    title: 'Klasifikasi Risiko Perlambatan (Machine Learning)',
    subtitle: 'Evaluasi 4 algoritma teregularisasi tanpa target leakage (Time Split 2017–2023 vs 2024–2025)'
  },
  analisis: {
    title: 'Analisis Sektor Lapangan Usaha & Korelasi',
    subtitle: 'Korelasi Pearson antarmakro, benchmark provinsi 2016–2025, dan struktur 17 sektor ekonomi'
  },
  warehouse: {
    title: 'Skema Data Warehouse (Star Schema)',
    subtitle: 'Dokumentasi dataset panel 363 baris (330 aktual 2016–2025 + 33 proyeksi 2026) dengan 117 atribut'
  },
}

const VALID_PAGES = ['dashboard', 'storytelling', 'tren', 'prediksi', 'analisis', 'warehouse']
const VALID_SUBTABS = ['faktor', 'perbandingan', 'prioritas', 'klasifikasi']

function formatHariTanggal(d = new Date()) {
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
  const hari = days[d.getDay()]
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = d.getFullYear()
  return `${hari}/${dd}-${mm}-${yyyy}`
}

function getInitialPage() {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase()
    if (hash) {
      const [pageKey] = hash.split(/[:/]/)
      if (VALID_PAGES.includes(pageKey)) return pageKey
      if (VALID_SUBTABS.includes(pageKey)) return 'analisis'
    }
    const saved = localStorage.getItem('dasi_active_page')
    if (saved && VALID_PAGES.includes(saved)) return saved
  }
  return 'dashboard'
}

function getInitialSubTab() {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase()
    if (hash) {
      const parts = hash.split(/[:/]/)
      if (parts[1] && VALID_SUBTABS.includes(parts[1])) return parts[1]
      if (VALID_SUBTABS.includes(parts[0])) return parts[0]
    }
    const saved = localStorage.getItem('dasi_sub_tab')
    if (saved && VALID_SUBTABS.includes(saved)) return saved
  }
  return 'faktor'
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage)
  const [analisisSubTab, setAnalisisSubTab] = useState(getInitialSubTab)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('dasi_theme_v2') || 'light'
  })
  const [quickModalOpen, setQuickModalOpen] = useState(false)
  const [quickKode, setQuickKode] = useState(1275)
  const [focusTrendKode, setFocusTrendKode] = useState(null)
  const [simPrefillRegion, setSimPrefillRegion] = useState(null)

  const openRegionInspector = (kode = 1275) => {
    setQuickKode(Number(kode) || 1275)
    setQuickModalOpen(true)
  }

  useEffect(() => {
    localStorage.setItem('dasi_active_page', activePage)
    if (activePage === 'analisis') {
      localStorage.setItem('dasi_sub_tab', analisisSubTab)
      window.location.hash = `#analisis/${analisisSubTab}`
    } else {
      window.location.hash = `#${activePage}`
    }
  }, [activePage, analisisSubTab])

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPage())
      setAnalisisSubTab(getInitialSubTab())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('dasi_theme_v2', theme)
  }, [theme])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleNavigate = (target, subTab = null) => {
    if (['faktor', 'perbandingan', 'prioritas', 'klasifikasi'].includes(target)) {
      setActivePage('analisis')
      setAnalisisSubTab(target)
    } else {
      setActivePage(target)
      if (subTab) setAnalisisSubTab(subTab)
    }
    setIsMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} onOpenRegion={openRegionInspector} theme={theme} />
      case 'storytelling':
        return <DataStorytelling onNavigate={handleNavigate} theme={theme} />
      case 'tren':
        return <TrenAnalysis theme={theme} focusRegionKode={focusTrendKode} />
      case 'prediksi':
        return <MachineLearningStudio theme={theme} prefillRegion={simPrefillRegion} onOpenRegion={openRegionInspector} />
      case 'analisis':
        return (
          <div className="analisis-wrapper">
            <div className="subnav-segmented-tabs">
              {SEKTORAL_SUBTABS.map(tab => {
                const isActive = analisisSubTab === tab.key
                return (
                  <button
                    key={tab.key}
                    type="button"
                    className={`subnav-pill-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setAnalisisSubTab(tab.key)}
                  >
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="subnav-content" key={analisisSubTab}>
              {analisisSubTab === 'faktor' && <FaktorAnalysis theme={theme} />}
              {analisisSubTab === 'perbandingan' && <Perbandingan theme={theme} />}
              {analisisSubTab === 'prioritas' && <PrioritasSektor theme={theme} />}
              {analisisSubTab === 'klasifikasi' && <Klasifikasi theme={theme} />}
            </div>
          </div>
        )
      case 'warehouse':
        return <DataWarehouseExplorer theme={theme} />
      default:
        return <Dashboard onNavigate={handleNavigate} theme={theme} />
    }
  }

  const meta = PAGE_META[activePage] || PAGE_META.dashboard

  return (
    <div className="app-shell" data-theme={theme}>
      <header className="top-navbar">
        <div className="navbar-inner">
          <div className="nav-brand-group" onClick={() => handleNavigate('dashboard')} role="button" tabIndex={0}>
            <div className="brand-text-block">
              <div className="brand-title-row">
                <span className="brand-name">PASOGIT</span>
                <span className="brand-tag">SUMUT</span>
              </div>
              <span className="brand-subtitle">Denyut Ekonomi Regional</span>
            </div>
          </div>

          <nav className="nav-segmented-tabs" aria-label="Navigasi utama">
            {MAIN_NAV.map(nav => {
              const isActive = activePage === nav.key
              return (
                <button
                  key={nav.key}
                  type="button"
                  className={`nav-pill-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleNavigate(nav.key)}
                >
                  <span>{nav.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="nav-actions-right">
            <div className="meta-status-chip" title="Hari dan tanggal saat ini">
              <span className="mono-num">{formatHariTanggal()}</span>
            </div>

            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title={`Beralih ke mode ${theme === 'dark' ? 'terang' : 'gelap'}`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <IconSun size={16} /> : <IconMoon size={16} />}
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(prev => !prev)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <IconClose size={18} /> : <IconMenu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <div className="brand-title-row">
            <span className="brand-name">PASOGIT</span>
            <span className="brand-tag">SUMUT</span>
          </div>
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <IconClose size={18} />
          </button>
        </div>

        <nav className="drawer-nav-list">
          {MAIN_NAV.map(nav => {
            const isActive = activePage === nav.key
            return (
              <button
                key={nav.key}
                type="button"
                className={`drawer-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleNavigate(nav.key)}
              >
                <span>{nav.label}</span>
              </button>
            )
          })}
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--border)', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
          Data BPS Sumatera Utara 2016–2025 & Proyeksi 2026
        </div>
      </div>

      <main className="main-viewport">
        <section className="page-header-banner">
          <div className="banner-left">
            <h1 className="page-title">{meta.title}</h1>
            <p className="page-subtitle">{meta.subtitle}</p>
          </div>
          <div className="banner-right">
            <span className="editorial-meta-tag">33 Kab/Kota · 17 Sektor PDRB</span>
          </div>
        </section>

        <section className="page-body-container" key={activePage}>
          {renderContent()}
        </section>

        <footer className="app-footer">
          <div className="footer-inner">
            <div className="footer-left">
              <strong>PASOGIT</strong> · Denyut Ekonomi 33 Kabupaten/Kota Sumatera Utara (BPS 2016–2025)
            </div>
            <div className="footer-right">
              <span>Proyek DASI-DALIS · D4 TRPL IT Del (Kelompok 08)</span>
            </div>
          </div>
        </footer>
      </main>
      <RegionQuickModal
        kodeWilayah={quickKode}
        isOpen={quickModalOpen}
        onClose={() => setQuickModalOpen(false)}
        onJumpToTrend={(kode) => {
          setFocusTrendKode(Number(kode))
          handleNavigate('tren')
        }}
        onSimulateRegion={(regionDetail) => {
          setSimPrefillRegion(regionDetail)
          handleNavigate('prediksi')
        }}
      />
    </div>
  )
}
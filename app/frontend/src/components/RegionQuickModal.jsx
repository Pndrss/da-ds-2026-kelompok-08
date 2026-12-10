import { useState, useEffect, useMemo } from 'react'
import { getWilayahDetail } from '../services/api'
import { REGIONS_33, REGIONS_DETAIL_2025 } from '../data/fallbackData'
import { downloadCsv } from '../utils/exportCsv'

export default function RegionQuickModal({ kodeWilayah, isOpen, onClose, onJumpToTrend, onSimulateRegion }) {
  const [search, setSearch] = useState('')
  const [selectedKode, setSelectedKode] = useState(kodeWilayah || 1275)
  const [detail, setDetail] = useState(() => REGIONS_DETAIL_2025?.[String(kodeWilayah || 1275)] || null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (kodeWilayah) {
      setSelectedKode(Number(kodeWilayah))
    }
  }, [kodeWilayah])

  useEffect(() => {
    if (!isOpen || !selectedKode) return
    const fallback = REGIONS_DETAIL_2025?.[String(selectedKode)] || null
    if (fallback) setDetail(fallback)
    setLoading(!fallback)
    getWilayahDetail(selectedKode)
      .then(res => { if (res && res.kode_wilayah) setDetail(res) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [isOpen, selectedKode])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  const filteredRegions = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return REGIONS_33
    return REGIONS_33.filter(r =>
      r.nama_wilayah.toLowerCase().includes(q) || String(r.kode_wilayah).includes(q)
    )
  }, [search])

  if (!isOpen) return null

  const ringkas = detail?.ringkasan_terbaru || {}
  const p26 = detail?.proyeksi_2026 || {}
  const sektor17 = detail?.sektor_17 || []
  const traj = detail?.trajectory || []
  const isRisk = p26?.prediksi_risiko_ml === 'Berisiko Melambat'

  const handleDownloadRegionCsv = () => {
    if (!traj.length || !detail) return
    downloadCsv(
      `profil_${detail.nama_wilayah.toLowerCase().replace(/\s+/g, '_')}_2016_2025`,
      [
        { label: 'Tahun', key: 'tahun' },
        { label: 'LPE (%)', key: 'pertumbuhan' },
        { label: 'PDRB ADHK (Miliar Rp)', key: 'pdrb_adhk' },
        { label: 'PDRB/Kapita (Ribu Rp)', key: 'pdrb_perkapita_adhk' },
        { label: 'IPM LF', key: 'ipm_lf' },
        { label: 'Kemiskinan (%)', key: 'kemiskinan' },
        { label: 'TPT (%)', key: 'tpt' },
        { label: 'TPAK (%)', key: 'tpak' },
      ],
      traj
    )
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1300,
        background: 'rgba(15, 23, 42, 0.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Inspektor Profil Ekonomi Wilayah"
    >
      <div
        className="card"
        style={{
          width: 'min(1040px, 100%)',
          maxHeight: '88vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 18px',
          borderBottom: '1px solid var(--border)',
          background: 'var(--bg-secondary)',
          gap: 12,
          flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <strong style={{ fontSize: '0.92rem' }}>Profil Lengkap Wilayah & 17 Sektor PDRB</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button type="button" className="inline-link-btn" onClick={handleDownloadRegionCsv}>
              Unduh CSV (2016–2025)
            </button>
            <button
              type="button"
              className="inline-link-btn"
              onClick={onClose}
              aria-label="Tutup panel"
            >
              Tutup (Esc)
            </button>
          </div>
        </div>

        {/* Body Split: Left Region Picker + Right Full Breakdown */}
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', flex: 1, minHeight: 0, overflow: 'hidden' }}>
          {/* Left sidebar */}
          <div style={{ borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            <div style={{ padding: 10, borderBottom: '1px solid var(--border)' }}>
              <input
                type="text"
                className="select-control"
                style={{ width: '100%', fontSize: '0.78rem' }}
                placeholder="Cari 33 kab/kota..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
            </div>
            <div style={{ overflowY: 'auto', flex: 1 }}>
              {filteredRegions.map(r => {
                const active = Number(r.kode_wilayah) === Number(selectedKode)
                return (
                  <button
                    key={r.kode_wilayah}
                    type="button"
                    onClick={() => setSelectedKode(r.kode_wilayah)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 12px',
                      borderBottom: '1px solid var(--border)',
                      background: active ? 'var(--bg-secondary)' : 'transparent',
                      borderLeft: active ? '3px solid var(--accent-blue)' : '3px solid transparent',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.78rem',
                    }}
                  >
                    <span style={{ fontWeight: active ? 700 : 500, color: 'var(--text-primary)' }}>{r.nama_wilayah}</span>
                    <span className="mono-num" style={{ fontSize: '0.71rem', color: r.prediksi_risiko_ml === 'Berisiko Melambat' ? 'var(--accent-red)' : 'var(--accent-green)' }}>
                      {r.lpe}%
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right detail pane */}
          <div style={{ overflowY: 'auto', padding: 18 }}>
            {loading && !detail ? (
              <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-muted)' }}>Memuat data wilayah...</div>
            ) : detail ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: "'IBM Plex Mono', monospace" }}>
                      KODE {detail.kode_wilayah} · {detail.jenis_wilayah} · Klaster {p26.kategori_klaster || 'Menengah'}
                    </div>
                    <h2 style={{ fontSize: '1.28rem', fontWeight: 700, marginTop: 2 }}>{detail.nama_wilayah}</h2>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {onJumpToTrend && (
                      <button
                        type="button"
                        className="inline-link-btn"
                        onClick={() => { onJumpToTrend(detail.kode_wilayah); onClose() }}
                      >
                        Lihat di Grafik Tren
                      </button>
                    )}
                    {onSimulateRegion && (
                      <button
                        type="button"
                        className="inline-link-btn"
                        style={{ background: 'var(--accent-blue)', color: '#ffffff', borderColor: 'var(--accent-blue)' }}
                        onClick={() => { onSimulateRegion(detail); onClose() }}
                      >
                        Simulasikan What-If ML
                      </button>
                    )}
                  </div>
                </div>

                {/* Strip 4 Metrik Kunci Wilayah */}
                <div className="kpi-strip">
                  <div className="kpi-cell">
                    <span className="kpi-cell-label">LPE 2025 / P2026</span>
                    <div className="kpi-cell-value mono-num" style={{ fontSize: '1.2rem' }}>
                      {ringkas.pertumbuhan}% / {p26.wma3 ?? p26.rata_rata_3}%
                    </div>
                    <span className="kpi-cell-sub">OLS: {p26.ols}% · WMA3: {p26.wma3}%</span>
                  </div>
                  <div className="kpi-cell">
                    <span className="kpi-cell-label">Status ML (RF 2026)</span>
                    <div className="kpi-cell-value" style={{ fontSize: '1.05rem', color: isRisk ? 'var(--accent-red)' : 'var(--accent-green)' }}>
                      {p26.prediksi_risiko_ml || '—'}
                    </div>
                    <span className="kpi-cell-sub">Prob. Melambat: {((p26.probabilitas_risiko_ml || 0) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="kpi-cell">
                    <span className="kpi-cell-label">PDRB ADHK / ADHB 2025</span>
                    <div className="kpi-cell-value mono-num" style={{ fontSize: '1.1rem' }}>
                      Rp {(Number(ringkas.pdrb_adhk || 0) / 1000).toFixed(2)} T
                    </div>
                    <span className="kpi-cell-sub">ADHB: Rp {(Number(ringkas.pdrb_adhb || 0) / 1000).toFixed(2)} T</span>
                  </div>
                  <div className="kpi-cell">
                    <span className="kpi-cell-label">Kemiskinan & IPM 2025</span>
                    <div className="kpi-cell-value mono-num" style={{ fontSize: '1.1rem' }}>
                      {ringkas.kemiskinan}% · {ringkas.ipm_lf}
                    </div>
                    <span className="kpi-cell-sub">TPT: {ringkas.tpt}% · TPAK: {ringkas.tpak}%</span>
                  </div>
                </div>

                {/* Primer / Sekunder / Tersier Bar */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600 }}>
                    <span>Struktur Tiga Sektor PDRB ADHK 2025</span>
                    <span className="mono-num" style={{ color: 'var(--text-secondary)' }}>
                      Primer {ringkas.share_primer_persen}% ({ringkas.pertumbuhan_primer}%) · Sekunder {ringkas.share_sekunder_persen}% ({ringkas.pertumbuhan_sekunder}%) · Tersier {ringkas.share_tersier_persen}% ({ringkas.pertumbuhan_tersier}%)
                    </span>
                  </div>
                  <div className="sector-stack-bar">
                    <div className="sector-seg-primer" style={{ width: `${ringkas.share_primer_persen || 0}%` }} />
                    <div className="sector-seg-sekunder" style={{ width: `${ringkas.share_sekunder_persen || 0}%` }} />
                    <div className="sector-seg-tersier" style={{ width: `${ringkas.share_tersier_persen || 0}%` }} />
                  </div>
                </div>

                {/* Full 17 Sektor Lapangan Usaha Table */}
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, marginBottom: 6 }}>
                    Rincian 17 Sektor Lapangan Usaha 2025 (PDRB ADHK)
                  </div>
                  <div className="table-scroll-container" style={{ maxHeight: 260, overflowY: 'auto', border: '1px solid var(--border)', borderRadius: 4 }}>
                    <table className="editorial-table">
                      <thead>
                        <tr>
                          <th>Kode</th>
                          <th>Lapangan Usaha</th>
                          <th className="num">PDRB (Miliar Rp)</th>
                          <th className="num">Pangsa (%)</th>
                          <th className="num">Laju 2025 (%)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sektor17.map(s => (
                          <tr key={s.kode}>
                            <td className="mono-num" style={{ fontWeight: 600 }}>{s.kode}</td>
                            <td>{s.nama}</td>
                            <td className="num">{s.pdrb_adhk_miliar.toLocaleString('id-ID')}</td>
                            <td className="num" style={{ fontWeight: 600 }}>{s.share_persen}%</td>
                            <td className="num" style={{ color: (s.pertumbuhan || 0) >= 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                              {s.pertumbuhan !== null ? `${s.pertumbuhan >= 0 ? '+' : ''}${s.pertumbuhan}%` : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
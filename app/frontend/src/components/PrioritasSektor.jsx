import { useState, useEffect, useMemo } from 'react'
import { getPrioritas } from '../services/api'
import { DEFAULT_PRIORITAS_DATA } from '../data/fallbackData'
import {
  IconAlert,
  IconCheck,
  IconPriority,
  IconBuilding,
  IconSparkles
} from './Icons'

export default function PrioritasSektor() {
  const [data, setData] = useState(DEFAULT_PRIORITAS_DATA)
  const [loading, setLoading] = useState(true)
  const [selectedWilayahKode, setSelectedWilayahKode] = useState(1201)
  const [filterUrgency, setFilterUrgency] = useState('all') // 'all' | 'kritis' | 'sedang' | 'baik'
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    getPrioritas()
      .then(res => {
        if (res && res.data && res.data.length > 0) {
          setData(res)
          setSelectedWilayahKode(res.data[0].kode_wilayah)
        }
      })
      .catch(err => {
        console.warn('getPrioritas unavailable, using verified empirical data', err)
        setData(DEFAULT_PRIORITAS_DATA)
      })
      .finally(() => setLoading(false))
  }, [])

  const items = useMemo(() => data?.data || [], [data])

  const getRegionUrgency = (w) => {
    if (w.jumlah_kritis >= 2 || w.jumlah_perlu_perbaikan >= 4) {
      return { label: 'Urgensi Kritis', badge: 'badge-red', key: 'kritis' }
    }
    if (w.jumlah_perlu_perbaikan >= 2 || w.jumlah_kritis >= 1) {
      return { label: 'Perlu Perhatian', badge: 'badge-yellow', key: 'sedang' }
    }
    return { label: 'Kondisi Baik', badge: 'badge-green', key: 'baik' }
  }

  // Filter wilayah
  const filteredRegions = useMemo(() => {
    return items.filter(w => {
      const matchSearch = w.nama_wilayah.toLowerCase().includes(searchQuery.toLowerCase())
      const urgency = getRegionUrgency(w).key
      const matchUrgency = filterUrgency === 'all' || urgency === filterUrgency
      return matchSearch && matchUrgency
    })
  }, [items, searchQuery, filterUrgency])

  const selectedRegion = useMemo(() => {
    return items.find(w => Number(w.kode_wilayah) === Number(selectedWilayahKode)) || items[0]
  }, [items, selectedWilayahKode])

  const detailIndikator = useMemo(() => {
    if (!selectedRegion) return []
    if (selectedRegion.detail_indikator?.length) return selectedRegion.detail_indikator
    return [...(selectedRegion.sektor_prioritas || []), ...(selectedRegion.sektor_baik || [])]
  }, [selectedRegion])

  if (loading && !data) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <span className="loading-text">Memuat prioritas sektor dan rekomendasi daerah...</span>
      </div>
    )
  }

  return (
    <div className="prioritas-page">
      {/* Ringkasan Insight & Temuan Utama (Bab IV 4.4 Laporan Proyek) */}
      <div className="project-intro-card">
        <div className="project-intro-content">
          <div className="project-badge-row">
            <span className="badge-amber">Prioritas Pembangunan Daerah</span>
            <span className="badge-blue">Tahun {data?.tahun || '2025/2026'}</span>
          </div>
          <h3 className="project-title">
            Penetapan Prioritas Pembangunan Daerah Sebelum Terjadinya Penurunan Ekonomi
          </h3>
          <p className="project-desc">
            Berdasarkan analisis indikator makroekonomi, disparitas wilayah di Sumatera Utara terpusat pada kesenjangan antara koridor Pantai Timur yang relatif maju versus Kepulauan Nias dan pantai barat yang menghadapi tantangan kemiskinan dan keterbatasan infrastruktur dasar.
          </p>
        </div>
      </div>

      {/* Filter Urgensi & Pencarian Wilayah */}
      <div className="filter-card">
        <div className="filter-row">
          <div className="filter-group">
            <label className="filter-label">Filter Tingkat Urgensi Penanganan:</label>
            <div className="urgency-chips">
              <button
                className={`chip-btn ${filterUrgency === 'all' ? 'active' : ''}`}
                onClick={() => setFilterUrgency('all')}
              >
                Semua Daerah ({items.length})
              </button>
              <button
                className={`chip-btn red ${filterUrgency === 'kritis' ? 'active' : ''}`}
                onClick={() => setFilterUrgency('kritis')}
              >
                Urgensi Kritis
              </button>
              <button
                className={`chip-btn yellow ${filterUrgency === 'sedang' ? 'active' : ''}`}
                onClick={() => setFilterUrgency('sedang')}
              >
                Perlu Perhatian
              </button>
              <button
                className={`chip-btn green ${filterUrgency === 'baik' ? 'active' : ''}`}
                onClick={() => setFilterUrgency('baik')}
              >
                Kondisi Baik
              </button>
            </div>
          </div>

          <div className="filter-group">
            <label className="filter-label">Pilih Kabupaten / Kota:</label>
            <select
              className="modern-select"
              value={selectedRegion?.kode_wilayah || ''}
              onChange={(e) => setSelectedWilayahKode(Number(e.target.value))}
            >
              {filteredRegions.map(w => (
                <option key={w.kode_wilayah} value={w.kode_wilayah}>
                  {w.nama_wilayah} ({getRegionUrgency(w).label})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Detail Rekomendasi Sektor untuk Wilayah yang Dipilih */}
      {selectedRegion && (
        <div className="prescriptive-detail-grid">
          {/* Kolom Kiri: Ringkasan Wilayah & Aksi OPD */}
          <div className="region-summary-card">
            <div className="region-header">
              <div>
                <span className={`urgency-badge ${getRegionUrgency(selectedRegion).badge}`}>
                  {getRegionUrgency(selectedRegion).label}
                </span>
                <h3 className="region-name">{selectedRegion.nama_wilayah}</h3>
                {selectedRegion.sektor_dominan_nama && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                    Sektor Dominan: <strong>{selectedRegion.sektor_dominan_nama}</strong> ({selectedRegion.sektor_dominan_share_persen}%)
                  </div>
                )}
              </div>
              <span className="badge-amber">{selectedRegion.kategori_cluster || 'Klaster Wilayah'}</span>
            </div>

            <div className="region-kpi-row">
              <div className="reg-kpi">
                <span className="reg-kpi-val red-text mono-num">{selectedRegion.jumlah_kritis ?? 0}</span>
                <span className="reg-kpi-lbl">Sektor Kritis</span>
              </div>
              <div className="reg-kpi">
                <span className="reg-kpi-val yellow-text mono-num">{selectedRegion.jumlah_perlu_perbaikan ?? 0}</span>
                <span className="reg-kpi-lbl">Perlu Perbaikan</span>
              </div>
              <div className="reg-kpi">
                <span className="reg-kpi-val green-text mono-num">{selectedRegion.jumlah_sudah_baik ?? selectedRegion.jumlah_dipertahankan ?? 0}</span>
                <span className="reg-kpi-lbl">Unggul / Stabil</span>
              </div>
            </div>

            {selectedRegion.share_primer_persen !== undefined && (
              <div style={{ margin: '10px 0 14px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Pangsa Primer / Sekunder / Tersier (2025)</span>
                  <span className="mono-num">
                    {selectedRegion.share_primer_persen}% / {selectedRegion.share_sekunder_persen}% / {selectedRegion.share_tersier_persen}%
                  </span>
                </div>
                <div className="sector-stack-bar" style={{ height: 8, marginTop: 6 }}>
                  <div className="sector-seg-primer" style={{ width: `${selectedRegion.share_primer_persen || 0}%` }} />
                  <div className="sector-seg-sekunder" style={{ width: `${selectedRegion.share_sekunder_persen || 0}%` }} />
                  <div className="sector-seg-tersier" style={{ width: `${selectedRegion.share_tersier_persen || 0}%` }} />
                </div>
              </div>
            )}

            <div className="recommendations-container">
              <h5 className="rec-title">Rekomendasi Kebijakan bagi Dinas Terkait di Pemda:</h5>

              <div className="opd-action-box">
                <div className="opd-name">1. BAPPEDA & BPKAD</div>
                <p>Prioritaskan alokasi belanja infrastruktur konektivitas logistik dan fasilitas publik untuk menekan disparitas harga barang pokok antardaerah.</p>
              </div>

              <div className="opd-action-box">
                <div className="opd-name">2. Dinas Perindustrian, Perdagangan & UMKM</div>
                <p>Dorong hilirisasi komoditas unggulan lokal (hasil tani/kebun) agar memiliki nilai tambah olahan dan memperluas jaringan pasar.</p>
              </div>

              <div className="opd-action-box">
                <div className="opd-name">3. Dinas Tenaga Kerja, Pendidikan & Sosial</div>
                <p>Perluas program pelatihan vokasi tenaga kerja muda dan penguatan jaring pengaman sosial di kantong-kantong penduduk rentan miskin.</p>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Rincian Status per Indikator */}
          <div className="region-indicators-card">
            <h4 className="card-heading">Rincian Capaian Indikator Ekonomi Daerah</h4>
            <p className="card-subheading">Status performa indikator dibandingkan ambang batas acuan provinsi</p>

            <div className="table-scroll-container">
              <table className="modern-data-table">
                <thead>
                  <tr>
                    <th>Indikator</th>
                    <th>Capaian Riil</th>
                    <th>Status Kinerja</th>
                    <th>Tindakan yang Disarankan</th>
                  </tr>
                </thead>
                <tbody>
                  {detailIndikator.map((ind, idx) => {
                    const stText = ind.urgensi || ind.status_unggulan || ind.status || 'Stabil'
                    const stClass = stText.toLowerCase().includes('kritis')
                      ? 'red'
                      : (stText.toLowerCase().includes('perlu') || stText.toLowerCase().includes('sedang') || stText.toLowerCase().includes('waspada'))
                        ? 'yellow'
                        : 'green'
                    return (
                      <tr key={idx}>
                        <td><strong>{ind.label || ind.indikator}</strong></td>
                        <td className="mono-num">
                          {ind.nilai !== undefined ? `${ind.nilai} ${ind.satuan || ''}` : '-'}
                          {ind.gap !== undefined && (
                            <div style={{ fontSize: '0.69rem', color: 'var(--text-muted)' }}>
                              Gap: {ind.gap > 0 ? `+${ind.gap}` : ind.gap}
                            </div>
                          )}
                        </td>
                        <td>
                          <span className={`status-pill ${stClass}`}>
                            {stText}
                          </span>
                        </td>
                        <td className="desc-cell">{ind.rekomendasi || 'Pertahankan kestabilan capaian sektor saat ini'}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
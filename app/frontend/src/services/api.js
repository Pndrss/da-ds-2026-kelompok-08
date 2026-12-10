import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: `${API_BASE}/ekonomi`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
})

const rootApi = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
})

// ─── EKONOMI ENDPOINTS (Existing Dashboard) ──────────────────────────
export const getOverview = () => api.get('/overview').then(r => r.data)
export const getWilayah = () => api.get('/wilayah').then(r => r.data)
export const getWilayahDetail = (kodeWilayah) => api.get(`/wilayah/${kodeWilayah}`).then(r => r.data)
export const getTren = (indikator = 'pertumbuhan', kodeWilayah = null) => {
  const params = { indikator }
  if (kodeWilayah) params.kode_wilayah = kodeWilayah
  return api.get('/tren', { params }).then(r => r.data)
}
export const getPrediksi = () => api.get('/prediksi').then(r => r.data)
export const getKlasifikasi = () => api.get('/klasifikasi').then(r => r.data)
export const getFaktor = () => api.get('/faktor').then(r => r.data)
export const getPerbandingan = (tahun = null, wilayah = null) => {
  const params = {}
  if (tahun) params.tahun = tahun
  if (wilayah) params.wilayah = wilayah.join(',')
  return api.get('/perbandingan', { params }).then(r => r.data)
}
export const getPrioritas = () => api.get('/prioritas').then(r => r.data)

// ─── MACHINE LEARNING ADVANCED ENDPOINTS ─────────────────────────────
export const getMLClusters = (features, nClusters = 3) =>
  rootApi.post('/ml/cluster', { features, n_clusters: nClusters }).then(r => r.data)

export const getMLForecast = (indikator = 'pertumbuhan', futureYears = [2026, 2027, 2028]) =>
  rootApi.post('/ml/predict', { indikator, future_years: futureYears }).then(r => r.data)

export const getMLPCA = (nComponents = 3) =>
  rootApi.get('/ml/pca', { params: { n_components: nComponents } }).then(r => r.data)

export const trainMLModels = () =>
  rootApi.post('/ml/train').then(r => r.data)

export const getMLMetrics = () =>
  rootApi.get('/ml/metrics').then(r => r.data)

export const getMLKOptimization = () =>
  rootApi.get('/ml/k-optimization').then(r => r.data)

export const getMLOptimizationDiagnostics = (indikator = 'pertumbuhan') =>
  rootApi.get('/ml/optimization-diagnostics', { params: { indikator } }).then(r => r.data)

// ─── DATA CLEANING ENDPOINTS ─────────────────────────────────────────
export const uploadDataset = (formData) =>
  rootApi.post('/data/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(r => r.data)

export const getCleaningInfo = (sessionId) =>
  rootApi.get(`/data/${sessionId}/info`).then(r => r.data)

export const getCleaningPreview = (sessionId, n = 10) =>
  rootApi.get(`/data/${sessionId}/preview`, { params: { n } }).then(r => r.data)

export const getCleaningStatistics = (sessionId) =>
  rootApi.get(`/data/${sessionId}/statistics`).then(r => r.data)

export const removeDuplicates = (sessionId) =>
  rootApi.post(`/data/${sessionId}/clean/duplicates`).then(r => r.data)

export const handleMissingValues = (sessionId, strategy = 'drop', columns = null, fillValue = null) =>
  rootApi.post(`/data/${sessionId}/clean/missing`, { strategy, columns, fill_value: fillValue }).then(r => r.data)

export const getAuditLog = (sessionId) =>
  rootApi.get(`/data/${sessionId}/log`).then(r => r.data)

export default api
export const getModelComparison = () =>
  rootApi.get('/ml/model-comparison').then(r => r.data)

export const predictRisk = (payload) =>
  rootApi.post('/ml/predict-risk', payload).then(r => r.data)

export const getRiskDistribution = () =>
  rootApi.get('/ml/risk-distribution').then(r => r.data)
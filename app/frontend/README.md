# Frontend React (Vite Dashboard)

Frontend antarmuka pengguna berbasis **React 19**, **Vite**, dan **Chart.js** untuk visualisasi analitik makroekonomi Kabupaten/Kota Provinsi Sumatera Utara.

---
## Fitur Antarmuka

- **Dual Theme Support**: Mode Gelap (*Dark Mode*) default dan Mode Terang (*Light Mode*) dengan transisi mulus dan penyimpanan preferensi di `localStorage`.
- **Live Clock & Status Widget**: Widget jam dinamis dan tanggal *real-time*.
- **Interactive Visualizations**:
  - Grafik Garis (*Line Chart*) untuk tren pertumbuhan multi-tahun.
  - Grafik Batang Horisontal & Vertikal (*Bar Chart*) untuk peringkat wilayah dan perbandingan.
  - Grafik Donat (*Doughnut Chart*) untuk distribusi risiko dan klaster ekonomi.
  - Matriks Korelasi & Heatmap untuk faktor pengaruh pertumbuhan.
- **7 Tampilan Utama**:
  1. `Dashboard Overview`: Kartu statistik indikator makro, tren rata-rata, distribusi risiko, peringkat 5 tertinggi dan terendah.
  2. `Tren Pertumbuhan`: Visualisasi runtun waktu per wilayah dan indikator.
  3. `Prediksi 2026`: Proyeksi pertumbuhan ekonomi tahun 2026 dan selisih terhadap tahun acuan.
  4. `Klasifikasi Sektor`: Status dinamis (*Tumbuh*, *Stagnan*, *Berisiko Melambat*).
  5. `Faktor Pengaruh`: Analisis korelasi Pearson dan signifikansi faktor.
  6. `Perbandingan Wilayah`: Perbandingan multi-wilayah terhadap benchmark Provinsi.
  7. `Sektor Prioritas`: Rekomendasi sektor yang perlu dikembangkan vs dipertahankan.

---
## Struktur Direktori

```
frontend/
├── Dockerfile              # Multi-stage container build (Nginx runtime)
├── nginx.conf              # Konfigurasi reverse proxy & SPA fallback
├── package.json            # NPM dependencies & scripts
├── vite.config.js          # Konfigurasi Vite & dev proxy
├── index.html              # HTML entrypoint
└── src/
    ├── main.jsx            # React root mount
    ├── App.jsx             # Shell aplikasi, navigasi, dan state tema
    ├── App.css             # Desain layout & komponen dashboard
    ├── index.css           # Variabel tema CSS & utility
    ├── services/
    │   └── api.js          # API client axios terpusat
    └── components/
        ├── Dashboard.jsx
        ├── TrenAnalysis.jsx
        ├── Prediksi.jsx
        ├── Klasifikasi.jsx
        ├── FaktorAnalysis.jsx
        ├── Perbandingan.jsx
        ├── PrioritasSektor.jsx
        ├── ThemeClockHeader.jsx
        └── Icons.jsx
```

---
## Menjalankan Frontend

### Menggunakan Docker Compose (Port 3000)
```bash
docker compose up frontend
```
Buka browser di: `http://localhost:3000`

### Menjalankan Secara Lokal (Development)
```bash
cd frontend
npm install
npm run dev
```
Aplikasi dev akan berjalan di: `http://localhost:5173`
Semua request `/api` akan secara otomatis di-proxy ke Backend Go di port `8080`.
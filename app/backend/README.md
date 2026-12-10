# Backend Go (API Gateway & Proxy)

Backend utama untuk aplikasi **DASI-DALIS**, dibangun dengan bahasa pemrograman **Go 1.22+**. Backend ini berfungsi sebagai *API Gateway*, *Reverse Proxy* cerdas ke layanan Machine Learning (FastAPI), serta menangani manajemen file dan middleware performa tinggi.

---
## Fitur & Arsitektur

- **Zero-Dependency Core**: Menggunakan pustaka standar Go (`net/http`, `httputil.ReverseProxy`) untuk stabilitas maksimal dan kompilasi super cepat.
- **Smart Reverse Proxy**: Meneruskan request `/api/ekonomi/*`, `/api/ml/*`, dan `/api/data/*` secara transparan ke layanan ML microservice.
- **Native File Upload Engine**: Menerima upload file dataset (CSV/XLSX) dengan batasan ukuran 50MB dan validasi MIME type.
- **Robust Middleware Stack**:
  - `CORS`: Dukungan fleksibel untuk development dan production.
  - `Logger`: Pencatatan log terstruktur (HTTP Method, Route, Status Code, Durasi Latensi).
  - `Recovery`: Penanganan panic otomatis dengan respon 500 JSON yang aman.
- **Graceful Shutdown**: Menutup koneksi server secara aman ketika menerima sinyal `SIGINT` atau `SIGTERM`.

---
## Struktur Direktori

```
backend/
├── cmd/
│   └── server/
│       └── main.go          # Entry point server HTTP & graceful shutdown
├── internal/
│   ├── config/
│   │   └── config.go        # Parser environment & konfigurasi
│   ├── handlers/
│   │   ├── health.go        # Health check & upstream ML latency probe
│   │   ├── proxy.go         # Reverse proxy ke FastAPI ML service
│   │   └── files.go         # Handler upload dan listing file lokal
│   ├── middleware/
│   │   ├── cors.go          # Cross-Origin Resource Sharing
│   │   ├── logger.go        # Request logger
│   │   └── recovery.go      # Panic recovery
│   └── router/
│       └── router.go        # Mux routing & composition
├── uploads/                 # Direktori penyimpanan file upload
├── go.mod                   # Definisi Go module
├── Dockerfile               # Multi-stage container build (Alpine runtime)
├── .env.example             # Contoh environment variables
└── README.md
```

---
## Cara Menjalankan

### Menggunakan Docker Compose (Direkomendasikan)
```bash
docker compose up backend
```

### Menjalankan Secara Lokal (Development)
Pastikan Go 1.22+ telah terpasang:
```bash
cd backend
go run ./cmd/server
```
Server akan aktif di: `http://localhost:8080`

### Menjalankan Unit Test & Build
```bash
go test ./...
go build -o server ./cmd/server
```
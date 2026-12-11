# Development Guide - DASI-DALIS

Panduan lengkap untuk pengembangan lokal, menjalankan pengujian unit (*unit testing*), serta berkontribusi pada proyek **DASI-DALIS**.

---
## 1. Prasyarat Sistem

Untuk menjalankan seluruh ekosistem secara lokal tanpa Docker, Anda memerlukan:
- **Node.js**: v20+ & npm
- **Golang**: v1.22+
- **Python**: v3.10+ atau v3.11+
- **Git**

---
## 2. Menjalankan Microservices Secara Lokal

### 2.1. Menjalankan Python ML Service (Port 8000)
```bash
cd ml
python -m venv venv

# Windows
.\venv\Scripts\activate
# Linux/macOS
source venv/bin/activate

pip install -r requirements.txt
uvicorn src.main:app --reload --port 8000
```
Verifikasi: Buka `http://localhost:8000/health` atau `http://localhost:8000/docs`.

### 2.2. Menjalankan Backend Go API Gateway (Port 8080)
Buka terminal baru:
```bash
cd backend
go run ./cmd/server
```
Verifikasi: Buka `http://localhost:8080/health`. Gateway akan memverifikasi bahwa layanan ML di port 8000 dapat dijangkau.

### 2.3. Menjalankan Frontend React Vite (Port 5173)
Buka terminal baru:
```bash
cd frontend
npm install
npm run dev
```
Buka browser di: `http://localhost:5173`. Frontend secara otomatis memproyeksikan seluruh request `/api/*` ke Backend Go di port 8080.

---
## 3. Menjalankan Pengujian (Testing)

### 3.1. Pengujian Backend Go
```bash
cd backend
go test -v ./...
```

### 3.2. Pengujian Machine Learning Python
```bash
cd ml
python -m pytest tests/ -v
```

### 3.3. Pengujian Pipeline Scrapper BPS
```bash
cd scrapping
python -m unittest discover -s tests -v
```

### 3.4. Build Verifikasi Frontend
```bash
cd frontend
npm run build
```

---
## 4. Format & Standar Kode

- **Python**: Format menggunakan `ruff` atau `black`:
  ```bash
  ruff format .
  ruff check .
  ```
- **Go**: Format menggunakan `gofmt`:
  ```bash
  gofmt -s -w .
  ```
- **Frontend**: Mengikuti konvensi komponen fungsional React dan hook standar.
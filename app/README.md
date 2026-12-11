# Application Layer - DASI-DALIS

Folder ini memuat implementasi *full-stack application* sistem DASI-DALIS yang terdiri dari 3 layanan utama:

1. **`frontend/`**: Antarmuka dashboard pengguna berbasis **React 19**, **Vite**, dan **Chart.js**.
2. **`backend/`**: API Gateway dan reverse proxy berkinerja tinggi berbasis **Golang (Go 1.22+)**.
3. **`ml/`**: Layanan analitik data, statistik ekonometrika, dan Machine Learning berbasis **Python FastAPI** dan **Scikit-Learn**.

---

## Menjalankan Aplikasi

### Opsi A: Menggunakan Docker Compose (Satu Perintah)
```bash
cd app
docker compose up --build
```
Akses layanan:
* **Frontend Dashboard**: [http://localhost:3000](http://localhost:3000)
* **Backend API Gateway**: [http://localhost:8080](http://localhost:8080)
* **ML Microservice Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)
* **Health Check**: [http://localhost:8080/health](http://localhost:8080/health)

### Opsi B: Menjalankan Secara Manual (Lokal)

#### 1. ML Microservice (Python FastAPI)
```bash
cd app/ml
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

#### 2. Backend Gateway (Golang)
```bash
cd app/backend
go run cmd/server/main.go
```

#### 3. Frontend Dashboard (React + Vite)
```bash
cd app/frontend
npm install
npm run dev
```
Buka browser di [http://localhost:5173](http://localhost:5173).
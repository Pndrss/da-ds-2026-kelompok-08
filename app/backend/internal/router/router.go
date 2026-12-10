package router

import (
	"encoding/json"
	"net/http"

	"github.com/dasi-dalis/backend/internal/config"
	"github.com/dasi-dalis/backend/internal/database"
	"github.com/dasi-dalis/backend/internal/handlers"
	"github.com/dasi-dalis/backend/internal/middleware"
)

// Setup configures routing, handlers, and middlewares
func Setup(cfg *config.Config, db *database.DB) (http.Handler, error) {
	mux := http.NewServeMux()

	// 1. Health check routes
	healthH := handlers.HealthHandler(cfg, db)
	mux.HandleFunc("/health", healthH)
	mux.HandleFunc("/api/health", healthH)

	// 2. Native file handlers
	mux.HandleFunc("/api/files/upload", handlers.UploadHandler(cfg, db))
	mux.HandleFunc("/api/files", handlers.ListFilesHandler(cfg, db))

	// 3. Native PostgreSQL Database routes
	mux.HandleFunc("/api/db/records", handlers.DBRecordsHandler(db))

	// 4. Reverse Proxy to ML Service
	mlProxy, err := handlers.NewMLProxy(cfg)
	if err != nil {
		return nil, err
	}

	// Routes proxied to Python ML service
	mux.Handle("/api/ekonomi/", mlProxy)
	mux.Handle("/api/ml/", mlProxy)
	mux.Handle("/api/data/", mlProxy)

	// Root route info
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/" {
			http.NotFound(w, r)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"service":  "DASI-DALIS Go API Gateway",
			"version":  "2.0.0",
			"status":   "operational",
			"database": "PostgreSQL",
			"endpoints": []string{
				"/health",
				"/api/health",
				"/api/files",
				"/api/files/upload",
				"/api/db/records",
				"/api/ekonomi/overview",
				"/api/ekonomi/wilayah",
				"/api/ekonomi/tren",
				"/api/ekonomi/prediksi",
				"/api/ekonomi/klasifikasi",
				"/api/ekonomi/faktor",
				"/api/ekonomi/perbandingan",
				"/api/ekonomi/prioritas",
				"/api/ml/cluster",
				"/api/ml/predict",
				"/api/ml/pca",
				"/api/ml/train",
				"/api/ml/metrics",
				"/api/data/upload",
			},
		})
	})

	// Wrap with Middlewares: Recovery -> Logger -> CORS -> Router
	handler := middleware.Recovery(
		middleware.Logger(db)(
			middleware.CORS(cfg.AllowedOrigins)(mux),
		),
	)

	return handler, nil
}
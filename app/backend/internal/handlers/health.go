package handlers

import (
	"encoding/json"
	"net/http"
	"time"

	"github.com/dasi-dalis/backend/internal/config"
	"github.com/dasi-dalis/backend/internal/database"
)

var startTime = time.Now()

// HealthHandler returns system health, upstream ML connectivity, and PostgreSQL database status
func HealthHandler(cfg *config.Config, db *database.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		// Check upstream ML service connectivity
		mlHealthy := false
		client := http.Client{Timeout: 2 * time.Second}
		resp, err := client.Get(cfg.MLServiceURL + "/health")
		if err == nil && resp.StatusCode == http.StatusOK {
			mlHealthy = true
			_ = resp.Body.Close()
		}

		// Check PostgreSQL database connectivity
		dbHealthy := false
		if db != nil {
			dbHealthy = db.CheckHealth()
		}

		status := "healthy"
		if !mlHealthy || !dbHealthy {
			status = "degraded"
		}

		response := map[string]interface{}{
			"status":             status,
			"service":            "backend-go",
			"version":            "2.0.0",
			"uptime":             time.Since(startTime).String(),
			"ml_service_url":     cfg.MLServiceURL,
			"ml_service_healthy": mlHealthy,
			"database": map[string]interface{}{
				"engine":    "postgresql",
				"host":      cfg.DBHost,
				"port":      cfg.DBPort,
				"database":  cfg.DBName,
				"connected": dbHealthy,
			},
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(response)
	}
}
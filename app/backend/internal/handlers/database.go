package handlers

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/dasi-dalis/backend/internal/database"
)

// DBRecordsHandler returns economic records stored in PostgreSQL
func DBRecordsHandler(db *database.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		if db == nil || !db.IsConnected() {
			w.WriteHeader(http.StatusServiceUnavailable)
			_ = json.NewEncoder(w).Encode(map[string]interface{}{
				"error":   "PostgreSQL database is currently disconnected",
				"records": []interface{}{},
			})
			return
		}

		kabupaten := r.URL.Query().Get("kabupaten")
		tahunStr := r.URL.Query().Get("tahun")
		tahun := 0
		if tahunStr != "" {
			if t, err := strconv.Atoi(tahunStr); err == nil {
				tahun = t
			}
		}

		records, err := db.GetEconomicRecords(kabupaten, tahun)
		if err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			_ = json.NewEncoder(w).Encode(map[string]interface{}{
				"error": err.Error(),
			})
			return
		}

		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"count":   len(records),
			"records": records,
		})
	}
}
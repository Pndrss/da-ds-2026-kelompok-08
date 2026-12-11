package handlers

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/dasi-dalis/backend/internal/config"
	"github.com/dasi-dalis/backend/internal/database"
)

func TestHealthHandlerDegradedWithoutServices(t *testing.T) {
	cfg := &config.Config{
		MLServiceURL: "http://127.0.0.1:59999", // non-existent
		DBHost:       "127.0.0.1",
		DBPort:       "59999",
		DBName:       "testdb",
	}

	// nil db simulation
	var db *database.DB = nil

	handler := HealthHandler(cfg, db)
	req := httptest.NewRequest("GET", "/health", nil)
	rr := httptest.NewRecorder()

	handler.ServeHTTP(rr, req)

	if rr.Code != http.StatusOK {
		t.Errorf("Expected status 200, got %d", rr.Code)
	}

	var resp map[string]interface{}
	if err := json.Unmarshal(rr.Body.Bytes(), &resp); err != nil {
		t.Fatalf("Failed to parse response JSON: %v", err)
	}

	if resp["service"] != "backend-go" {
		t.Errorf("Expected service backend-go, got %v", resp["service"])
	}

	// Since ML service and DB are not running, status should be degraded
	if resp["status"] != "degraded" {
		t.Errorf("Expected status degraded, got %v", resp["status"])
	}
}
package config

import (
	"os"
	"testing"
)

func TestConfigLoadDefaults(t *testing.T) {
	// Clear relevant env vars
	os.Unsetenv("PORT")
	os.Unsetenv("DB_HOST")
	os.Unsetenv("DB_PORT")
	os.Unsetenv("DB_NAME")

	cfg := Load()

	if cfg.Port != ":8080" {
		t.Errorf("Expected port :8080, got %s", cfg.Port)
	}
	if cfg.DBHost != "localhost" {
		t.Errorf("Expected DBHost localhost, got %s", cfg.DBHost)
	}
	if cfg.DBPort != "5432" {
		t.Errorf("Expected DBPort 5432, got %s", cfg.DBPort)
	}
	if cfg.DBName != "dasi_dalis" {
		t.Errorf("Expected DBName dasi_dalis, got %s", cfg.DBName)
	}

	dsn := cfg.GetDSN()
	if dsn == "" {
		t.Errorf("Expected non-empty DSN")
	}
}

func TestConfigCustomDatabaseURL(t *testing.T) {
	customURL := "postgres://user:pass@remote:5433/mydb?sslmode=require"
	os.Setenv("DATABASE_URL", customURL)
	defer os.Unsetenv("DATABASE_URL")

	cfg := Load()
	if cfg.GetDSN() != customURL {
		t.Errorf("Expected %s, got %s", customURL, cfg.GetDSN())
	}
}
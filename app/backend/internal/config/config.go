package config

import (
	"fmt"
	"os"
	"strings"
)

// Config holds environment and runtime configuration
type Config struct {
	Port           string
	MLServiceURL   string
	UploadDir      string
	AllowedOrigins []string
	Environment    string

	// PostgreSQL Database configuration
	DBHost      string
	DBPort      string
	DBUser      string
	DBPassword  string
	DBName      string
	DBSSLMode   string
	DatabaseURL string
}

// Load reads configuration from environment variables or applies defaults
func Load() *Config {
	port := getEnv("PORT", "8080")
	if !strings.HasPrefix(port, ":") {
		port = ":" + port
	}

	mlURL := getEnv("ML_SERVICE_URL", "http://ml:8000")
	// If running on host and "ml" is not resolved, fallback to localhost:8000
	if env := getEnv("ENV", "development"); env == "local" || env == "development" {
		if os.Getenv("ML_SERVICE_URL") == "" {
			mlURL = "http://localhost:8000"
		}
	}

	uploadDir := getEnv("UPLOAD_DIR", "uploads")
	_ = os.MkdirAll(uploadDir, 0755)

	origins := getEnv("ALLOWED_ORIGINS", "*")
	var allowedOrigins []string
	for _, o := range strings.Split(origins, ",") {
		if trimmed := strings.TrimSpace(o); trimmed != "" {
			allowedOrigins = append(allowedOrigins, trimmed)
		}
	}

	return &Config{
		Port:           port,
		MLServiceURL:   mlURL,
		UploadDir:      uploadDir,
		AllowedOrigins: allowedOrigins,
		Environment:    getEnv("ENV", "development"),

		DBHost:      getEnv("DB_HOST", "localhost"),
		DBPort:      getEnv("DB_PORT", "5432"),
		DBUser:      getEnv("DB_USER", "postgres"),
		DBPassword:  getEnv("DB_PASSWORD", "postgres"),
		DBName:      getEnv("DB_NAME", "dasi_dalis"),
		DBSSLMode:   getEnv("DB_SSLMODE", "disable"),
		DatabaseURL: getEnv("DATABASE_URL", ""),
	}
}

// GetDSN returns the connection string for PostgreSQL
func (c *Config) GetDSN() string {
	if c.DatabaseURL != "" {
		return c.DatabaseURL
	}
	return fmt.Sprintf("host=%s port=%s user=%s password=%s dbname=%s sslmode=%s",
		c.DBHost, c.DBPort, c.DBUser, c.DBPassword, c.DBName, c.DBSSLMode)
}

func getEnv(key, defaultVal string) string {
	if val := os.Getenv(key); val != "" {
		return val
	}
	return defaultVal
}

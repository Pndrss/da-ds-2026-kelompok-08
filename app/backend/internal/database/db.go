package database

import (
	"context"
	"database/sql"
	"fmt"
	"log"
	"strings"
	"sync"
	"time"

	"github.com/dasi-dalis/backend/internal/config"
	_ "github.com/lib/pq"
)

// DB wraps the sql.DB instance with status metadata
type DB struct {
	*sql.DB
	cfg         *config.Config
	isConnected bool
	mu          sync.RWMutex
}

// FileRecord represents a record in the files table
type FileRecord struct {
	ID           int64     `json:"id"`
	Filename     string    `json:"filename"`
	OriginalName string    `json:"original_name"`
	Path         string    `json:"path"`
	SizeBytes    int64     `json:"size_bytes"`
	Extension    string    `json:"extension"`
	UploadedAt   time.Time `json:"uploaded_at"`
}

// EconomicRecord represents an indicator record in PostgreSQL
type EconomicRecord struct {
	ID                  int64     `json:"id"`
	KabupatenKota       string    `json:"kabupaten_kota"`
	Tahun               int       `json:"tahun"`
	PDRBMilyar          float64   `json:"pdrb_milyar"`
	IPM                 float64   `json:"ipm"`
	TingkatKemiskinan   float64   `json:"tingkat_kemiskinan_persen"`
	TingkatPengangguran float64   `json:"tingkat_pengangguran_persen"`
	CreatedAt           time.Time `json:"created_at"`
}

// AuditLogRecord represents an HTTP request audit log in PostgreSQL
type AuditLogRecord struct {
	ID         int64     `json:"id"`
	Method     string    `json:"method"`
	Path       string    `json:"path"`
	StatusCode int       `json:"status_code"`
	LatencyMs  int64     `json:"latency_ms"`
	ClientIP   string    `json:"client_ip"`
	CreatedAt  time.Time `json:"created_at"`
}

// Connect initializes PostgreSQL connection pool and runs initial migrations
func Connect(cfg *config.Config) *DB {
	dbWrapper := &DB{
		cfg:         cfg,
		isConnected: false,
	}

	dsn := cfg.GetDSN()
	log.Printf("[DB] Connecting to PostgreSQL at %s:%s (db: %s)...", cfg.DBHost, cfg.DBPort, cfg.DBName)

	db, err := sql.Open("postgres", dsn)
	if err != nil {
		log.Printf("[WARN] Failed to open PostgreSQL driver: %v", err)
		return dbWrapper
	}

	// Configure connection pool
	db.SetMaxOpenConns(25)
	db.SetMaxIdleConns(5)
	db.SetConnMaxLifetime(5 * time.Minute)
	db.SetConnMaxIdleTime(2 * time.Minute)

	// Verify connectivity with a quick timeout
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()

	if err := db.PingContext(ctx); err != nil {
		log.Printf("[WARN] PostgreSQL ping failed (database in degraded/offline mode): %v", err)
		dbWrapper.DB = db
		return dbWrapper
	}

	dbWrapper.DB = db
	dbWrapper.setIsConnected(true)
	log.Println("[INFO] Successfully connected to PostgreSQL database!")

	// Run schema migrations
	if err := dbWrapper.RunMigrations(); err != nil {
		log.Printf("[WARN] Error running PostgreSQL migrations: %v", err)
	} else {
		log.Println("[INFO] PostgreSQL schema migrations completed successfully.")
	}

	return dbWrapper
}

func (d *DB) setIsConnected(val bool) {
	d.mu.Lock()
	defer d.mu.Unlock()
	d.isConnected = val
}

// IsConnected returns whether the database is currently connected
func (d *DB) IsConnected() bool {
	if d == nil || d.DB == nil {
		return false
	}
	d.mu.RLock()
	defer d.mu.RUnlock()
	return d.isConnected
}

// CheckHealth pings the database and updates status
func (d *DB) CheckHealth() bool {
	if d == nil || d.DB == nil {
		return false
	}
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	err := d.PingContext(ctx)
	connected := (err == nil)
	d.setIsConnected(connected)
	return connected
}

// RunMigrations executes initial table creation scripts
func (d *DB) RunMigrations() error {
	if !d.IsConnected() || d.DB == nil {
		return fmt.Errorf("database not connected")
	}

	migrations := []string{
		`CREATE TABLE IF NOT EXISTS files (
			id SERIAL PRIMARY KEY,
			filename VARCHAR(255) NOT NULL,
			original_name VARCHAR(255) NOT NULL,
			path VARCHAR(500) NOT NULL,
			size_bytes BIGINT NOT NULL,
			extension VARCHAR(50) NOT NULL,
			uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
		);`,
		`CREATE TABLE IF NOT EXISTS audit_logs (
			id SERIAL PRIMARY KEY,
			method VARCHAR(10) NOT NULL,
			path VARCHAR(255) NOT NULL,
			status_code INT NOT NULL,
			latency_ms BIGINT NOT NULL,
			client_ip VARCHAR(50),
			created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
		);`,
		`CREATE TABLE IF NOT EXISTS economic_records (
			id SERIAL PRIMARY KEY,
			kabupaten_kota VARCHAR(100) NOT NULL,
			tahun INT NOT NULL,
			pdrb_milyar DOUBLE PRECISION DEFAULT 0.0,
			ipm DOUBLE PRECISION DEFAULT 0.0,
			tingkat_kemiskinan_persen DOUBLE PRECISION DEFAULT 0.0,
			tingkat_pengangguran_persen DOUBLE PRECISION DEFAULT 0.0,
			created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
			UNIQUE(kabupaten_kota, tahun)
		);`,
		`CREATE INDEX IF NOT EXISTS idx_economic_kabupaten ON economic_records(kabupaten_kota);`,
		`CREATE INDEX IF NOT EXISTS idx_economic_tahun ON economic_records(tahun);`,
		`CREATE INDEX IF NOT EXISTS idx_audit_created_at ON audit_logs(created_at);`,
	}

	for _, stmt := range migrations {
		if _, err := d.Exec(stmt); err != nil {
			return fmt.Errorf("migration statement failed [%s]: %w", stmt, err)
		}
	}
	return nil
}

// LogRequest logs HTTP requests asynchronously to PostgreSQL
func (d *DB) LogRequest(method, path string, statusCode int, latencyMs int64, clientIP string) {
	if !d.IsConnected() || d.DB == nil {
		return
	}
	go func() {
		query := `INSERT INTO audit_logs (method, path, status_code, latency_ms, client_ip) VALUES ($1, $2, $3, $4, $5)`
		_, _ = d.Exec(query, method, path, statusCode, latencyMs, clientIP)
	}()
}

// SaveFileRecord inserts file metadata into files table
func (d *DB) SaveFileRecord(filename, originalName, path string, sizeBytes int64, extension string) (*FileRecord, error) {
	if !d.IsConnected() || d.DB == nil {
		return nil, fmt.Errorf("database not connected")
	}

	query := `INSERT INTO files (filename, original_name, path, size_bytes, extension)
			  VALUES ($1, $2, $3, $4, $5)
			  RETURNING id, uploaded_at`

	record := &FileRecord{
		Filename:     filename,
		OriginalName: originalName,
		Path:         path,
		SizeBytes:    sizeBytes,
		Extension:    extension,
	}

	err := d.QueryRow(query, filename, originalName, path, sizeBytes, extension).Scan(&record.ID, &record.UploadedAt)
	if err != nil {
		return nil, err
	}
	return record, nil
}

// GetFiles retrieves uploaded file records from database
func (d *DB) GetFiles() ([]FileRecord, error) {
	if !d.IsConnected() || d.DB == nil {
		return nil, fmt.Errorf("database not connected")
	}

	query := `SELECT id, filename, original_name, path, size_bytes, extension, uploaded_at
			  FROM files ORDER BY uploaded_at DESC LIMIT 100`

	rows, err := d.Query(query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var records []FileRecord
	for rows.Next() {
		var rec FileRecord
		if err := rows.Scan(&rec.ID, &rec.Filename, &rec.OriginalName, &rec.Path, &rec.SizeBytes, &rec.Extension, &rec.UploadedAt); err == nil {
			records = append(records, rec)
		}
	}
	return records, nil
}

// GetEconomicRecords queries economic indicators from PostgreSQL
func (d *DB) GetEconomicRecords(kabupaten string, tahun int) ([]EconomicRecord, error) {
	if !d.IsConnected() || d.DB == nil {
		return nil, fmt.Errorf("database not connected")
	}

	var query strings.Builder
	query.WriteString("SELECT id, kabupaten_kota, tahun, pdrb_milyar, ipm, tingkat_kemiskinan_persen, tingkat_pengangguran_persen, created_at FROM economic_records WHERE 1=1")
	var args []interface{}
	argIdx := 1

	if kabupaten != "" {
		query.WriteString(fmt.Sprintf(" AND LOWER(kabupaten_kota) LIKE LOWER($%d)", argIdx))
		args = append(args, "%"+kabupaten+"%")
		argIdx++
	}
	if tahun > 0 {
		query.WriteString(fmt.Sprintf(" AND tahun = $%d", argIdx))
		args = append(args, tahun)
		argIdx++
	}
	query.WriteString(" ORDER BY tahun DESC, kabupaten_kota ASC LIMIT 500")

	rows, err := d.Query(query.String(), args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var records []EconomicRecord
	for rows.Next() {
		var r EconomicRecord
		if err := rows.Scan(&r.ID, &r.KabupatenKota, &r.Tahun, &r.PDRBMilyar, &r.IPM, &r.TingkatKemiskinan, &r.TingkatPengangguran, &r.CreatedAt); err == nil {
			records = append(records, r)
		}
	}
	return records, nil
}
package handlers

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/dasi-dalis/backend/internal/config"
	"github.com/dasi-dalis/backend/internal/database"
)

// FileInfo describes metadata of an uploaded file
type FileInfo struct {
	ID        int64     `json:"id,omitempty"`
	Name      string    `json:"name"`
	Size      int64     `json:"size"`
	ModTime   time.Time `json:"mod_time"`
	Extension string    `json:"extension"`
	Source    string    `json:"source"`
}

// UploadHandler handles file upload to backend storage and records metadata to PostgreSQL
func UploadHandler(cfg *config.Config, db *database.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
			return
		}

		// Security: 50MB max upload limit enforced on multipart reader
		err := r.ParseMultipartForm(50 << 20)
		if err != nil {
			http.Error(w, "File size exceeds 50MB limit", http.StatusBadRequest)
			return
		}

		file, handler, err := r.FormFile("file")
		if err != nil {
			http.Error(w, "No file uploaded or invalid form key 'file'", http.StatusBadRequest)
			return
		}
		defer file.Close()

		// Security: Strict extension validation
		ext := strings.ToLower(filepath.Ext(handler.Filename))
		if ext != ".csv" && ext != ".xlsx" && ext != ".xls" {
			http.Error(w, "Unsupported file format. Please upload .csv or .xlsx", http.StatusBadRequest)
			return
		}

		// Security: Sanitize filename to prevent Path Traversal (OWASP Directory Traversal Prevention)
		safeFilename := filepath.Base(filepath.Clean(handler.Filename))
		if safeFilename == "." || safeFilename == "" || strings.HasPrefix(safeFilename, ".") {
			http.Error(w, "Invalid or hidden filename detected", http.StatusBadRequest)
			return
		}

		dstPath := filepath.Join(cfg.UploadDir, safeFilename)
		dst, err := os.Create(dstPath)
		if err != nil {
			http.Error(w, fmt.Sprintf("Failed to save file: %v", err), http.StatusInternalServerError)
			return
		}
		defer dst.Close()

		bytesWritten, err := io.Copy(dst, file)
		if err != nil {
			http.Error(w, fmt.Sprintf("Failed to write file content: %v", err), http.StatusInternalServerError)
			return
		}

		var recordID int64
		// Save metadata to PostgreSQL using parameterized query (SQL Injection Prevention)
		if db != nil && db.IsConnected() {
			rec, err := db.SaveFileRecord(safeFilename, safeFilename, dstPath, bytesWritten, ext)
			if err == nil && rec != nil {
				recordID = rec.ID
			}
		}

		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"message":      "File uploaded securely",
			"filename":     safeFilename,
			"size":         bytesWritten,
			"db_record_id": recordID,
		})
	}
}

// ListFilesHandler lists available files from PostgreSQL database with fallback to uploads directory
func ListFilesHandler(cfg *config.Config, db *database.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var files []FileInfo

		// First try PostgreSQL
		if db != nil && db.IsConnected() {
			dbRecords, err := db.GetFiles()
			if err == nil && len(dbRecords) > 0 {
				for _, rec := range dbRecords {
					files = append(files, FileInfo{
						ID:        rec.ID,
						Name:      rec.Filename,
						Size:      rec.SizeBytes,
						ModTime:   rec.UploadedAt,
						Extension: rec.Extension,
						Source:    "database",
					})
				}
				w.Header().Set("Content-Type", "application/json")
				_ = json.NewEncoder(w).Encode(map[string]interface{}{
					"files":  files,
					"count":  len(files),
					"source": "postgresql",
				})
				return
			}
		}

		// Fallback to local uploads directory scan
		entries, err := os.ReadDir(cfg.UploadDir)
		if err != nil {
			http.Error(w, fmt.Sprintf("Cannot read uploads directory: %v", err), http.StatusInternalServerError)
			return
		}

		for _, entry := range entries {
			if !entry.IsDir() && !strings.HasPrefix(entry.Name(), ".") {
				info, err := entry.Info()
				if err == nil {
					files = append(files, FileInfo{
						Name:      entry.Name(),
						Size:      info.Size(),
						ModTime:   info.ModTime(),
						Extension: filepath.Ext(entry.Name()),
						Source:    "filesystem",
					})
				}
			}
		}

		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"files":  files,
			"count":  len(files),
			"source": "filesystem",
		})
	}
}
package middleware

import (
	"log"
	"net/http"
	"time"

	"github.com/dasi-dalis/backend/internal/database"
)

// responseWriterWrapper wraps http.ResponseWriter to capture response status code
type responseWriterWrapper struct {
	http.ResponseWriter
	statusCode int
}

func (rw *responseWriterWrapper) WriteHeader(code int) {
	rw.statusCode = code
	rw.ResponseWriter.WriteHeader(code)
}

// Logger logs each HTTP request and duration, optionally recording to PostgreSQL audit_logs
func Logger(db *database.DB) func(http.Handler) http.Handler {
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			start := time.Now()
			wrapped := &responseWriterWrapper{ResponseWriter: w, statusCode: http.StatusOK}

			next.ServeHTTP(wrapped, r)

			duration := time.Since(start)
			log.Printf("[%s] %s %d - %v (%s)", r.Method, r.URL.Path, wrapped.statusCode, duration, r.RemoteAddr)

			if db != nil && db.IsConnected() {
				db.LogRequest(r.Method, r.URL.Path, wrapped.statusCode, duration.Milliseconds(), r.RemoteAddr)
			}
		})
	}
}
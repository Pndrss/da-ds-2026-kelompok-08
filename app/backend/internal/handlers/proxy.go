package handlers

import (
	"encoding/json"
	"log"
	"net/http"
	"net/http/httputil"
	"net/url"
	"strings"
	"time"

	"github.com/dasi-dalis/backend/internal/config"
)

// NewMLProxy creates a reverse proxy forwarding requests to the Python ML FastAPI service
func NewMLProxy(cfg *config.Config) (http.Handler, error) {
	targetURL, err := url.Parse(cfg.MLServiceURL)
	if err != nil {
		return nil, err
	}

	proxy := httputil.NewSingleHostReverseProxy(targetURL)

	// Custom Director
	originalDirector := proxy.Director
	proxy.Director = func(req *http.Request) {
		originalDirector(req)
		req.Host = targetURL.Host

		// Forward headers
		if clientIP := req.Header.Get("X-Forwarded-For"); clientIP == "" {
			req.Header.Set("X-Forwarded-For", req.RemoteAddr)
		}
		req.Header.Set("X-Forwarded-Host", req.Host)
		req.Header.Set("X-Forwarded-Proto", "http")
	}

	// Custom Transport with timeouts
	proxy.Transport = &http.Transport{
		Proxy:                 http.ProxyFromEnvironment,
		ResponseHeaderTimeout: 60 * time.Second,
	}

	// Error Handler
	proxy.ErrorHandler = func(w http.ResponseWriter, req *http.Request, proxyErr error) {
		log.Printf("[PROXY ERROR] Failed to proxy request to ML service (%s): %v", req.URL.Path, proxyErr)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusBadGateway)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"error":          "ML Service Unavailable",
			"message":        "The Machine Learning upstream service is currently unreachable or starting up.",
			"path":           req.URL.Path,
			"ml_service_url": cfg.MLServiceURL,
			"detail":         proxyErr.Error(),
		})
	}

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Log target routing
		if strings.HasPrefix(r.URL.Path, "/api/ekonomi") || strings.HasPrefix(r.URL.Path, "/api/ml") || strings.HasPrefix(r.URL.Path, "/api/data") {
			proxy.ServeHTTP(w, r)
			return
		}
		http.NotFound(w, r)
	}), nil
}
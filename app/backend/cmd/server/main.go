package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/dasi-dalis/backend/internal/config"
	"github.com/dasi-dalis/backend/internal/database"
	"github.com/dasi-dalis/backend/internal/router"
)

func main() {
	cfg := config.Load()

	log.Printf("Starting DASI-DALIS Backend Go API Gateway on port %s (env: %s)", cfg.Port, cfg.Environment)
	log.Printf("Connecting to ML service at: %s", cfg.MLServiceURL)

	// Initialize PostgreSQL Database connection pool
	db := database.Connect(cfg)
	if db != nil && db.DB != nil {
		defer db.Close()
	}

	handler, err := router.Setup(cfg, db)
	if err != nil {
		log.Fatalf("Failed to initialize router: %v", err)
	}

	server := &http.Server{
		Addr:         cfg.Port,
		Handler:      handler,
		ReadTimeout:  30 * time.Second,
		WriteTimeout: 60 * time.Second,
		IdleTimeout:  120 * time.Second,
	}

	// Channel to listen for interrupt or terminate signals
	stop := make(chan os.Signal, 1)
	signal.Notify(stop, os.Interrupt, syscall.SIGTERM)

	go func() {
		if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Server error: %v", err)
		}
	}()

	log.Printf("Backend server listening on http://localhost%s", cfg.Port)

	// Block until signal is received
	<-stop
	log.Println("Shutting down backend server gracefully...")

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	if err := server.Shutdown(ctx); err != nil {
		log.Printf("Server forced shutdown: %v", err)
	}

	log.Println("Backend server stopped.")
}
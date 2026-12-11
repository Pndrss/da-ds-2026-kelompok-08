# Stage 1: Build binary
FROM golang:1.23-alpine AS builder

WORKDIR /app

# Enable CGO_ENABLED=0 for statically linked binary
ENV CGO_ENABLED=0     GOOS=linux

# Cache dependencies
COPY go.mod go.sum ./
RUN go mod download

# Copy source code
COPY . .

# Build static binary
RUN go build -ldflags="-s -w" -o /app/server ./cmd/server

# Stage 2: Minimal runtime image
FROM alpine:3.20 AS runner

WORKDIR /app

# Install ca-certificates and tzdata for secure network calls
RUN apk --no-cache add ca-certificates tzdata

# Create non-root user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Create uploads directory with permissions
RUN mkdir -p /app/uploads && chown -R appuser:appgroup /app

COPY --from=builder /app/server /app/server

USER appuser

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3   CMD wget --quiet --tries=1 --spider http://localhost:8080/health || exit 1

CMD ["/app/server"]
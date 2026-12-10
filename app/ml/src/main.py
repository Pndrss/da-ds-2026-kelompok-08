"""Main FastAPI Application Entrypoint."""
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .config import settings
from .routes.ekonomi import router as ekonomi_router
from .routes.ml_routes import router as ml_router
from .routes.cleaning import router as cleaning_router
from .services.ekonomi_service import EkonomiService


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifecycle event to initialize services and models."""
    try:
        app.state.ekonomi_service = EkonomiService(settings.DATA_FILE)
        print(f"[OK] EkonomiService initialized with dataset: {settings.DATA_FILE}")
    except Exception as e:
        print(f"[WARN] Failed to initialize EkonomiService: {e}")
        app.state.ekonomi_service = None
    yield


app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Machine Learning Modeling & Economic Analytics API for Provinsi Sumatera Utara",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes with /api prefix
app.include_router(ekonomi_router, prefix=settings.API_PREFIX)
app.include_router(ml_router, prefix=settings.API_PREFIX)
app.include_router(cleaning_router, prefix=settings.API_PREFIX)


@app.get("/health", tags=["Health"])
@app.get("/api/health", tags=["Health"])
def health_check(request: Request):
    """Health check endpoint."""
    is_loaded = getattr(request.app.state, "ekonomi_service", None) is not None
    return {
        "status": "healthy" if is_loaded else "degraded",
        "service": "ml-service",
        "version": settings.VERSION,
        "dataset_loaded": is_loaded,
        "dataset_file": str(settings.DATA_FILE),
    }


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """Global unhandled exception catcher."""
    return JSONResponse(
        status_code=500,
        content={"error": "Internal Server Error", "detail": str(exc)},
    )
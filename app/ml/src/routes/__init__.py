"""API Routes Package."""
from .ekonomi import router as ekonomi_router
from .ml_routes import router as ml_router
from .cleaning import router as cleaning_router

__all__ = ["ekonomi_router", "ml_router", "cleaning_router"]
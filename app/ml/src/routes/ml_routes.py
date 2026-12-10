"""Machine Learning Specialized Endpoints."""
from typing import List, Optional
from fastapi import APIRouter, HTTPException, Query, Request
from pydantic import BaseModel, Field

router = APIRouter(prefix="/ml", tags=["Machine Learning"])


class ClusterRequest(BaseModel):
    features: Optional[List[str]] = ["pertumbuhan", "pdrb_adhk", "ipm_lf", "kemiskinan", "tpt"]
    n_clusters: Optional[int] = 3
    metric: Optional[str] = "euclidean"


class ForecastRequest(BaseModel):
    indikator: Optional[str] = "pertumbuhan"
    future_years: Optional[List[int]] = [2026, 2027, 2028]


class RiskPredictionInput(BaseModel):
    pertumbuhan_lag1: float = Field(..., ge=-50.0, le=100.0, description="Pertumbuhan ekonomi tahun sebelumnya (%)")
    kemiskinan: float = Field(..., ge=0.0, le=100.0, description="Persentase penduduk miskin (%)")
    ipm_lf: float = Field(..., ge=0.0, le=100.0, description="Indeks Pembangunan Manusia (0-100)")
    tpt: float = Field(..., ge=0.0, le=100.0, description="Tingkat Pengangguran Terbuka (%)")
    tpak: float = Field(..., ge=0.0, le=100.0, description="Tingkat Partisipasi Angkatan Kerja (%)")
    pdrb_adhk: float = Field(..., ge=0.0, le=10000000.0, description="PDRB ADHK (Miliar Rupiah)")
    share_primer_persen: Optional[float] = Field(None, ge=0.0, le=100.0)
    share_tersier_persen: Optional[float] = Field(None, ge=0.0, le=100.0)
    pertumbuhan_primer_lag1: Optional[float] = Field(None, ge=-50.0, le=100.0)
    pertumbuhan_tersier_lag1: Optional[float] = Field(None, ge=-50.0, le=100.0)


def get_service(request: Request):
    service = getattr(request.app.state, "ekonomi_service", None)
    if not service:
        raise HTTPException(status_code=500, detail="EkonomiService is not initialized")
    return service


@router.post("/cluster")
def cluster_regions(payload: ClusterRequest, request: Request):
    """Cluster regions into economic profiles using K-Means (supports Euclidean, Manhattan, Chebyshev, Minkowski)."""
    return get_service(request).get_ml_clustering(payload.features, payload.n_clusters, payload.metric or "euclidean")


@router.get("/k-optimization")
def get_k_optimization(request: Request):
    """Evaluate K-Means k=2..6 via Elbow SSE, Silhouette, Davies-Bouldin Index (DBI), and Calinski-Harabasz Index."""
    return get_service(request).get_ml_k_optimization()


@router.get("/optimization-diagnostics")
def get_optimization_diagnostics(request: Request, indikator: str = Query("pertumbuhan")):
    """Return Gradient Descent (Armijo Backtracking) and Subgradient optimization convergence diagnostics."""
    return get_service(request).get_ml_optimization_diagnostics(indikator)


@router.post("/predict")
def predict_trend(payload: ForecastRequest, request: Request):
    """Forecast indicator trends for future years with Scikit-Learn Linear Regression."""
    return get_service(request).get_ml_forecast(payload.indikator, payload.future_years)


@router.get("/pca")
def perform_pca(request: Request, n_components: int = Query(3, ge=2, le=5)):
    """Perform Principal Component Analysis (PCA) on multi-dimensional indicators."""
    return get_service(request).get_ml_pca(n_components)


@router.get("/model-comparison")
def get_model_comparison(request: Request):
    """Return 4-algorithm regularized model comparison (Random Forest, HistGradientBoosting,
    Logistic Regression, Soft Voting Ensemble) including Train/Test accuracy, Gap, CV5, and Feature Importances.
    """
    return get_service(request).get_model_comparison()


@router.post("/predict-risk")
def predict_growth_risk(payload: RiskPredictionInput, request: Request):
    """Predict economic growth risk (Berisiko Melambat vs Tumbuh Resilien) for a region with policy recommendations."""
    extra = {
        k: v for k, v in {
            "share_primer_persen": payload.share_primer_persen,
            "share_tersier_persen": payload.share_tersier_persen,
            "pertumbuhan_primer_lag1": payload.pertumbuhan_primer_lag1,
            "pertumbuhan_tersier_lag1": payload.pertumbuhan_tersier_lag1,
        }.items() if v is not None
    }
    return get_service(request).predict_risk(
        pertumbuhan_lag1=payload.pertumbuhan_lag1,
        kemiskinan=payload.kemiskinan,
        ipm_lf=payload.ipm_lf,
        tpt=payload.tpt,
        tpak=payload.tpak,
        pdrb_adhk=payload.pdrb_adhk,
        **extra,
    )


@router.get("/risk-distribution")
def get_risk_distribution(request: Request):
    """Get regional risk status distribution across all 33 Kabupaten/Kota in Sumatera Utara."""
    return get_service(request).get_risk_distribution()


@router.post("/train")
def train_and_reload(request: Request):
    """Reload dataset and retrain internal machine learning models."""
    service = get_service(request)
    try:
        service.reload()
        return {"status": "success", "message": "ML models retrained and data reloaded successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrain models: {str(e)}")


@router.get("/metrics")
def get_model_metrics(request: Request):
    """Return model performance metrics (R2 scores, silhouette score, inertia, and supervised comparison)."""
    service = get_service(request)
    cluster_res = service.get_ml_clustering()
    forecast_res = service.get_ml_forecast("pertumbuhan", [2026])
    comparison_res = service.get_model_comparison()

    return {
        "clustering": {
            "algorithm": "K-Means",
            "n_clusters": cluster_res.get("n_clusters"),
            "silhouette_score": cluster_res.get("silhouette_score"),
            "inertia": cluster_res.get("inertia"),
        },
        "regression": {
            "algorithm": "Linear Regression & Weighted Moving Average",
            "provincial_r2_score": forecast_res.get("provincial_trend", {}).get("r2_score"),
            "provincial_mse": forecast_res.get("provincial_trend", {}).get("mse"),
        },
        "supervised_classification": comparison_res
    }
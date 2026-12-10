"""Economic Growth & Indicator Prediction Models.

Combines closed-form OLS Linear Regression, Weighted Moving Average (WMA-3),
and explicit iterative optimizers from the reference material:
- Squared Loss Gradient Descent with Armijo Backtracking Line Search
- L1 / MAE Subgradient Descent with diminishing step size (robust to outlier shocks)
"""
from typing import Dict, Any, List, Optional
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score

try:
    from .optimization import optimize_squared_loss_gd, optimize_l1_loss_subgradient
except ImportError:
    from optimization import optimize_squared_loss_gd, optimize_l1_loss_subgradient


class TrendPredictor:
    """Predicts economic trends and projections using Linear Regression, Gradient Descent, and WMA."""

    def __init__(self):
        self.models: Dict[str, LinearRegression] = {}
        self.metrics: Dict[str, Dict[str, float]] = {}

    def fit_predict_linear(
        self,
        years: List[int],
        values: List[float],
        future_years: List[int]
    ) -> Dict[str, Any]:
        """Fit a linear regression model on historical data and forecast future values."""
        if len(years) < 2 or len(values) < 2:
            return {
                "historical_years": years,
                "historical_values": values,
                "future_years": future_years,
                "predicted_values": [values[-1] if values else 0.0 for _ in future_years],
                "r2_score": 0.0,
                "mse": 0.0,
                "slope": 0.0,
                "intercept": 0.0
            }

        X = np.array(years).reshape(-1, 1)
        y = np.array(values)

        model = LinearRegression()
        model.fit(X, y)

        fitted = model.predict(X)
        r2 = float(r2_score(y, fitted)) if len(years) > 2 else 1.0
        mse = float(mean_squared_error(y, fitted))

        X_future = np.array(future_years).reshape(-1, 1)
        y_future = model.predict(X_future)

        return {
            "historical_years": years,
            "historical_values": [round(float(v), 2) for v in values],
            "future_years": future_years,
            "predicted_values": [round(float(v), 2) for v in y_future],
            "r2_score": round(r2, 4),
            "mse": round(mse, 4),
            "slope": round(float(model.coef_[0]), 4),
            "intercept": round(float(model.intercept_), 4)
        }

    def fit_predict_gradient_descent(
        self,
        years: List[int],
        values: List[float],
        future_years: List[int],
        mode: str = "squared_loss_gd",
    ) -> Dict[str, Any]:
        """Fit trend line using Gradient Descent + Armijo Backtracking or L1 Subgradient Descent."""
        if len(years) < 2 or len(values) < 2:
            return {
                "method": mode,
                "predicted_values": [values[-1] if values else 0.0 for _ in future_years],
                "iterations": 0,
                "final_loss": 0.0,
            }

        x_raw = np.array(years, dtype=float)
        y_raw = np.array(values, dtype=float)
        mean_x = float(np.mean(x_raw))
        std_x = float(np.std(x_raw)) or 1.0
        X_scaled = ((x_raw - mean_x) / std_x).reshape(-1, 1)

        if mode == "l1_subgradient":
            opt = optimize_l1_loss_subgradient(X_scaled, y_raw, max_iter=400)
        else:
            opt = optimize_squared_loss_gd(X_scaled, y_raw, l2_reg=0.0, alpha=0.2, beta=0.5, max_iter=300)

        w_scaled = float(opt["weights"][0])
        b_scaled = float(opt["intercept"])

        # Map scaled parameters back to calendar years
        slope = w_scaled / std_x
        intercept = b_scaled - slope * mean_x

        fitted = slope * x_raw + intercept
        mse = float(mean_squared_error(y_raw, fitted))
        mae = float(mean_absolute_error(y_raw, fitted))
        X_fut = np.array(future_years, dtype=float)
        y_fut = slope * X_fut + intercept

        return {
            "method": opt["method"],
            "historical_years": years,
            "future_years": future_years,
            "predicted_values": [round(float(v), 2) for v in y_fut],
            "slope": round(slope, 4),
            "intercept": round(intercept, 4),
            "mse": round(mse, 4),
            "mae": round(mae, 4),
            "iterations": int(opt["iterations"]),
            "final_loss": opt["final_loss"],
            "loss_history": opt["loss_history"],
            "total_backtracks": opt.get("total_backtracks", 0),
        }

    def predict_weighted_moving_average(
        self,
        values: List[float],
        window: int = 3,
        weights: Optional[List[float]] = None
    ) -> float:
        """Calculate weighted moving average forecast."""
        if not values:
            return 0.0
        if len(values) < window:
            return float(np.mean(values))

        recent = values[-window:]
        if weights is None:
            weights = list(range(1, window + 1))

        weights = np.array(weights) / sum(weights)
        forecast = float(np.dot(recent, weights))
        return round(forecast, 2)

    def forecast_indicators(
        self,
        df: pd.DataFrame,
        indikator: str = "pertumbuhan",
        target_year: int = 2026
    ) -> List[Dict[str, Any]]:
        """Forecast a specific indicator for all regions."""
        results = []
        kab = df[df["tingkat_wilayah"] == "Kabupaten/Kota"]

        for kode, group in kab.groupby("kode_wilayah"):
            group = group.sort_values("tahun")
            nama = group["nama_wilayah"].iloc[0]
            valid = group[["tahun", indikator]].dropna()

            if valid.empty:
                continue

            years = valid["tahun"].astype(int).tolist()
            vals = valid[indikator].astype(float).tolist()

            lr_res = self.fit_predict_linear(years, vals, [target_year])
            lr_pred = lr_res["predicted_values"][0] if lr_res["predicted_values"] else vals[-1]

            wma_pred = self.predict_weighted_moving_average(vals, window=3)

            results.append({
                "kode_wilayah": int(kode),
                "nama_wilayah": nama,
                "nilai_terakhir": round(vals[-1], 2),
                "tahun_terakhir": years[-1],
                "prediksi_linear": lr_pred,
                "prediksi_wma3": wma_pred,
                "r2_score": lr_res["r2_score"],
                "target_year": target_year
            })

        return sorted(results, key=lambda x: x["prediksi_wma3"], reverse=True)
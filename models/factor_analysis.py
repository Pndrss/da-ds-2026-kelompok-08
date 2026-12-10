"""Factor Analysis and Correlation Modelling using PCA & Scipy."""
from typing import Dict, Any, List
import pandas as pd
from scipy import stats
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler


class FactorAnalyzer:
    """Performs multivariate factor analysis, PCA, and correlation matrix calculations."""

    @staticmethod
    def calculate_correlations(
        df: pd.DataFrame,
        target_col: str,
        feature_cols: List[str],
        labels: Dict[str, str] = None
    ) -> Dict[str, Any]:
        """Compute Pearson correlation and p-values against target column."""
        labels = labels or {}
        available = [c for c in feature_cols if c in df.columns]
        data = df[available].dropna()

        if target_col not in data.columns or len(data) < 4:
            return {"error": "Insufficient data points for correlation analysis"}

        korelasi = {}
        for col in available:
            if col == target_col:
                continue
            valid = data[[target_col, col]].dropna()
            if len(valid) > 3:
                corr, pval = stats.pearsonr(valid[target_col], valid[col])
                korelasi[col] = {
                    "label": labels.get(col, col),
                    "korelasi": round(float(corr), 4),
                    "p_value": round(float(pval), 4),
                    "signifikan": bool(pval < 0.05),
                    "kekuatan": "Kuat" if abs(corr) > 0.6 else ("Sedang" if abs(corr) > 0.3 else "Lemah"),
                    "arah": "Positif" if corr > 0 else "Negatif",
                }

        corr_matrix = data[available].corr().round(4)
        matrix = {}
        for col in corr_matrix.columns:
            matrix[col] = {
                "label": labels.get(col, col),
                "values": {k: float(v) for k, v in corr_matrix[col].items()}
            }

        sorted_factors = sorted(korelasi.items(), key=lambda x: abs(x[1]["korelasi"]), reverse=True)

        return {
            "target": target_col,
            "target_label": labels.get(target_col, target_col),
            "korelasi": korelasi,
            "faktor_terpengaruh": [{"indikator": k, **v} for k, v in sorted_factors],
            "matrix": matrix
        }

    @staticmethod
    def perform_pca(
        df: pd.DataFrame,
        feature_cols: List[str],
        n_components: int = 3
    ) -> Dict[str, Any]:
        """Perform Principal Component Analysis on features."""
        available = [c for c in feature_cols if c in df.columns]
        data = df[available].dropna()

        if len(data) < n_components or len(available) < n_components:
            return {"error": "Not enough features or samples for PCA"}

        scaler = StandardScaler()
        scaled_data = scaler.fit_transform(data)

        pca = PCA(n_components=min(n_components, len(available)))
        transformed = pca.fit_transform(scaled_data)

        components = []
        for i, comp in enumerate(pca.components_):
            components.append({
                "component": f"PC{i + 1}",
                "explained_variance_ratio": round(float(pca.explained_variance_ratio_[i]), 4),
                "loadings": {col: round(float(weight), 4) for col, weight in zip(available, comp)}
            })

        return {
            "n_components": pca.n_components_,
            "total_explained_variance": round(float(sum(pca.explained_variance_ratio_)), 4),
            "components": components,
            "sample_coordinates": [
                {"row_id": int(idx), "pc1": round(float(row[0]), 3), "pc2": round(float(row[1]), 3) if len(row) > 1 else 0.0}
                for idx, row in enumerate(transformed[:50])
            ]
        }
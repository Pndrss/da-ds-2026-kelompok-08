"""Classification and Clustering Models for Regional Economic Profiles."""
from typing import Dict, Any, List
import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score


class EconomicClusterClassifier:
    """Clusters Kabupaten/Kota using K-Means on multi-dimensional economic indicators."""

    def __init__(self, n_clusters: int = 3, random_state: int = 42):
        self.n_clusters = n_clusters
        self.random_state = random_state
        self.model = KMeans(n_clusters=n_clusters, random_state=random_state, n_init=10)
        self.scaler = StandardScaler()

    def fit_predict(
        self,
        df: pd.DataFrame,
        features: List[str]
    ) -> Dict[str, Any]:
        """Fit KMeans clustering on regions using specified features."""
        available_features = [f for f in features if f in df.columns]
        if not available_features:
            return {"error": "No valid features found for clustering"}

        data = df[available_features].dropna()
        if len(data) < self.n_clusters:
            return {"error": "Not enough data points for clustering"}

        # Standardize features
        scaled = self.scaler.fit_transform(data)

        # Fit model
        labels = self.model.fit_predict(scaled)

        # Calculate evaluation metrics
        sil_score = float(silhouette_score(scaled, labels)) if len(data) > self.n_clusters else 0.0
        inertia = float(self.model.inertia_)

        # Prepare labeled dataset
        clustered_df = df.loc[data.index].copy()
        clustered_df["cluster"] = labels

        # Rank clusters based on average economic growth / PDRB
        rank_metric = "pertumbuhan" if "pertumbuhan" in clustered_df.columns else available_features[0]
        cluster_means = clustered_df.groupby("cluster")[rank_metric].mean()
        sorted_clusters = cluster_means.sort_values(ascending=False).index.tolist()

        cluster_labels_map = {
            sorted_clusters[0]: "Tinggi",
            sorted_clusters[1] if len(sorted_clusters) > 1 else 0: "Menengah",
            sorted_clusters[2] if len(sorted_clusters) > 2 else 0: "Rendah / Berisiko",
        }

        clustered_df["kategori_cluster"] = clustered_df["cluster"].map(cluster_labels_map)

        # Summary statistics per cluster
        summary = []
        for c_id in sorted_clusters:
            c_data = clustered_df[clustered_df["cluster"] == c_id]
            stats = {
                "cluster_id": int(c_id),
                "kategori": cluster_labels_map.get(c_id, f"Cluster {c_id}"),
                "jumlah_wilayah": int(len(c_data)),
                "rata_rata": {
                    col: round(float(c_data[col].mean()), 2)
                    for col in available_features
                }
            }
            summary.append(stats)

        records = clustered_df[
            ["kode_wilayah", "nama_wilayah", "cluster", "kategori_cluster"] + available_features
        ].to_dict(orient="records")

        return {
            "n_clusters": self.n_clusters,
            "silhouette_score": round(sil_score, 4),
            "inertia": round(inertia, 2),
            "features_used": available_features,
            "cluster_summary": summary,
            "data": records
        }


class TrendClassifier:
    """Classifies indicator trajectory into Tumbuh, Stagnan, or Berisiko Melambat."""

    @staticmethod
    def classify_series(
        values: List[float],
        arah_baik: str = "naik"
    ) -> Dict[str, Any]:
        """Classify trajectory of a time series."""
        if len(values) < 2:
            return {"status": "Stagnan", "perubahan_terakhir": 0.0, "rata_rata_perubahan": 0.0}

        changes = [values[i] - values[i - 1] for i in range(1, len(values))]
        avg_change = sum(changes) / len(changes)
        last_change = changes[-1]

        if arah_baik == "naik":
            if avg_change > 0.3 and last_change > 0:
                status = "Tumbuh"
            elif avg_change < -0.1 or last_change < -0.3:
                status = "Berisiko Melambat"
            else:
                status = "Stagnan"
        else:  # arah_baik == 'turun' (e.g. kemiskinan, pengangguran)
            if avg_change < -0.3 and last_change < 0:
                status = "Membaik"
            elif avg_change > 0.1 or last_change > 0.3:
                status = "Berisiko Memburuk"
            else:
                status = "Stagnan"

        return {
            "status": status,
            "perubahan_terakhir": round(float(last_change), 2),
            "rata_rata_perubahan": round(float(avg_change), 2)
        }
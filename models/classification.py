"""Classification and Clustering Models for Regional Economic Profiles.

Implements K-Means clustering concepts from reference/K-Means_Clustering.pdf:
- Similarity/dissimilarity distance options: Euclidean, City-Block (Manhattan),
  Chebyshev, and Minkowski.
- Iterative assignment and centroid updates until membership convergence.
- Multi-metric cluster quality & Elbow optimization for k: SSE (Inertia),
  Silhouette Coefficient, Davies-Bouldin Index (DBI), Calinski-Harabasz Index (CH).
"""
from typing import Dict, Any, List, Iterable, Optional
import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import (
    silhouette_score,
    davies_bouldin_score,
    calinski_harabasz_score,
)


def _pairwise_distance(X: np.ndarray, centroids: np.ndarray, metric: str = "euclidean", p: int = 3) -> np.ndarray:
    """Compute distance matrix (n_samples, n_clusters) under chosen similarity/dissimilarity metric."""
    diff = np.abs(X[:, None, :] - centroids[None, :, :])
    m = metric.lower()
    if m in ("manhattan", "city-block", "cityblock", "l1"):
        return np.sum(diff, axis=2)
    if m in ("chebyshev", "linf"):
        return np.max(diff, axis=2)
    if m == "minkowski":
        return np.power(np.sum(np.power(diff, p), axis=2), 1.0 / p)
    # Default: Euclidean
    return np.sqrt(np.sum(diff ** 2, axis=2))


class EconomicClusterClassifier:
    """Clusters Kabupaten/Kota using K-Means on multi-dimensional economic indicators."""

    VALID_METRICS = ("euclidean", "manhattan", "chebyshev", "minkowski")

    def __init__(self, n_clusters: int = 3, random_state: int = 42, metric: str = "euclidean"):
        self.n_clusters = n_clusters
        self.random_state = random_state
        self.metric = metric if metric in self.VALID_METRICS else "euclidean"
        self.model = KMeans(n_clusters=n_clusters, random_state=random_state, n_init=10)
        self.scaler = StandardScaler()

    def _fit_iterative_kmeans(self, scaled: np.ndarray, max_iter: int = 100) -> tuple[np.ndarray, np.ndarray, int, float]:
        """Iterative K-Means (Slides 16 & 29) supporting custom similarity/dissimilarity metrics."""
        if self.metric == "euclidean":
            labels = self.model.fit_predict(scaled)
            return labels, self.model.cluster_centers_, int(self.model.n_iter_), float(self.model.inertia_)

        rng = np.random.default_rng(self.random_state)
        n_samples = len(scaled)
        init_idx = rng.choice(n_samples, size=self.n_clusters, replace=False)
        centroids = scaled[init_idx].copy()
        prev_labels: Optional[np.ndarray] = None
        n_iter = 0

        for step in range(1, max_iter + 1):
            n_iter = step
            dists = _pairwise_distance(scaled, centroids, metric=self.metric)
            labels = np.argmin(dists, axis=1)
            if prev_labels is not None and np.array_equal(labels, prev_labels):
                break
            prev_labels = labels
            new_centroids = centroids.copy()
            for cid in range(self.n_clusters):
                members = scaled[labels == cid]
                if len(members) > 0:
                    new_centroids[cid] = np.mean(members, axis=0)
            centroids = new_centroids

        final_dists = _pairwise_distance(scaled, centroids, metric=self.metric)
        labels = np.argmin(final_dists, axis=1)
        sse = float(np.sum((scaled - centroids[labels]) ** 2))
        return labels, centroids, n_iter, sse

    def fit_predict(
        self,
        df: pd.DataFrame,
        features: List[str],
        metric: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Fit KMeans clustering on regions using specified features and distance metric."""
        if metric is not None and metric in self.VALID_METRICS:
            self.metric = metric

        available_features = [f for f in features if f in df.columns]
        if not available_features:
            return {"error": "No valid features found for clustering"}

        data = df[available_features].dropna()
        if len(data) < self.n_clusters:
            return {"error": "Not enough data points for clustering"}

        # Standardize features
        scaled = self.scaler.fit_transform(data)

        # Fit model
        labels, centroids, n_iter, inertia = self._fit_iterative_kmeans(scaled)

        # Calculate multi-metric cluster validation (Slide 32)
        n_unique = len(set(labels))
        can_score = 1 < n_unique < len(data)
        sil_score = float(silhouette_score(scaled, labels)) if can_score else 0.0
        dbi_score = float(davies_bouldin_score(scaled, labels)) if can_score else 0.0
        ch_score = float(calinski_harabasz_score(scaled, labels)) if can_score else 0.0

        # Prepare labeled dataset
        clustered_df = df.loc[data.index].copy()
        clustered_df["cluster"] = labels

        # Rank clusters based on average economic growth / PDRB
        rank_metric = "pertumbuhan" if "pertumbuhan" in clustered_df.columns else available_features[0]
        cluster_means = clustered_df.groupby("cluster")[rank_metric].mean()
        sorted_clusters = cluster_means.sort_values(ascending=False).index.tolist()

        base_names = ["Tinggi", "Menengah", "Rendah / Berisiko"]
        cluster_labels_map = {
            cid: base_names[idx] if idx < len(base_names) else f"Klaster {idx + 1}"
            for idx, cid in enumerate(sorted_clusters)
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
            "metric": self.metric,
            "n_iter": n_iter,
            "silhouette_score": round(sil_score, 4),
            "davies_bouldin_index": round(dbi_score, 4),
            "calinski_harabasz_index": round(ch_score, 2),
            "inertia": round(inertia, 2),
            "features_used": available_features,
            "cluster_summary": summary,
            "data": records
        }

    @staticmethod
    def evaluate_k_range(
        df: pd.DataFrame,
        features: List[str],
        k_range: Iterable[int] = range(2, 7),
        random_state: int = 42,
    ) -> Dict[str, Any]:
        """Evaluate K-Means quality metrics across k=2..6 (Elbow SSE, Silhouette, DBI, C-H Index)."""
        available_features = [f for f in features if f in df.columns]
        if not available_features:
            return {"error": "No valid features found for k optimization"}

        data = df[available_features].dropna()
        if len(data) < 3:
            return {"error": "Not enough samples for k optimization"}

        scaled = StandardScaler().fit_transform(data)
        evaluations = []

        for k in k_range:
            if k < 2 or k >= len(data):
                continue
            km = KMeans(n_clusters=k, random_state=random_state, n_init=10)
            labels = km.fit_predict(scaled)
            sse = float(km.inertia_)
            sil = float(silhouette_score(scaled, labels))
            dbi = float(davies_bouldin_score(scaled, labels))
            ch = float(calinski_harabasz_score(scaled, labels))
            evaluations.append({
                "k": int(k),
                "sse": round(sse, 2),
                "silhouette_score": round(sil, 4),
                "davies_bouldin_index": round(dbi, 4),
                "calinski_harabasz_index": round(ch, 2),
                "n_iter": int(km.n_iter_),
            })

        # Automatic Elbow detection via normalized perpendicular distance to chord
        elbow_k = evaluations[0]["k"] if evaluations else 3
        if len(evaluations) >= 3:
            ks = np.array([e["k"] for e in evaluations], dtype=float)
            sses = np.array([e["sse"] for e in evaluations], dtype=float)
            k_span = float(ks[-1] - ks[0]) or 1.0
            s_span = float(sses[0] - sses[-1]) or 1.0
            kx = (ks - ks[0]) / k_span
            sy = (sses - sses[-1]) / s_span
            p1 = np.array([kx[0], sy[0]])
            p2 = np.array([kx[-1], sy[-1]])
            lv = p2 - p1
            line_len = float(np.hypot(lv[0], lv[1]))
            if line_len > 0:
                dists = [
                    abs(lv[0] * (sy[i] - p1[1]) - lv[1] * (kx[i] - p1[0])) / line_len
                    for i in range(len(evaluations))
                ]
                elbow_k = int(evaluations[int(np.argmax(dists))]["k"])

        best_sil_k = max(evaluations, key=lambda x: x["silhouette_score"])["k"] if evaluations else 3
        best_dbi_k = min(evaluations, key=lambda x: x["davies_bouldin_index"])["k"] if evaluations else 3

        return {
            "features_used": available_features,
            "n_samples": int(len(data)),
            "evaluations": evaluations,
            "recommended_elbow_k": elbow_k,
            "best_silhouette_k": int(best_sil_k),
            "best_dbi_k": int(best_dbi_k),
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
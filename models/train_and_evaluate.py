"""Standalone Training and Evaluation Script for DASI-DALIS ML Models.

Maps to Week 6: Statistical Analytics, Regression, PCA, Clustering, and Supervised Learning (BAB V).
"""
from pathlib import Path
import json
import pandas as pd
import numpy as np

from prediction import TrendPredictor
from classification import EconomicClusterClassifier
from factor_analysis import FactorAnalyzer
from priority import PriorityScorer
from supervised_classification import EconomicRiskClassifier


def load_dataset(dataset_path: Path) -> pd.DataFrame:
    if not dataset_path.exists():
        raise FileNotFoundError(f"Dataset not found at {dataset_path}")
    df = pd.read_csv(dataset_path)
    numeric_cols = [
        "pertumbuhan", "pdrb_adhk", "pdrb_perkapita_adhk", "ipm_lf",
        "kemiskinan", "tpt", "tpak"
    ]
    for col in numeric_cols:
        if col in df.columns:
            df[col] = pd.to_numeric(df[col], errors="coerce")
    return df


def main():
    root_dir = Path(__file__).resolve().parent.parent
    data_path = root_dir / "data" / "processed" / "dataset_ekonomi_sumut_final.csv"
    if not data_path.exists():
        data_path = root_dir / "data" / "dataset_ekonomi_sumut_final.csv"

    print("=" * 60)
    print("DASI-DALIS MACHINE LEARNING MODELING & EVALUATION")
    print("=" * 60)
    print(f"Loading data from: {data_path}")
    df = load_dataset(data_path)
    aktual = df[df["jenis_data"] == "Aktual"].copy()
    kab = aktual[aktual["tingkat_wilayah"] == "Kabupaten/Kota"]
    tahun_terbaru = int(kab["tahun"].max())
    data_terbaru = kab[kab["tahun"] == tahun_terbaru]
    print(f"Data shape: {df.shape} | Latest Year: {tahun_terbaru} (Kab/Kota: {len(data_terbaru)})")

    # 1. K-Means Clustering
    print("\n[1] K-MEANS REGIONAL ECONOMIC CLUSTERING (K=3)")
    features = ["pertumbuhan", "pdrb_adhk", "ipm_lf", "kemiskinan", "tpt"]
    cluster_model = EconomicClusterClassifier(n_clusters=3, random_state=42)
    cluster_results = cluster_model.fit_predict(data_terbaru, features)
    print(f" - Silhouette Score : {cluster_results.get('silhouette_score')}")
    print(f" - Inertia (WCSS)    : {cluster_results.get('inertia')}")
    for c in cluster_results.get("cluster_summary", []):
        print(f"   * Cluster {c['cluster_id']} ({c['kategori']}): {c['jumlah_wilayah']} wilayah | Rerata Pertumbuhan: {c['rata_rata'].get('pertumbuhan')}%")

    # 2. Linear Regression (OLS) & WMA-3 Forecasting
    print("\n[2] LINEAR REGRESSION (OLS) & WMA-3 FORECASTING")
    predictor = TrendPredictor()
    prov_yearly = kab.groupby("tahun")["pertumbuhan"].mean().dropna().reset_index().sort_values("tahun")
    years = prov_yearly["tahun"].astype(int).tolist()
    vals = prov_yearly["pertumbuhan"].astype(float).tolist()
    prov_ols = predictor.fit_predict_linear(years, vals, [2026])
    prov_wma = predictor.predict_weighted_moving_average(vals, window=3)
    print(f" - Provincial Slope (beta_1) : {prov_ols.get('slope')}%/tahun")
    print(f" - Goodness of Fit (R^2)     : {prov_ols.get('r2_score')}")
    print(f" - Mean Squared Error (MSE)  : {prov_ols.get('mse')}")
    print(f" - Proyeksi 2026 (OLS)       : {prov_ols['predicted_values'][0]}%")
    print(f" - Proyeksi 2026 (WMA-3)     : {prov_wma}%")

    # 3. PCA & Factor Analysis
    print("\n[3] PRINCIPAL COMPONENT ANALYSIS (PCA)")
    pca_results = FactorAnalyzer.perform_pca(data_terbaru, features, n_components=3)
    print(f" - Total Explained Variance : {pca_results.get('total_explained_variance') * 100:.2f}%")
    for comp in pca_results.get("components", []):
        print(f"   * {comp['component']}: {comp['explained_variance_ratio'] * 100:.2f}% variansi dijelaskan")

    # 4. Pearson Correlation Matrix
    print("\n[4] PEARSON CORRELATION (Target: Pertumbuhan)")
    corr_results = FactorAnalyzer.calculate_correlations(
        data_terbaru,
        target_col="pertumbuhan",
        feature_cols=features,
        labels={"pdrb_adhk": "PDRB ADHK", "ipm_lf": "IPM", "kemiskinan": "Kemiskinan", "tpt": "TPT"}
    )
    for factor in corr_results.get("faktor_terpengaruh", []):
        sig = "Signifikan (p < 0.05)" if factor["signifikan"] else "Tidak Signifikan"
        print(f"   * {factor['label']}: r = {factor['korelasi']} ({factor['kekuatan']} - {factor['arah']}) | {sig}")

    # 5. Supervised Learning: 3-Algorithm Comparison (BAB V)
    print("\n[5] SUPERVISED LEARNING: 3-ALGORITHM BENCHMARK (BAB V)")
    risk_clf = EconomicRiskClassifier(random_state=42)
    sup_metrics = risk_clf.train_and_compare(df)
    for m in sup_metrics.get("models_comparison", []):
        status_f1 = "[LULUS >= 0.70]" if m["target_f1_achieved"] else "[BELUM >= 0.70]"
        status_rec = "[LULUS >= 0.70]" if m["target_recall_achieved"] else "[BELUM >= 0.70]"
        print(f"   * {m['algorithm']}:")
        print(f"     - Akurasi                   : {m['accuracy'] * 100:.2f}%")
        print(f"     - Macro F1-score            : {m['macro_f1']:.4f} {status_f1}")
        print(f"     - Recall (Berisiko Melambat): {m['recall_berisiko_melambat']:.4f} {status_rec}")

    print("\n   * Feature Importances (Random Forest):")
    for fi in sup_metrics.get("best_model", {}).get("feature_importance", []):
        print(f"     - {fi['feature']}: {fi['importance'] * 100:.2f}%")

    # Output Summary JSON
    metrics = {
        "kmeans": {
            "silhouette_score": cluster_results.get("silhouette_score"),
            "inertia": cluster_results.get("inertia"),
            "n_clusters": 3
        },
        "regression": {
            "provincial_slope": prov_ols.get("slope"),
            "r2_score": prov_ols.get("r2_score"),
            "mse": prov_ols.get("mse"),
            "proyeksi_2026_ols": prov_ols["predicted_values"][0],
            "proyeksi_2026_wma3": prov_wma
        },
        "pca": {
            "total_explained_variance": pca_results.get("total_explained_variance")
        },
        "supervised_classification": sup_metrics
    }
    out_file = Path(__file__).resolve().parent / "metrics_summary.json"
    with open(out_file, "w") as f:
        json.dump(metrics, f, indent=2)
    print(f"\n[OK] Model evaluation summary saved to: {out_file}")


if __name__ == "__main__":
    main()
"""Unit tests for ML models and cleaning service."""
from pathlib import Path
import pytest
import pandas as pd
import numpy as np

import sys, os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

try:
    from src.models.prediction import TrendPredictor
    from src.models.classification import EconomicClusterClassifier, TrendClassifier
    from src.models.factor_analysis import FactorAnalyzer
    from src.models.priority import PriorityScorer
    from src.services.data_cleaner import DataCleaner
    from src.services.ekonomi_service import EkonomiService
except ModuleNotFoundError:
    from ml.src.models.prediction import TrendPredictor
    from ml.src.models.classification import EconomicClusterClassifier, TrendClassifier
    from ml.src.models.factor_analysis import FactorAnalyzer
    from ml.src.models.priority import PriorityScorer
    from ml.src.services.data_cleaner import DataCleaner
    from ml.src.services.ekonomi_service import EkonomiService


def test_trend_predictor():
    predictor = TrendPredictor()
    years = [2021, 2022, 2023, 2024]
    values = [3.0, 3.5, 4.0, 4.5]
    future = [2025, 2026]

    result = predictor.fit_predict_linear(years, values, future)
    assert len(result["predicted_values"]) == 2
    assert result["predicted_values"][0] == 5.0
    assert result["predicted_values"][1] == 5.5
    assert result["r2_score"] >= 0.99


def test_wma_predictor():
    predictor = TrendPredictor()
    values = [2.0, 3.0, 4.0]
    wma = predictor.predict_weighted_moving_average(values, window=3)
    # (1*2 + 2*3 + 3*4) / 6 = (2 + 6 + 12) / 6 = 20 / 6 = 3.33
    assert abs(wma - 3.33) < 0.05


def test_trend_classifier():
    classifier = TrendClassifier()
    res = classifier.classify_series([2.0, 2.5, 3.2], arah_baik="naik")
    assert res["status"] == "Tumbuh"

    res_down = classifier.classify_series([5.0, 4.0, 3.0], arah_baik="naik")
    assert res_down["status"] == "Berisiko Melambat"


def test_priority_scorer_with_ml():
    indicators_info = {
        "pertumbuhan": {"label": "Pertumbuhan", "satuan": "%", "arah_baik": "naik"},
        "kemiskinan": {"label": "Kemiskinan", "satuan": "%", "arah_baik": "turun"}
    }
    df_kab = pd.DataFrame([
        {"kode_wilayah": 1201, "nama_wilayah": "Wilayah A", "pertumbuhan": 3.0, "kemiskinan": 15.0},
        {"kode_wilayah": 1202, "nama_wilayah": "Wilayah B", "pertumbuhan": 5.0, "kemiskinan": 8.0},
    ])
    df_prov = pd.DataFrame([
        {"kode_wilayah": 1200, "nama_wilayah": "Provinsi", "pertumbuhan": 4.0, "kemiskinan": 10.0}
    ])
    df_historical = pd.DataFrame([
        {"kode_wilayah": 1201, "tahun": 2022, "pertumbuhan": 4.0, "kemiskinan": 12.0},
        {"kode_wilayah": 1201, "tahun": 2023, "pertumbuhan": 3.5, "kemiskinan": 13.5},
        {"kode_wilayah": 1201, "tahun": 2024, "pertumbuhan": 3.0, "kemiskinan": 15.0},
    ])
    cluster_info = {
        1201: {"cluster_id": 2, "kategori_cluster": "Rendah / Berisiko"},
        1202: {"cluster_id": 0, "kategori_cluster": "Tinggi"}
    }

    priorities = PriorityScorer.calculate_priorities(
        df_kab, df_prov, indicators_info,
        df_historical=df_historical,
        cluster_info=cluster_info
    )

    assert len(priorities) == 2
    # Wilayah A has 2 needing improvement (pertumbuhan 3.0 < 4.0, kemiskinan 15.0 > 10.0)
    w_a = next(w for w in priorities if w["kode_wilayah"] == 1201)
    assert w_a["jumlah_perlu_perbaikan"] == 2
    assert w_a["kategori_cluster"] == "Rendah / Berisiko"
    assert len(w_a["sektor_prioritas"]) == 2
    # Check that ML urgency was evaluated
    assert any(s["urgensi"] == "Kritis" for s in w_a["sektor_prioritas"])

    # Wilayah B has 2 sectors already good (pertumbuhan 5.0 >= 4.0, kemiskinan 8.0 <= 10.0)
    w_b = next(w for w in priorities if w["kode_wilayah"] == 1202)
    assert w_b["jumlah_sudah_baik"] == 2
    assert w_b["kategori_cluster"] == "Tinggi"


def test_ekonomi_service_tren_and_prioritas():
    data_path = Path("data/processed/dataset_ekonomi_sumut_final.csv")
    for alt in [Path("../../data/processed/dataset_ekonomi_sumut_final.csv"), Path("../data/processed/dataset_ekonomi_sumut_final.csv"), Path("../../../data/processed/dataset_ekonomi_sumut_final.csv")]:
        if alt.exists():
            data_path = alt
            break
    if not data_path.exists():
        pytest.skip("Dataset file not available")

    service = EkonomiService(data_path)

    # Test Tren ML
    tren = service.get_tren(indikator="pertumbuhan")
    assert "provinsi_trend" in tren
    assert tren["provinsi_trend"]["slope"] is not None
    assert "r2_score" in tren["provinsi_trend"]
    assert len(tren["wilayah"]) == 33
    w0 = tren["wilayah"][0]
    assert "slope" in w0
    assert "r2_score" in w0
    assert "fitted_data" in w0
    assert "proyeksi_linear_2026" in w0
    assert "proyeksi_wma3_2026" in w0
    assert "status_tren_ml" in w0

    # Test Prioritas ML
    prio = service.get_prioritas()
    assert len(prio["data"]) == 33
    p0 = prio["data"][0]
    assert "kategori_cluster" in p0
    assert "jumlah_kritis" in p0
    assert "sektor_prioritas" in p0
    assert "sektor_baik" in p0


def test_data_cleaner():
    df = pd.DataFrame({
        "a": [1, 2, 2, None],
        "b": ["x ", " y", " y", "z"]
    })
    cleaner = DataCleaner(df)
    info = cleaner.get_info()
    assert info["shape"]["rows"] == 4
    assert info["duplicates"] == 1

    cleaner.remove_duplicates()
    assert len(cleaner.get_cleaned_dataframe()) == 3

    cleaner.handle_missing_values(strategy="drop")
    assert len(cleaner.get_cleaned_dataframe()) == 2


def test_supervised_risk_classifier():
    from src.models.supervised_classification import EconomicRiskClassifier
    import pandas as pd
    
    data_path = Path(__file__).resolve().parent.parent.parent.parent / "data" / "processed" / "dataset_ekonomi_sumut_final.csv"
    if not data_path.exists():
        data_path = Path(__file__).resolve().parent.parent.parent.parent / "data" / "dataset_ekonomi_sumut_final.csv"
        
    df = pd.read_csv(data_path)
    clf = EconomicRiskClassifier(random_state=42)
    metrics = clf.train_and_compare(df)
    
    assert "models_comparison" in metrics
    assert len(metrics["models_comparison"]) >= 3
    assert "best_model" in metrics
    
    # Test safe inference
    pred = clf.predict_single(
        pertumbuhan_lag1=4.8,
        kemiskinan=8.5,
        ipm_lf=78.0,
        tpt=6.2,
        tpak=70.0,
        pdrb_adhk=50000.0,
        delta_kemiskinan=0.0
    )
    assert pred["predicted_status"] in ["Tumbuh", "Stagnan", "Berisiko Melambat", "Tumbuh Resilien"]
    assert "confidence" in pred
    assert "rekomendasi" in pred
    assert "log_loss_gd_optimization" in metrics
    assert metrics["log_loss_gd_optimization"]["converged"] is True


def test_gradient_descent_and_subgradient_optimizers():
    from src.models.optimization import (
        optimize_squared_loss_gd,
        optimize_log_loss_gd,
        optimize_l1_loss_subgradient,
    )

    predictor = TrendPredictor()
    years = [2019, 2020, 2021, 2022, 2023, 2024]
    values = [3.0, 3.5, 4.0, 4.5, 5.0, 5.5]
    gd_res = predictor.fit_predict_gradient_descent(years, values, [2025, 2026], mode="squared_loss_gd")
    assert abs(gd_res["predicted_values"][0] - 6.0) < 0.05
    assert abs(gd_res["predicted_values"][1] - 6.5) < 0.05
    assert gd_res["loss_history"][-1] <= gd_res["loss_history"][0]

    sub_res = predictor.fit_predict_gradient_descent(years, values, [2025], mode="l1_subgradient")
    assert sub_res["mae"] < 0.5

    # Log-loss GD on separable binary synthetic data
    X_bin = np.array([[-2.0], [-1.2], [-0.8], [0.8], [1.5], [2.2]])
    y_bin = np.array([0.0, 0.0, 0.0, 1.0, 1.0, 1.0])
    ll_res = optimize_log_loss_gd(X_bin, y_bin, l2_reg=0.05)
    assert ll_res["converged"] is True
    assert ll_res["loss_history"][-1] < ll_res["loss_history"][0]


def test_kmeans_metrics_and_k_optimization():
    data_path = Path(__file__).resolve().parent.parent.parent.parent / "data" / "processed" / "dataset_ekonomi_sumut_final.csv"
    if not data_path.exists():
        pytest.skip("Dataset file not available")

    service = EkonomiService(data_path)
    k_opt = service.get_ml_k_optimization()
    assert len(k_opt["evaluations"]) == 5  # k=2..6
    assert k_opt["recommended_elbow_k"] in [2, 3, 4, 5, 6]
    assert all(
        "sse" in e and "silhouette_score" in e and "davies_bouldin_index" in e and "calinski_harabasz_index" in e
        for e in k_opt["evaluations"]
    )

    # Check Manhattan (City-Block) distance option works cleanly
    res_l1 = service.get_ml_clustering(n_clusters=3, metric="manhattan")
    assert res_l1["metric"] == "manhattan"
    assert "davies_bouldin_index" in res_l1
    assert "calinski_harabasz_index" in res_l1

    opt_diag = service.get_ml_optimization_diagnostics("pertumbuhan")
    assert "squared_loss_gd" in opt_diag and "l1_subgradient" in opt_diag and "log_loss_gd" in opt_diag
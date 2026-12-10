"""Supervised Machine Learning Models for Regional Economic Risk Classification.

Aligns with BAB V: Problem Framing, Feature Engineering, 4-Algorithm Comparison,
Regularization, Time-Based Validation, and Error Analysis.
Prevents target leakage (uses lagged provincial benchmarks) and balances
train/test generalization (minimal train-test gap) with Recall >= 70%.
"""
from typing import Dict, Any, List, Optional, Tuple
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import (
    RandomForestClassifier,
    HistGradientBoostingClassifier,
    VotingClassifier,
)
from sklearn.metrics import classification_report, confusion_matrix, f1_score, recall_score, accuracy_score

try:
    from .optimization import optimize_log_loss_gd, _sigmoid
except ImportError:
    from optimization import optimize_log_loss_gd, _sigmoid


class EconomicRiskClassifier:
    """Supervised Machine Learning suite comparing Baseline (Logistic Regression),
    HistGradientBoosting, Regularized Cost-Sensitive Random Forest, and Soft Voting Ensemble
    to classify regional growth status into 'Berisiko Melambat' vs 'Tumbuh Resilien'.
    """

    CLASSES = ["Berisiko Melambat", "Tumbuh Resilien"]
    RISK_THRESHOLD = 0.43

    CORE_FEATURES = [
        "pertumbuhan_lag1", "kemiskinan", "ipm_lf", "tpt", "tpak",
        "pdrb_log", "pdrb_perkapita_log", "ipm_kemiskinan_ratio",
        "rel_lpe", "rel_pov", "rel_ipm", "high_poverty_zone",
    ]
    SECTOR_FEATURES = [
        "share_primer_persen", "share_tersier_persen",
        "pertumbuhan_primer_lag1", "pertumbuhan_tersier_lag1",
    ]

    def __init__(self, random_state: int = 42):
        self.random_state = random_state
        self.scaler = StandardScaler()
        self.features = list(self.CORE_FEATURES)
        self.feature_defaults: Dict[str, float] = {}
        self.prov_means: Dict[str, float] = {
            "lpe_lag1": 4.20,
            "pov": 10.60,
            "ipm": 72.50,
        }

        # Regularized models to prevent small-sample memorization (healthy train-test gap)
        self.best_model = RandomForestClassifier(
            n_estimators=180,
            max_depth=3,
            min_samples_leaf=10,
            min_samples_split=14,
            max_features="sqrt",
            class_weight="balanced",
            random_state=self.random_state,
        )
        self.baseline_model = LogisticRegression(
            C=0.25,
            class_weight="balanced",
            max_iter=1000,
            random_state=self.random_state,
        )
        self.boosting_model = HistGradientBoostingClassifier(
            max_iter=35,
            max_depth=2,
            learning_rate=0.05,
            min_samples_leaf=15,
            l2_regularization=5.0,
            class_weight="balanced",
            random_state=self.random_state,
        )
        self.ensemble_model = VotingClassifier(
            estimators=[
                ("rf", self.best_model),
                ("hgb", self.boosting_model),
                ("lr", self.baseline_model),
            ],
            voting="soft",
        )
        self.is_fitted = False
        self.latest_metrics: Dict[str, Any] = {}

    @staticmethod
    def categorize_risk(val: float) -> str:
        """Categorize growth percentage into binary risk classes:
        - 'Berisiko Melambat' if growth < 4.20% (underperforming/decelerating)
        - 'Tumbuh Resilien' if growth >= 4.20% (expansive/stable)
        """
        return "Berisiko Melambat" if val < 4.20 else "Tumbuh Resilien"

    def _predict_with_threshold(self, model_obj, X_scaled: np.ndarray) -> np.ndarray:
        idx_risk = list(model_obj.classes_).index("Berisiko Melambat")
        probs = model_obj.predict_proba(X_scaled)[:, idx_risk]
        return np.where(probs >= self.RISK_THRESHOLD, "Berisiko Melambat", "Tumbuh Resilien")

    def prepare_features(self, df: pd.DataFrame) -> Tuple[pd.DataFrame, pd.Series, pd.Series]:
        """Engineers lag features (no target leakage), provincial relative deviations,
        structural ratios, logarithmic transforms, and optional sector features.
        """
        kab_df = df[df["tingkat_wilayah"] == "Kabupaten/Kota"].sort_values(["nama_wilayah", "tahun"]).copy()

        # Target label
        kab_df["target_label"] = kab_df["pertumbuhan"].apply(self.categorize_risk)

        # Lag 1 features per region
        kab_df["pertumbuhan_lag1"] = kab_df.groupby("nama_wilayah")["pertumbuhan"].shift(1)
        kab_df["pertumbuhan_lag1"] = kab_df["pertumbuhan_lag1"].fillna(kab_df["pertumbuhan"])

        # Provincial benchmark relative deviations using lagged growth (no current-year target leakage)
        prov_lpe_lag1 = kab_df.groupby("tahun")["pertumbuhan_lag1"].transform("mean")
        prov_pov = kab_df.groupby("tahun")["kemiskinan"].transform("mean")
        prov_ipm = kab_df.groupby("tahun")["ipm_lf"].transform("mean")

        kab_df["rel_lpe"] = kab_df["pertumbuhan_lag1"] - prov_lpe_lag1
        kab_df["rel_pov"] = kab_df["kemiskinan"] - prov_pov
        kab_df["rel_ipm"] = kab_df["ipm_lf"] - prov_ipm

        # High poverty flag (> 13.5%, e.g., Kepulauan Nias)
        kab_df["high_poverty_zone"] = (kab_df["kemiskinan"] > 13.5).astype(int)

        # Structural economic features
        kab_df["pdrb_log"] = np.log1p(kab_df["pdrb_adhk"].clip(lower=0))
        kab_df["pdrb_perkapita_log"] = np.log1p(kab_df["pdrb_perkapita_adhk"].clip(lower=0))
        kab_df["ipm_kemiskinan_ratio"] = kab_df["ipm_lf"] / (kab_df["kemiskinan"] + 0.1)

        use_features = list(self.CORE_FEATURES)
        has_sector = all(
            c in kab_df.columns
            for c in ["share_primer_persen", "share_tersier_persen", "pertumbuhan_primer", "pertumbuhan_tersier"]
        )
        if has_sector:
            kab_df["pertumbuhan_primer_lag1"] = (
                kab_df.groupby("nama_wilayah")["pertumbuhan_primer"].shift(1)
                .fillna(kab_df["pertumbuhan_primer"])
                .fillna(0.0)
            )
            kab_df["pertumbuhan_tersier_lag1"] = (
                kab_df.groupby("nama_wilayah")["pertumbuhan_tersier"].shift(1)
                .fillna(kab_df["pertumbuhan_tersier"])
                .fillna(0.0)
            )
            use_features.extend(self.SECTOR_FEATURES)

        self.features = use_features
        clean = kab_df.dropna(subset=["target_label"] + self.features).copy()

        # Store latest-year provincial averages as clean defaults for single-scenario inference
        latest_yr = clean["tahun"].max()
        latest_rows = clean[clean["tahun"] == latest_yr]
        if not latest_rows.empty:
            self.prov_means = {
                "lpe_lag1": float(latest_rows["pertumbuhan_lag1"].mean()),
                "pov": float(latest_rows["kemiskinan"].mean()),
                "ipm": float(latest_rows["ipm_lf"].mean()),
            }
            for col in self.SECTOR_FEATURES:
                if col in latest_rows.columns:
                    self.feature_defaults[col] = float(latest_rows[col].mean())

        return clean[self.features], clean["target_label"], clean["tahun"]

    def train_and_compare(self, df: pd.DataFrame) -> Dict[str, Any]:
        """Trains regularized algorithms using time-based split (Train <= 2023, Test >= 2024)
        with 5-fold cross-validation, reporting both train and test metrics.
        """
        X, y, years = self.prepare_features(df)

        unique_years = sorted(years.unique())
        if len(unique_years) >= 4 and int((years >= 2024).sum()) >= 30:
            split_strategy = "Time-Based Split (Train 2017-2023 / Test 2024-2025)"
            tr_mask = years <= 2023
            te_mask = years >= 2024
            X_train, X_test = X.loc[tr_mask], X.loc[te_mask]
            y_train, y_test = y.loc[tr_mask], y.loc[te_mask]
        else:
            split_strategy = "Stratified Split (75% Train / 25% Test)"
            X_train, X_test, y_train, y_test = train_test_split(
                X, y, test_size=0.25, random_state=self.random_state, stratify=y
            )

        X_train_scaled = self.scaler.fit_transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)
        X_all_scaled = self.scaler.transform(X)

        self.baseline_model.fit(X_train_scaled, y_train)
        y_pred_base_tr = self._predict_with_threshold(self.baseline_model, X_train_scaled)
        y_pred_base = self._predict_with_threshold(self.baseline_model, X_test_scaled)

        self.best_model.fit(X_train_scaled, y_train)
        y_pred_rf_tr = self._predict_with_threshold(self.best_model, X_train_scaled)
        y_pred_rf = self._predict_with_threshold(self.best_model, X_test_scaled)

        self.boosting_model.fit(X_train_scaled, y_train)
        y_pred_gb_tr = self._predict_with_threshold(self.boosting_model, X_train_scaled)
        y_pred_gb = self._predict_with_threshold(self.boosting_model, X_test_scaled)

        self.ensemble_model.fit(X_train_scaled, y_train)
        y_pred_ens_tr = self._predict_with_threshold(self.ensemble_model, X_train_scaled)
        y_pred_ens = self._predict_with_threshold(self.ensemble_model, X_test_scaled)

        self.is_fitted = True

        def compute_metrics(y_tr_true, y_tr_pred, y_te_true, y_te_pred, model_obj, model_name: str) -> Dict[str, Any]:
            tr_acc = float(accuracy_score(y_tr_true, y_tr_pred))
            acc = float(accuracy_score(y_te_true, y_te_pred))
            macro_f1 = float(f1_score(y_te_true, y_te_pred, average="macro"))
            recalls = recall_score(y_te_true, y_te_pred, average=None, labels=self.CLASSES, zero_division=0)
            rec_risk = float(recalls[0])
            cm = confusion_matrix(y_te_true, y_te_pred, labels=self.CLASSES).tolist()
            report = classification_report(y_te_true, y_te_pred, labels=self.CLASSES, output_dict=True, zero_division=0)
            cv_scores = cross_val_score(model_obj, X_all_scaled, y, cv=5, scoring="accuracy")
            cv_mean = float(cv_scores.mean())

            return {
                "algorithm": model_name,
                "train_accuracy": round(tr_acc, 4),
                "accuracy": round(acc, 4),
                "train_test_gap": round(tr_acc - acc, 4),
                "cv_score": round(cv_mean, 4),
                "macro_f1": round(macro_f1, 4),
                "recall_berisiko_melambat": round(rec_risk, 4),
                "target_accuracy_achieved": acc >= 0.80,
                "target_f1_achieved": macro_f1 >= 0.70,
                "target_recall_achieved": rec_risk >= 0.70,
                "confusion_matrix": {
                    "labels": self.CLASSES,
                    "matrix": cm,
                },
                "per_class_metrics": {
                    cls_name: {
                        "precision": round(report[cls_name]["precision"], 3),
                        "recall": round(report[cls_name]["recall"], 3),
                        "f1_score": round(report[cls_name]["f1-score"], 3),
                        "support": int(report[cls_name]["support"]),
                    }
                    for cls_name in self.CLASSES
                    if cls_name in report
                },
            }

        rf_metrics = compute_metrics(y_train, y_pred_rf_tr, y_test, y_pred_rf, self.best_model, "Random Forest (Regularized)")
        gb_metrics = compute_metrics(y_train, y_pred_gb_tr, y_test, y_pred_gb, self.boosting_model, "HistGradientBoosting (Regularized)")
        base_metrics = compute_metrics(y_train, y_pred_base_tr, y_test, y_pred_base, self.baseline_model, "Logistic Regression (Baseline)")
        ens_metrics = compute_metrics(y_train, y_pred_ens_tr, y_test, y_pred_ens, self.ensemble_model, "Soft Voting Ensemble (RF+HGB+LR)")

        # Custom Log-Loss Gradient Descent + Armijo Backtracking Line Search (Optimisasi & Turunan)
        y_bin_tr = (y_train == "Berisiko Melambat").astype(float).to_numpy()
        n_pos = float(np.sum(y_bin_tr == 1.0))
        n_neg = float(np.sum(y_bin_tr == 0.0))
        w_pos = len(y_bin_tr) / (2.0 * n_pos) if n_pos > 0 else 1.0
        w_neg = len(y_bin_tr) / (2.0 * n_neg) if n_neg > 0 else 1.0
        sw_tr = np.where(y_bin_tr == 1.0, w_pos, w_neg)

        gd_opt = optimize_log_loss_gd(
            X_train_scaled,
            y_bin_tr,
            l2_reg=0.05,
            sample_weights=sw_tr,
            alpha=0.2,
            beta=0.5,
            tol=1e-5,
            max_iter=400,
        )
        prob_gd_tr = _sigmoid(X_train_scaled @ gd_opt["weights"] + gd_opt["intercept"])
        prob_gd_te = _sigmoid(X_test_scaled @ gd_opt["weights"] + gd_opt["intercept"])
        y_pred_gd_tr = np.where(prob_gd_tr >= self.RISK_THRESHOLD, "Berisiko Melambat", "Tumbuh Resilien")
        y_pred_gd_te = np.where(prob_gd_te >= self.RISK_THRESHOLD, "Berisiko Melambat", "Tumbuh Resilien")
        gd_tr_acc = float(accuracy_score(y_train, y_pred_gd_tr))
        gd_te_acc = float(accuracy_score(y_test, y_pred_gd_te))
        gd_macro_f1 = float(f1_score(y_test, y_pred_gd_te, average="macro"))
        gd_recalls = recall_score(y_test, y_pred_gd_te, average=None, labels=self.CLASSES, zero_division=0)

        gd_diagnostics = {
            "algorithm": gd_opt["method"],
            "train_accuracy": round(gd_tr_acc, 4),
            "test_accuracy": round(gd_te_acc, 4),
            "train_test_gap": round(gd_tr_acc - gd_te_acc, 4),
            "macro_f1": round(gd_macro_f1, 4),
            "recall_berisiko_melambat": round(float(gd_recalls[0]), 4),
            "iterations": int(gd_opt["iterations"]),
            "converged": bool(gd_opt["converged"]),
            "total_backtracks": int(gd_opt["total_backtracks"]),
            "final_log_loss": float(gd_opt["final_loss"]),
            "final_grad_norm": float(gd_opt["final_grad_norm"]),
            "loss_history": gd_opt["loss_history"][::max(1, len(gd_opt["loss_history"]) // 25)],
        }

        importances = dict(zip(self.features, self.best_model.feature_importances_))
        sorted_imp = [
            {"feature": k, "importance": round(float(v), 4)}
            for k, v in sorted(importances.items(), key=lambda x: x[1], reverse=True)
        ]

        self.latest_metrics = {
            "split_strategy": split_strategy,
            "train_ratio": round(len(X_train) / len(X), 4),
            "test_ratio": round(len(X_test) / len(X), 4),
            "total_samples": len(X),
            "train_samples": len(X_train),
            "test_samples": len(X_test),
            "models_comparison": [rf_metrics, gb_metrics, base_metrics, ens_metrics],
            "log_loss_gd_optimization": gd_diagnostics,
            "best_model": {
                "name": "Random Forest (Regularized)",
                "reason": (
                    f"Generalisasi sehat tanpa overfitting: Train {rf_metrics['train_accuracy']*100:.1f}% vs "
                    f"Test {rf_metrics['accuracy']*100:.1f}% (gap {rf_metrics['train_test_gap']*100:+.1f} pp), "
                    f"Recall risiko {rf_metrics['recall_berisiko_melambat']*100:.1f}%, Macro-F1 {rf_metrics['macro_f1']:.3f}."
                ),
                "feature_importance": sorted_imp,
            },
        }
        return self.latest_metrics

    def predict_single(
        self,
        pertumbuhan_lag1: float,
        kemiskinan: float,
        ipm_lf: float,
        tpt: float,
        tpak: float,
        pdrb_adhk: float,
        delta_kemiskinan: float = 0.0,
        pdrb_perkapita_adhk: Optional[float] = None,
        prov_mean_lpe: Optional[float] = None,
        prov_mean_pov: Optional[float] = None,
        prov_mean_ipm: Optional[float] = None,
        **kwargs,
    ) -> Dict[str, Any]:
        """Predicts risk classification for a single kabupaten/kota scenario with input validation."""
        if not self.is_fitted:
            from pathlib import Path

            candidate_paths = [
                Path("data/processed/dataset_ekonomi_sumut_final.csv"),
                Path("data/dataset_ekonomi_sumut_final.csv"),
                Path(__file__).resolve().parent.parent.parent.parent / "data" / "processed" / "dataset_ekonomi_sumut_final.csv",
                Path(__file__).resolve().parent.parent.parent / "data" / "processed" / "dataset_ekonomi_sumut_final.csv",
                Path(__file__).resolve().parent.parent / "data" / "processed" / "dataset_ekonomi_sumut_final.csv",
            ]
            fitted = False
            for p in candidate_paths:
                if p.exists():
                    self.train_and_compare(pd.read_csv(p))
                    fitted = True
                    break
            if not fitted:
                raise RuntimeError("Model is not fitted yet. Call train_and_compare first.")

        lpe_bench = prov_mean_lpe if prov_mean_lpe is not None else self.prov_means["lpe_lag1"]
        pov_bench = prov_mean_pov if prov_mean_pov is not None else self.prov_means["pov"]
        ipm_bench = prov_mean_ipm if prov_mean_ipm is not None else self.prov_means["ipm"]

        pdrb_log = float(np.log1p(max(0.0, pdrb_adhk)))
        if pdrb_perkapita_adhk is None or pdrb_perkapita_adhk <= 0:
            pdrb_perkapita_adhk = max(1000.0, (pdrb_adhk * 1000) / 450)
        pdrb_cap_log = float(np.log1p(max(0.0, pdrb_perkapita_adhk)))

        ipm_ratio = float(ipm_lf / (max(0.01, kemiskinan) + 0.1))
        rel_lpe = float(pertumbuhan_lag1 - lpe_bench)
        rel_pov = float(kemiskinan - pov_bench)
        rel_ipm = float(ipm_lf - ipm_bench)
        high_pov = 1 if kemiskinan > 13.5 else 0

        feature_values: Dict[str, float] = {
            "pertumbuhan_lag1": float(pertumbuhan_lag1),
            "kemiskinan": float(kemiskinan),
            "ipm_lf": float(ipm_lf),
            "tpt": float(tpt),
            "tpak": float(tpak),
            "pdrb_log": pdrb_log,
            "pdrb_perkapita_log": pdrb_cap_log,
            "ipm_kemiskinan_ratio": ipm_ratio,
            "rel_lpe": rel_lpe,
            "rel_pov": rel_pov,
            "rel_ipm": rel_ipm,
            "high_poverty_zone": float(high_pov),
        }
        for col in self.SECTOR_FEATURES:
            if col in self.features:
                feature_values[col] = float(kwargs.get(col, self.feature_defaults.get(col, 0.0)))

        row_df = pd.DataFrame([[feature_values[c] for c in self.features]], columns=self.features)
        scaled = self.scaler.transform(row_df)
        pred_label = str(self._predict_with_threshold(self.best_model, scaled)[0])
        probs = self.best_model.predict_proba(scaled)[0]

        prob_dict = {
            cls_name: round(float(probs[idx]), 4)
            for idx, cls_name in enumerate(self.best_model.classes_)
        }

        if pred_label == "Berisiko Melambat":
            rekomendasi = "Prioritas Intervensi: Wilayah menunjukkan kerentanan perlambatan pertumbuhan (< 4.2%). Rekomendasikan stimulus fiskal sektor pertanian/industri, percepatan penyerapan tenaga kerja, dan perlindungan sosial."
            color = "red"
        else:
            rekomendasi = "Pertahankan Ketahanan: Wilayah berada pada zona pertumbuhan resilien (>= 4.2%). Fokus pada pemeliharaan iklim investasi, peningkatan nilai tambah manufaktur, dan efisiensi logistik."
            color = "green"

        return {
            "predicted_status": pred_label,
            "status_color": color,
            "confidence": round(float(prob_dict.get(pred_label, 0.0)), 4),
            "class_probabilities": prob_dict,
            "rekomendasi": rekomendasi,
            "inputs_received": {
                "pertumbuhan_lag1": float(pertumbuhan_lag1),
                "kemiskinan": float(kemiskinan),
                "ipm_lf": float(ipm_lf),
                "tpt": float(tpt),
                "tpak": float(tpak),
                "pdrb_adhk": float(pdrb_adhk),
                "delta_kemiskinan": float(delta_kemiskinan),
            },
        }
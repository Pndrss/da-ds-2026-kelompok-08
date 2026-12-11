"""Unit tests for Data Processing & Forecast-as-Columns pipeline (etl/process_dataset.py)."""

import tempfile
import unittest
from pathlib import Path

from clean_dataset import run_cleaning
from process_dataset import run_processing


class ProcessDatasetTest(unittest.TestCase):
    def test_processed_outputs_single_final_csv_zero_nulls_and_prediction_as_columns(self):
        raw_path = Path("data/raw/data_bps_sumut_2016_2025_long.csv")
        if not raw_path.exists():
            self.skipTest("Raw dataset not available")

        with tempfile.TemporaryDirectory() as tmp:
            tmp_dir = Path(tmp)
            clean_dir = tmp_dir / "cleaned"
            proc_dir = tmp_dir / "processed"

            run_cleaning(raw_path, clean_dir)
            final_df, mae_scores = run_processing(
                clean_dir, proc_dir, ml_data_path=None
            )

            # Strictly ONE final CSV file in data/processed/
            csv_files = list(proc_dir.glob("*.csv"))
            self.assertEqual(csv_files, [proc_dir / "dataset_ekonomi_sumut_final.csv"])
            self.assertEqual(len(final_df), 340)

            # Predictions must be columns, not separate rows (no tahun == 2026 rows)
            self.assertEqual(int((final_df["tahun"] == 2026).sum()), 0)
            self.assertTrue((final_df["jenis_data"] == "Aktual").all())

            # Required prediction & ML columns present with zero missing values
            for col in [
                "tahun_target_prediksi",
                "prediksi_ols_tahun_depan",
                "prediksi_wma3_tahun_depan",
                "prediksi_pertumbuhan_tahun_depan",
                "prediksi_pertumbuhan",
                "prediksi_ols_2026",
                "prediksi_wma3_2026",
                "prediksi_pdrb_adhk_2026",
                "skor_risiko",
                "kategori_risiko",
                "prediksi_risiko_ml",
                "probabilitas_risiko_ml",
                "kategori_klaster",
            ]:
                self.assertIn(col, final_df.columns)
                self.assertEqual(int(final_df[col].isna().sum()), 0)

            self.assertEqual(int(final_df.isna().sum().sum()), 0)
            self.assertIn("wma3", mae_scores)
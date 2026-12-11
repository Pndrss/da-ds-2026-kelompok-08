"""Unit tests for modular BPS Sumut Data Cleaning pipeline (etl/clean_dataset.py)."""

import tempfile
import unittest
from pathlib import Path

import pandas as pd

from clean_dataset import run_cleaning


class CleanDatasetTest(unittest.TestCase):
    def _write_synthetic_raw(self, path: Path) -> None:
        rows = [
            # Provinsi Total PDRB ADHK: static in Juta rupiah vs SIMDASI in Miliar rupiah
            {
                "kode_wilayah": 1200,
                "nama_wilayah": "Sumatera  Utara &amp; ",
                "indikator": "PDRB ADHK",
                "tahun": 2021,
                "periode": "Tahun",
                "nilai": 560000000.0,
                "satuan": "Juta rupiah",
                "kategori": "PRODUK DOMESTIK REGIONAL BRUTO; 2021**); (9)",
                "tahun_dasar": 2010,
                "sumber": "Statis",
                "url_sumber": "u",
                "tanggal_akses": "2026-01-01",
                "id_sumber": "s1",
                "catatan": "",
                "metode": "WebAPI tabel statis",
            },
            {
                "kode_wilayah": 1200,
                "nama_wilayah": "Sumatera Utara &",
                "indikator": "PDRB ADHK",
                "tahun": 2021,
                "periode": "Tahun",
                "nilai": 560000.0,
                "satuan": "Miliar rupiah",
                "kategori": "Total",
                "tahun_dasar": 2010,
                "sumber": "Excel",
                "url_sumber": "u",
                "tanggal_akses": "2026-01-02",
                "id_sumber": "s2",
                "catatan": "",
                "metode": "Tabel Excel resmi BPS (Sektor_Tambahan.xlsx)",
            },
            # Provinsi ADHB quarterly mislabeled 'Juta rupiah' already on Miliar scale (kept isolated)
            {
                "kode_wilayah": 1200,
                "nama_wilayah": "Sumatera Utara &",
                "indikator": "PDRB ADHB",
                "tahun": 2021,
                "periode": "Tahun",
                "nilai": 850.0,
                "satuan": "Juta rupiah",
                "kategori": "Jasa Lainnya; 2021*); I",
                "tahun_dasar": None,
                "sumber": "Statis",
                "url_sumber": "u",
                "tanggal_akses": "2026-01-01",
                "id_sumber": "s3",
                "catatan": "",
                "metode": "WebAPI tabel statis",
            },
            # Kabupaten Pertumbuhan ekonomi: Dinamis mislabeled 'Tahun' loses to SIMDASI 'Persen'
            {
                "kode_wilayah": 1221,
                "nama_wilayah": "Padang Lawas",
                "indikator": "Pertumbuhan ekonomi",
                "tahun": 2021,
                "periode": "Tahun",
                "nilai": 4.0,
                "satuan": "Tahun",
                "kategori": "A. Pertanian, Kehutanan, dan Perikanan",
                "tahun_dasar": 2010,
                "sumber": "Dinamis",
                "url_sumber": "u",
                "tanggal_akses": "2026-01-01",
                "id_sumber": "d1",
                "catatan": "",
                "metode": "WebAPI dinamis",
            },
            {
                "kode_wilayah": 1221,
                "nama_wilayah": "Padang Lawas",
                "indikator": "Pertumbuhan ekonomi",
                "tahun": 2021,
                "periode": "Tahun",
                "nilai": 4.42,
                "satuan": "Persen",
                "kategori": "A Pertanian, Kehutanan, dan Perikanan; Laju Pertumbuhan",
                "tahun_dasar": 2010,
                "sumber": "SIMDASI",
                "url_sumber": "u",
                "tanggal_akses": "2026-01-02",
                "id_sumber": "d2",
                "catatan": "",
                "metode": "WebAPI SIMDASI",
            },
            # Structural zero on Sektor E should become NaN
            {
                "kode_wilayah": 1221,
                "nama_wilayah": "Padang Lawas",
                "indikator": "PDRB ADHB",
                "tahun": 2021,
                "periode": "Tahun",
                "nilai": 0.0,
                "satuan": "Milyar Rupiah",
                "kategori": "E. Pengadaan Air, Pengelolaan Sampah, Limbah dan Daur Ulang",
                "tahun_dasar": None,
                "sumber": "Dinamis",
                "url_sumber": "u",
                "tanggal_akses": "2026-01-01",
                "id_sumber": "d3",
                "catatan": "",
                "metode": "WebAPI dinamis",
            },
            # IPM dual series separated without cross-series overwriting
            {
                "kode_wilayah": 1221,
                "nama_wilayah": "Padang Lawas",
                "indikator": "Indeks Pembangunan Manusia",
                "tahun": 2021,
                "periode": "Tahun",
                "nilai": 68.50,
                "satuan": "Indeks",
                "kategori": "Total",
                "tahun_dasar": None,
                "sumber": "Indeks Pembangunan Manusia (Metode Baru)",
                "url_sumber": "u",
                "tanggal_akses": "2026-01-01",
                "id_sumber": "i1",
                "catatan": "",
                "metode": "WebAPI dinamis",
            },
            {
                "kode_wilayah": 1221,
                "nama_wilayah": "Padang Lawas",
                "indikator": "Indeks Pembangunan Manusia",
                "tahun": 2021,
                "periode": "Tahun",
                "nilai": 70.10,
                "satuan": "Indeks",
                "kategori": "Total",
                "tahun_dasar": None,
                "sumber": "Indeks Pembangunan Manusia (Umur Harapan Hidup Hasil Long Form SP2020)",
                "url_sumber": "u",
                "tanggal_akses": "2026-01-02",
                "id_sumber": "i2",
                "catatan": "",
                "metode": "WebAPI dinamis",
            },
        ]
        pd.DataFrame(rows).to_csv(path, index=False)

    def test_cleaning_splits_three_wide_tables_and_fixes_anomalies(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp_dir = Path(tmp)
            raw_path = tmp_dir / "raw.csv"
            out_dir = tmp_dir / "cleaned"
            self._write_synthetic_raw(raw_path)

            prov_df, kab_df, sec_df, report = run_cleaning(raw_path, out_dir)

            self.assertTrue((out_dir / "provinsi_sumut.csv").exists())
            self.assertTrue((out_dir / "kabupaten_kota.csv").exists())
            self.assertTrue((out_dir / "sektor_lapangan_usaha.csv").exists())

            self.assertEqual(len(prov_df), 1)
            self.assertEqual(prov_df.loc[0, "pdrb_adhk_miliar"], 560000.0)
            self.assertEqual(report.unit_tahun_fixed, 1)
            self.assertEqual(report.juta_converted_to_miliar, 1)
            self.assertEqual(report.juta_mislabeled_miliar_kept, 1)
            self.assertEqual(report.structural_zeros_nulled, 1)
            self.assertEqual(report.quarterly_rows_isolated, 1)

            self.assertEqual(len(kab_df), 1)
            self.assertEqual(kab_df.loc[0, "ipm_sp2010"], 68.50)
            self.assertEqual(kab_df.loc[0, "ipm_lf_sp2020"], 70.10)
            self.assertEqual(kab_df.loc[0, "ipm"], 70.10)

            padang_a = sec_df[
                (sec_df["kode_wilayah"] == 1221) & (sec_df["kode_sektor"] == "A")
            ].iloc[0]
            self.assertAlmostEqual(padang_a["pertumbuhan_ekonomi_persen"], 4.42)

            padang_e = sec_df[
                (sec_df["kode_wilayah"] == 1221) & (sec_df["kode_sektor"] == "E")
            ].iloc[0]
            self.assertTrue(pd.isna(padang_e["pdrb_adhb_miliar"]))
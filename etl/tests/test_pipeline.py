import contextlib
import io
import json
import tempfile
import unittest
from pathlib import Path

from bps_fallback import simdasi_rows, static_rows
from bps_transform import INDICATORS, base_year, classify, dynamic_rows, number, select_rows, year
from pipeline import export, parse_args, wanted

REGIONS = [
    {"domain_id": "1200", "domain_name": "Sumatera Utara"},
    {"domain_id": "1223", "domain_name": "Labuhan Batu Utara"},
]


class NormalizationTest(unittest.TestCase):
    def test_numeric_locale_and_missing(self):
        self.assertEqual(number("1.234,50", "id"), 1234.5)
        self.assertEqual(number("0", "id"), 0)
        self.assertEqual(number("73.37"), 73.37)
        self.assertIsNone(number("..."))
        self.assertIsNone(number("-"))
        self.assertIsNone(number(None))
        with self.assertRaises(ValueError):
            number("1,234")
        with self.assertRaises(ValueError):
            number("1.2e8")

    def test_indicator_semantics(self):
        self.assertEqual(
            classify("Indeks Pembangunan Manusia (Umur Harapan Hidup Hasil Long Form SP2020)"),
            "Indeks Pembangunan Manusia",
        )
        self.assertEqual(
            classify("Distribusi Persentase PDRB Atas Dasar Harga Berlaku"), "Distribusi PDRB"
        )
        self.assertFalse(wanted("Distribusi Persentase PDRB Atas Dasar Harga Berlaku"))
        self.assertIsNone(classify("Laju Pertumbuhan Produk Domestik Regional Bruto per Kapita"))
        self.assertEqual(
            classify("PDRB per Kapita Atas Dasar Harga Konstan 2010"), "PDRB per kapita"
        )
        self.assertEqual(base_year("[Seri 2010] PDRB ADHB"), 2010)
        self.assertIsNone(year("115"))
        self.assertEqual(year("2025**"), 2025)

    def test_dimension_key_and_geography(self):
        data = {
            "var": [{"val": 59, "label": "Indeks Pembangunan Manusia", "unit": ""}],
            "vervar": [{"val": 1223, "label": "Labuanbatu Utara"}],
            "labelvervar": "Kabupaten Kota",
            "turvar": [{"val": 0, "label": "Tidak ada"}],
            "tahun": [{"val": 123, "label": "2023"}],
            "turtahun": [{"val": 0, "label": "Tahun"}],
            "datacontent": {"12235901230": 73.37},
        }
        rows, issues = dynamic_rows(
            data, "1200", REGIONS, "https://webapi.bps.go.id/test", "2026-10-22", 2021, 2026
        )
        self.assertFalse(issues)
        self.assertEqual(rows[0]["kode_wilayah"], "1223")
        self.assertEqual(rows[0]["tahun"], 2023)
        self.assertEqual(rows[0]["nilai"], 73.37)
        self.assertEqual(rows[0]["kategori"], "Total")
        data["datacontent"]["invalid"] = 12
        self.assertEqual(len(dynamic_rows(data, "1200", REGIONS, "url", "date", 2021, 2026)[1]), 1)

    def test_static_multilevel_header(self):
        table = '<table><tr><th rowspan="2">Wilayah</th><th colspan="2">Persentase penduduk miskin (persen)</th></tr><tr><th>2024</th><th>2025</th></tr><tr><td>Sumatera Utara</td><td>1,25</td><td>0</td></tr></table>'
        rows = static_rows(
            table, "Persentase penduduk miskin", "s", REGIONS, "url", "date", 2021, 2026
        )
        self.assertEqual([r["nilai"] for r in rows], [1.25, 0])
        self.assertEqual([r["tahun"] for r in rows], [2024, 2025])

    def test_static_excel_numeric_attribute(self):
        table = '<table><tr><th>Wilayah</th><th>2025</th></tr><tr><td>Sumatera Utara</td><td x:num="1234.5">1,234.50</td></tr></table>'
        rows = static_rows(
            table, "PDRB ADHK (juta rupiah)", "s", REGIONS, "url", "date", 2021, 2026
        )
        self.assertEqual(rows[0]["nilai"], 1234.5)

    def test_empty_content_and_units(self):
        data = {
            "var": [{"val": 72, "label": "Tingkat Pengangguran Terbuka (TPT)", "unit": ""}],
            "vervar": [{"val": 1200, "label": "Sumatera Utara"}],
            "labelvervar": "Kabupaten Kota",
            "turvar": [{"val": 0, "label": "Tidak ada"}],
            "tahun": [{"val": 123, "label": "2023"}],
            "turtahun": [{"val": 0, "label": "Tahun"}],
            "datacontent": [],
        }
        self.assertEqual(dynamic_rows(data, "1200", REGIONS, "url", "date", 2021, 2026), ([], []))
        data["datacontent"] = {"12007201230": 123.4}
        row = dynamic_rows(data, "1200", REGIONS, "url", "date", 2021, 2026)[0][0]
        self.assertEqual(row["nilai"], 123.4)
        self.assertEqual(row["satuan"], "Persen")

    def test_simdasi_official_code_mapping(self):
        data = {
            "data": [
                {},
                {
                    "tahun_data": 2025,
                    "judul_tabel": "Indeks Pembangunan Manusia",
                    "lingkup_id": "Kabupaten/Kota",
                    "kolom": {"a": {"nama_variabel": "Indeks Pembangunan Manusia"}},
                    "data": [
                        {
                            "label_raw": "Labuanbatu Utara",
                            "kode_wilayah": 1223000,
                            "variables": {"a": {"value_raw": "73,37"}},
                        }
                    ],
                },
            ]
        }
        rows, issues = simdasi_rows(
            data, "id", {"1223000": "Labuhan Batu Utara"}, REGIONS, "url", "date", 2021, 2026
        )
        self.assertFalse(issues)
        self.assertEqual(rows[0]["nilai"], 73.37)
        self.assertEqual(rows[0]["kode_wilayah"], "1223")


class ScopeTest(unittest.TestCase):
    def test_default_and_invalid_years(self):
        args = parse_args([])
        self.assertEqual((args.start_year, args.end_year), (2016, 2026))
        self.assertEqual(parse_args(["--start-year", "2023"]).start_year, 2023)
        for argv in [
            ["--start-year", "2015"],
            ["--end-year", "2027"],
            ["--start-year", "2025", "--end-year", "2024"],
        ]:
            with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
                parse_args(argv)

    def test_source_selection_and_mixed_table_filter(self):
        self.assertEqual(len(INDICATORS), 7)
        for title in ["PDRB ADHK", "Indeks Pembangunan Manusia", "Persentase penduduk miskin"]:
            self.assertTrue(wanted(title))
        for title in ["Jumlah angkatan kerja", "Harapan Lama Sekolah", "PDRB ADHB"]:
            self.assertFalse(wanted(title, detailed=True))
        rows = [
            {"indikator": i, "tahun": y}
            for i in ["Indeks Pembangunan Manusia", "Umur Harapan Hidup"]
            for y in [2015, 2016, 2026, 2027]
        ]
        self.assertEqual(
            select_rows(rows),
            [
                {"indikator": "Indeks Pembangunan Manusia", "tahun": 2016},
                {"indikator": "Indeks Pembangunan Manusia", "tahun": 2026},
            ],
        )

    def test_export_enforces_scope_and_coverage(self):
        rows = [
            dict(
                id_sumber="test",
                kunci_data=str(n),
                tahun=y,
                kode_wilayah="1200",
                indikator=i,
                periode="Tahun",
                nilai=70,
            )
            for n, (i, y) in enumerate(
                [
                    ("Indeks Pembangunan Manusia", 2015),
                    ("Indeks Pembangunan Manusia", 2016),
                    ("Indeks Pembangunan Manusia", 2026),
                    ("Indeks Pembangunan Manusia", 2027),
                    ("Harapan Lama Sekolah", 2024),
                ]
            )
        ]
        with tempfile.TemporaryDirectory() as folder:
            kept, summary = export(Path(folder), rows, REGIONS, [], [], parse_args(["--offline"]))
            self.assertEqual([r["tahun"] for r in kept], [2016, 2026])
            self.assertEqual(summary["coverage_cells_total"], len(REGIONS) * 7 * 11)
            self.assertEqual(summary["selected_indicators"], INDICATORS)
            cov = json.loads((Path(folder) / "cakupan.json").read_text(encoding="utf-8"))
            self.assertEqual({c["tahun"] for c in cov}, set(range(2016, 2027)))
            self.assertEqual({c["indikator"] for c in cov}, set(INDICATORS))


if __name__ == "__main__":
    unittest.main()
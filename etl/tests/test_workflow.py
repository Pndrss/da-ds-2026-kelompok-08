"""Synthetic fixtures only: tests never contact BPS or need local datasets."""

import contextlib
import io
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

from bps_client import Client
from bps_publication import extract_pdf
from bps_transform import COLUMNS, dynamic_rows
from fetch_publication import download_publications
from pipeline import export, main, parse_args, write_json
from validate_dataset import validate


class WorkflowTest(unittest.TestCase):
    def test_invalid_source_and_conflicting_cache_flags(self):
        for argv in [["--sources", "unknown"], ["--sources", ""], ["--offline", "--refresh"]]:
            with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
                parse_args(argv)

    def test_static_only_does_not_fetch_dynamic_districts(self):
        with tempfile.TemporaryDirectory() as directory:
            client = Client("", directory, offline=True)
            client.get = Mock(
                side_effect=[
                    (
                        {"data": [{}, [{"domain_id": "1200", "domain_name": "Sumatera Utara"}]]},
                        "province",
                    ),
                    ({"data": [{}, [{"domain_id": "1201", "domain_name": "Nias"}]]}, "districts"),
                ]
            )
            with (
                patch("pipeline.Client", return_value=client),
                patch("pipeline.discover") as discover,
                patch("bps_fallback.collect_static") as collect,
                contextlib.redirect_stdout(io.StringIO()),
            ):
                result = main(["--sources", "static", "--offline", "--no-xlsx"])
            self.assertEqual(result, 2)
            collect.assert_called_once()
            discover.assert_not_called()

    def test_excluded_measure_cannot_inherit_ipm_table_title(self):
        data = {
            "var": [{"val": 1, "label": "Indeks Pembangunan Manusia", "unit": ""}],
            "vervar": [{"val": 1200, "label": "Sumatera Utara"}],
            "turvar": [{"val": 2, "label": "Umur Harapan Hidup"}],
            "tahun": [{"val": 121, "label": "2021"}],
            "turtahun": [{"val": 0, "label": "Tahun"}],
            "labelvervar": "Wilayah",
            "datacontent": {"1200121210": 70},
        }
        regions = [{"domain_id": "1200", "domain_name": "Sumatera Utara"}]
        self.assertEqual(dynamic_rows(data, "1200", regions, "url", "date", 2021, 2026), ([], []))

    def test_pdf_parser_keeps_only_ipm_in_requested_scope(self):
        regions = [{"domain_id": "1200", "domain_name": "Sumatera Utara"}]
        text = (
            "Lampiran 1. Indeks Pembangunan Manusia (IPM) per Komponen menurut "
            "Kabupaten/Kota di Sumatera Utara, 2021\nSP2020LF Disesuaikan ribu rupiah\n"
            "Sumatera Utara 70,00 12,00 8,00 10.000 72,00"
        )
        pages = [Mock(), Mock()]
        pages[0].extract_text.return_value = text.replace("2021", "2020")
        pages[1].extract_text.return_value = text
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "ipm_2024.pdf"
            path.with_suffix(".pdf.source.json").write_text(
                json.dumps(
                    {
                        "title": "Indeks Pembangunan Manusia Provinsi Sumatera Utara 2024",
                        "url": "https://webapi.bps.go.id/example",
                        "accessed_at": "2026-01-01",
                    }
                ),
                encoding="utf-8",
            )
            with patch("pypdf.PdfReader", return_value=Mock(pages=pages)):
                rows = extract_pdf(path, regions)
            self.assertEqual(len(rows), 1)
            self.assertEqual(rows[0]["indikator"], "Indeks Pembangunan Manusia")
            self.assertEqual(rows[0]["nilai"], 72)
            self.assertEqual(rows[0]["kunci_data"], "2:1200:4")

    def test_download_does_not_store_temporary_download_url(self):
        with tempfile.TemporaryDirectory() as directory:
            client = Mock(refresh=False)
            client.listing.return_value = [
                {
                    "title": f"Indeks Pembangunan Manusia Provinsi Sumatera Utara {year}",
                    "pub_id": year,
                }
                for year in [2024, 2025]
            ]
            client.get.return_value = (
                {"data": {"pdf": "https://webapi.bps.go.id/download?f=temporary"}},
                "https://webapi.bps.go.id/publication",
            )
            client.session.get.return_value = Mock(
                status_code=200, content=b"%PDF synthetic fixture"
            )
            with contextlib.redirect_stdout(io.StringIO()):
                download_publications(client, Path(directory))
            for path in Path(directory).glob("*.source.json"):
                self.assertNotIn("temporary", path.read_text(encoding="utf-8"))
            self.assertEqual(client.session.get.call_count, 2)

    def test_validator_detects_csv_metadata_changes(self):
        # Artificial regions are intentionally restricted to this in-memory test fixture.
        regions = [
            {"domain_id": str(1200 + i), "domain_name": f"Test region {i}"} for i in range(34)
        ]
        row = dict.fromkeys(COLUMNS, "")
        row.update(
            kode_wilayah="1200",
            nama_wilayah="Test region 0",
            indikator="Indeks Pembangunan Manusia",
            tahun=2021,
            periode="Tahun",
            nilai=70.0,
            id_sumber="test",
            kunci_data="1",
            url_sumber="https://webapi.bps.go.id/test",
        )
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            export(root, [row], regions, [], [], parse_args(["--offline"]))
            write_json(root / "regions.json", regions)
            self.assertEqual(validate(root)["source_validation"], "not_requested")
            path = root / "data_bps_sumut.csv"
            path.write_text(
                path.read_text(encoding="utf-8-sig").replace("Test region 0", "Incorrect region"),
                encoding="utf-8-sig",
            )
            with self.assertRaisesRegex(ValueError, "CSV/JSON field mismatch"):
                validate(root)


if __name__ == "__main__":
    unittest.main()

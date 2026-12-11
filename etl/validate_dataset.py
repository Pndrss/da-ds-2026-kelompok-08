"""Validate scope and CSV consistency; optionally recheck original source cells."""

import argparse
import csv
import hashlib
import json
import math
from collections import Counter
from pathlib import Path

from bps_transform import COLUMNS, END_YEAR, INDICATORS, START_YEAR, number


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def validate(root, raw=False, publication_dir=Path("data/publications")):
    root = Path(root)
    rows = read_json(root / "data_bps_sumut.json")
    regions = read_json(root / "regions.json")
    summary = read_json(root / "run_summary.json")
    codes = {r["domain_id"] for r in regions}
    require(len(codes) == len(regions) == 34, "Expected 34 unique official regions")
    require(bool(rows), "Dataset is empty")
    require(all(set(COLUMNS) <= set(r) for r in rows), "Required columns missing")
    require({r["indikator"] for r in rows} <= set(INDICATORS), "Indicator outside selected scope")
    require({r["kode_wilayah"] for r in rows} <= codes, "Unknown region")
    start, end = summary["requested_years"]
    require(START_YEAR <= start <= end <= END_YEAR, "Invalid requested years")
    require(all(start <= r["tahun"] <= end for r in rows), "Year outside requested scope")
    require(
        all(
            isinstance(r["nilai"], (int, float))
            and not isinstance(r["nilai"], bool)
            and math.isfinite(r["nilai"])
            for r in rows
        ),
        "Invalid numeric value",
    )
    require(summary["rows"] == len(rows), "Summary row count mismatch")
    require(summary["selected_indicators"] == INDICATORS, "Summary indicator scope mismatch")
    require(
        all("key=" not in r["url_sumber"] and "/key/" not in r["url_sumber"] for r in rows),
        "API key parameter in source URL",
    )
    keys = [(r["id_sumber"], r["kunci_data"], r["tahun"], r["kode_wilayah"]) for r in rows]
    require(len(keys) == len(set(keys)), "Duplicate source cells")
    with (root / "data_bps_sumut.csv").open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        require(reader.fieldnames == COLUMNS, "CSV columns mismatch")
        csvrows = list(reader)
    require(len(csvrows) == len(rows), "CSV/JSON row count mismatch")
    require(
        all(all(c[field] == str(r[field]) for field in COLUMNS) for c, r in zip(csvrows, rows)),
        "CSV/JSON field mismatch",
    )
    verified = Counter()
    if raw:
        payloads, pdf_cells = {}, {}
        sources = read_json(root / "sources.json")
        for entry in sources:
            if entry["kind"] != "publication":
                continue
            from bps_publication import extract_pdf

            path = Path(publication_dir) / Path(entry["file"]).name
            require(
                hashlib.sha256(path.read_bytes()).hexdigest() == entry["sha256"],
                f"PDF hash changed: {path.name}",
            )
            for r in extract_pdf(path, regions):
                pdf_cells[(r["id_sumber"], r["kunci_data"])] = r
        for r in rows:
            url = r["url_sumber"]
            method = r["metode"]
            if method == "Publikasi BPS PDF":
                original = pdf_cells[(r["id_sumber"], r["kunci_data"])]
                require(all(r[k] == original[k] for k in COLUMNS), "PDF source mismatch")
            else:
                if url not in payloads:
                    cache = root / "cache" / (hashlib.sha256(url.encode()).hexdigest() + ".json")
                    payloads[url] = read_json(cache)["payload"]
                payload = payloads[url]
                if method == "WebAPI dinamis":
                    value = number(payload["datacontent"][r["kunci_data"]])
                elif method == "WebAPI SIMDASI":
                    idx, col = r["kunci_data"].split(":")
                    value = number(
                        payload["data"][1]["data"][int(idx)]["variables"][col]["value_raw"], "id"
                    )
                elif method == "WebAPI tabel statis":
                    from bps_fallback import static_rows

                    body = payload["data"]
                    cells = static_rows(
                        body.get("table", ""),
                        body.get("title", r["sumber"]),
                        r["id_sumber"],
                        regions,
                        url,
                        r["tanggal_akses"],
                        start,
                        end,
                    )
                    original = next(c for c in cells if c["kunci_data"] == r["kunci_data"])
                    value = original["nilai"]
                else:
                    raise ValueError(f"Unsupported source method: {method}")
                require(value == r["nilai"], f"Source cell mismatch: {r['id_sumber']}")
            verified[method] += 1
    report = {
        "rows": len(rows),
        "regions_with_data": len({r["kode_wilayah"] for r in rows}),
        "indicators": len({r["indikator"] for r in rows}),
        "requested_years": [start, end],
        "source_validation": "passed" if raw else "not_requested",
        "verified_against_raw": dict(verified),
        "empty_units": sum(not r["satuan"] for r in rows),
        "csv_sha256": hashlib.sha256((root / "data_bps_sumut.csv").read_bytes()).hexdigest(),
    }
    (root / "validation.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    return report


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", nargs="?", type=Path, default=Path("outputs/sumut"))
    parser.add_argument(
        "--raw", action="store_true", help="Require cached API responses and source PDFs"
    )
    parser.add_argument("--publication-dir", type=Path, default=Path("data/publications"))
    args = parser.parse_args(argv)
    try:
        report = validate(args.output, args.raw, args.publication_dir)
    except (OSError, ValueError, KeyError, StopIteration) as error:
        parser.exit(1, f"Validation failed: {error}\n")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
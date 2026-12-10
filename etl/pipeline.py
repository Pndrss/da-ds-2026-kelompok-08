"""Reproducible BPS Sumut collector. Run python pipeline.py --help."""

import argparse
import csv
import json
import re
from collections import Counter
from datetime import datetime
from pathlib import Path

from bps_client import TZ, BPSError, Client, read_key, timestamp
from bps_transform import (
    COLUMNS,
    END_YEAR,
    INDICATORS,
    START_YEAR,
    classify,
    dynamic_rows,
    select_rows,
    year,
)


def write_json(path, value):
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(value, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(path)


def write_csv(path, rows, columns):
    tmp = path.with_suffix(".tmp")
    with tmp.open("w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=columns, extrasaction="ignore")
        w.writeheader()
        w.writerows(rows)
    tmp.replace(path)


def wanted(title, detailed=False):
    if classify(title) not in INDICATORS:
        return False
    t = title.lower()
    if not detailed and any(
        x in t
        for x in [
            "triwulan",
            "q to q",
            "y on y",
            "c to c",
            "subkategori",
            "metode lama",
            "seri 2000",
        ]
    ):
        return False
    if not detailed and any(x in t for x in ["golongan umur", "pendidikan tertinggi"]):
        if "kabupaten/kota" not in t or not re.search(r"laki.laki\s*\+\s*perempuan", t):
            return False
    return True


def discover(client, domain):
    subjects = client.listing("subject", domain)
    relevant = [
        s
        for s in subjects
        if any(
            t in s["title"].lower()
            for t in ["regional", "pdrb", "ekonomi", "manusia", "miskin", "tenaga"]
        )
    ]
    variables = []
    for s in relevant:
        variables.extend(client.listing("var", domain, subject=s["sub_id"]))
    return list({v["var_id"]: v for v in variables}.values())


def coverage(rows, regions, start, end):
    # Presence is not proof of annual/total comparability; preserve this distinction.
    cells = Counter((r["kode_wilayah"], r["indikator"], r["tahun"]) for r in rows)
    return [
        {
            "kode_wilayah": r["domain_id"],
            "nama_wilayah": r["domain_name"],
            "indikator": i,
            "tahun": y,
            "observasi": cells[(r["domain_id"], i, y)],
            "status": "tersedia (periksa periode/kategori/seri)"
            if cells[(r["domain_id"], i, y)]
            else "belum ditemukan",
        }
        for r in regions
        for i in INDICATORS
        for y in range(start, end + 1)
    ]


def export(root, rows, regions, issues, sources, args):
    root.mkdir(parents=True, exist_ok=True)
    # Idempotent source-cell dedup; different official series remain separate.
    unique = {}
    for r in select_rows(rows, args.start_year, args.end_year):
        key = (r["id_sumber"], r["kunci_data"], r["tahun"], r["kode_wilayah"])
        if key in unique and unique[key]["nilai"] != r["nilai"]:
            raise ValueError("Conflicting value for same source cell: " + str(key))
        unique[key] = r
    rows = sorted(
        unique.values(),
        key=lambda r: (
            r["kode_wilayah"],
            r["indikator"],
            r["tahun"],
            r["periode"],
            r["id_sumber"],
            r["kunci_data"],
        ),
    )
    cov = coverage(rows, regions, args.start_year, args.end_year)
    write_csv(root / "data_bps_sumut.csv", rows, COLUMNS)
    write_csv(root / "cakupan.csv", cov, list(cov[0]) if cov else ["status"])
    write_json(root / "cakupan.json", cov)
    write_csv(root / "wilayah.csv", regions, list(regions[0]))
    write_json(root / "data_bps_sumut.json", rows)
    write_json(root / "issues.json", issues)
    write_json(root / "sources.json", sources)
    summary = {
        "created_at": timestamp(),
        "requested_years": [args.start_year, args.end_year],
        "selected_indicators": INDICATORS,
        "offline": args.offline,
        "rows": len(rows),
        "regions_verified": len(regions),
        "regions_with_data": len({r["kode_wilayah"] for r in rows}),
        "indicators_with_data": len({r["indikator"] for r in rows}),
        "years_found": sorted({r["tahun"] for r in rows}),
        "counts_by_indicator": dict(Counter(r["indikator"] for r in rows)),
        "coverage_cells_found": sum(c["observasi"] > 0 for c in cov),
        "coverage_cells_total": len(cov),
        "issues": len(issues),
        "scope": args.sources,
        "status": "partial" if any(c["observasi"] == 0 for c in cov) or issues else "available",
    }
    write_json(root / "run_summary.json", summary)
    return rows, summary


def parse_args(argv=None):
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--start-year", type=int, default=START_YEAR)
    p.add_argument("--end-year", type=int, default=END_YEAR)
    p.add_argument("--output", default="outputs/sumut")
    p.add_argument("--delay", type=float, default=1.0)
    mode = p.add_mutually_exclusive_group()
    mode.add_argument("--refresh", action="store_true", help="Refresh HTTP cache")
    mode.add_argument(
        "--offline", action="store_true", help="Rebuild strictly from cached responses"
    )
    p.add_argument(
        "--detailed", action="store_true", help="Include quarterly and demographic breakdown tables"
    )
    p.add_argument("--sources", default="dynamic,simdasi,static,publication")
    p.add_argument(
        "--publication-dir",
        type=Path,
        default=Path("data/publications"),
        help="Local BPS PDFs and source metadata",
    )
    p.add_argument("--districts", choices=["off", "gaps", "all"], default="gaps")
    p.add_argument(
        "--xlsx",
        action=argparse.BooleanOptionalAction,
        default=True,
        help="Export XLSX (requires openpyxl)",
    )
    args = p.parse_args(argv)
    if not START_YEAR <= args.start_year <= args.end_year <= END_YEAR or args.delay < 1:
        p.error(f"Year range must be within {START_YEAR}-{END_YEAR}; delay must be >= 1 second")
    requested_sources = [s.strip() for s in args.sources.split(",")]
    if not requested_sources or any(
        s not in {"dynamic", "simdasi", "static", "publication"} for s in requested_sources
    ):
        p.error("--sources must contain dynamic, simdasi, static and/or publication")
    args.sources = ",".join(dict.fromkeys(requested_sources))
    return args


def main(argv=None):
    args = parse_args(argv)
    client = Client(
        read_key(Path(__file__).parent), args.output, args.delay, args.refresh, args.offline
    )
    root = client.root
    provinces, prov_url = client.get("api/domain", type="prov")
    districts, district_url = client.get("api/domain", type="kabbyprov", prov="1200")
    province = next(x for x in provinces["data"][1] if x["domain_id"] == "1200")
    regions = [province] + districts["data"][1]
    if len({r["domain_id"] for r in regions}) != len(regions):
        raise ValueError("Duplicate official region code")
    for r in regions:
        r["url_verifikasi"] = prov_url if r["domain_id"] == "1200" else district_url
    write_json(root / "regions.json", regions)
    rows, issues, sources = [], [], []

    def collect_dynamic(domain, only=None, missing_years=None):
        try:
            variables = discover(client, domain)
        except BPSError as e:
            issues.append({"domain": domain, "reason": str(e)})
            return
        selected = [
            v
            for v in variables
            if wanted(v["title"], args.detailed) and (only is None or classify(v["title"]) in only)
        ]
        for index, v in enumerate(selected, 1):
            print(
                f"DYNAMIC {domain} {index}/{len(selected)} {v['var_id']}: {v['title']}", flush=True
            )
            try:
                periods = client.listing("th", domain, var=v["var_id"])
                selected_years = sorted(
                    [
                        t
                        for t in periods
                        if year(t["th"]) and args.start_year <= year(t["th"]) <= args.end_year
                    ],
                    key=lambda t: year(t["th"]),
                )
                if missing_years is not None:
                    selected_years = [
                        t
                        for t in selected_years
                        if year(t["th"]) in missing_years.get(classify(v["title"]), set())
                    ]
                # Actual API currently permits at most TWO years per request.
                for j in range(0, len(selected_years), 2):
                    th = ";".join(str(t["th_id"]) for t in selected_years[j : j + 2])
                    batches = []
                    try:
                        batches.append(
                            client.get(
                                "api/list",
                                model="data",
                                domain=domain,
                                lang="ind",
                                var=v["var_id"],
                                th=th,
                            )
                        )
                    except BPSError as e:
                        if ";" not in th:
                            issues.append(
                                {
                                    "domain": domain,
                                    "variable": v["var_id"],
                                    "year_id": th,
                                    "reason": str(e),
                                }
                            )
                            continue
                        # Some BPS series return null for multi-year queries.
                        for one in th.split(";"):
                            try:
                                batches.append(
                                    client.get(
                                        "api/list",
                                        model="data",
                                        domain=domain,
                                        lang="ind",
                                        var=v["var_id"],
                                        th=one,
                                    )
                                )
                            except BPSError as single_error:
                                issues.append(
                                    {
                                        "domain": domain,
                                        "variable": v["var_id"],
                                        "year_id": one,
                                        "reason": str(single_error),
                                    }
                                )
                    for data, url in batches:
                        extracted, rejected = dynamic_rows(
                            data,
                            domain,
                            regions,
                            url,
                            client.access[url],
                            args.start_year,
                            args.end_year,
                        )
                        extracted = select_rows(extracted, args.start_year, args.end_year)
                        rows.extend(extracted)
                        issues.extend(rejected)
                        sources.append(
                            {
                                "kind": "dynamic",
                                "domain": domain,
                                "id": v["var_id"],
                                "title": v["title"],
                                "url": url,
                                "rows": len(extracted),
                            }
                        )
            except (BPSError, ValueError, KeyError) as e:
                issues.append({"domain": domain, "variable": v["var_id"], "reason": str(e)})
                print("SKIP", str(e)[:200], flush=True)

    if "dynamic" in args.sources.split(","):
        collect_dynamic("1200")
    if "publication" in args.sources.split(","):
        from bps_publication import collect_publications

        collect_publications(regions, args, rows, issues, sources)
    if "simdasi" in args.sources.split(","):
        from bps_fallback import collect_simdasi

        collect_simdasi(client, regions, args, rows, issues, sources)
    if "static" in args.sources.split(","):
        from bps_fallback import collect_static

        collect_static(client, regions, args, rows, issues, sources)
    if "dynamic" in args.sources.split(",") and args.districts != "off":
        for region in regions[1:]:
            missing_cells = [
                c
                for c in coverage(
                    rows, [region], args.start_year, min(args.end_year, datetime.now(TZ).year - 1)
                )
                if not c["observasi"]
            ]
            missing = {c["indikator"] for c in missing_cells}
            missing_years = {
                i: {c["tahun"] for c in missing_cells if c["indikator"] == i} for i in missing
            }
            if args.districts == "all" or missing:
                collect_dynamic(
                    region["domain_id"],
                    None if args.districts == "all" else missing,
                    None if args.districts == "all" else missing_years,
                )
    rows, summary = export(root, rows, regions, issues, sources, args)
    write_json(root / "cache_manifest.json", sorted(client.used_cache))
    if args.xlsx:
        from export_excel import export_excel

        export_excel(root)
    print(json.dumps(summary, ensure_ascii=False, indent=2), flush=True)
    return 0 if rows else 2


if __name__ == "__main__":
    raise SystemExit(main())
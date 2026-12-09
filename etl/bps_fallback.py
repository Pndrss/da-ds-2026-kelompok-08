"""Official SIMDASI/static adapters and robots-aware public HTML reader."""

from __future__ import annotations

import html
import re
from html.parser import HTMLParser

from bps_client import BPSError
from bps_transform import COLUMNS, INDICATORS, base_year, classify, clean, norm, number, select_rows


def infer_unit(text, indicator=""):
    t = clean(text).lower()
    for pattern, unit in [
        (r"miliar\s+rupiah", "Miliar rupiah"),
        (r"juta\s+rupiah", "Juta rupiah"),
        (r"ribu\s+rupiah", "Ribu rupiah"),
        (r"rupiah", "Rupiah"),
        (r"ribu.*(jiwa|orang)|\(000\)|000 orang", "Ribu jiwa"),
        (r"persen|\(%\)", "Persen"),
        (r"\bjiwa\b|\borang\b", "Jiwa"),
    ]:
        if re.search(pattern, t):
            return unit
    if indicator.startswith("Indeks "):
        return "Indeks"
    return ""


def simdasi_rows(payload, table_id, mfd, regions, url, accessed, start, end):
    body = payload["data"][1]
    if "kolom" not in body or not isinstance(body.get("data"), list):
        raise ValueError("Unsupported SIMDASI schema: kolom/data absent")
    y = int(body["tahun_data"])
    if not start <= y <= end:
        return [], []
    by_name = {norm(r["domain_name"]): r for r in regions}
    by_mfd = {str(code): by_name[norm(name)] for code, name in mfd.items() if norm(name) in by_name}
    title = clean(body["judul_tabel"])
    rows, issues = [], []
    for idx, record in enumerate(body["data"]):
        label = clean(record.get("label_raw") or record.get("label"))
        region = by_mfd.get(str(record.get("kode_wilayah"))) or by_name.get(norm(label))
        if not region:
            if "kabupaten" in body.get("lingkup_id", "").lower():
                issues.append({"reason": "Unmapped SIMDASI region", "label": label, "url": url})
                continue
            region = by_name.get(norm(body.get("wilayah")))
        if not region:
            issues.append({"reason": "SIMDASI source area unknown", "url": url})
            continue
        variables = record.get("variables") or {}
        if not isinstance(variables, dict):
            issues.append({"reason": "Unsupported SIMDASI row variables", "url": url, "row": idx})
            continue
        for col_id, cell in variables.items():
            column = body["kolom"].get(col_id)
            if column is None:
                issues.append({"reason": "Unknown SIMDASI column", "column": col_id, "url": url})
                continue
            col = clean(column.get("nama_variabel", ""))
            indicator = classify(col) or classify(label) or classify(title)
            if indicator not in INDICATORS:
                continue
            raw = cell.get("value_raw")
            try:
                value = number(raw, "id")
            except ValueError as e:
                issues.append({"reason": str(e), "url": url, "row": idx, "col": col_id})
                continue
            if value is None:
                continue
            category = col
            if norm(label) not in by_name:
                category = label + "; " + category
            unit = clean(record.get("satuan") or column.get("satuan"))
            multiplier = clean(column.get("unit_multiplier_desc"))
            if unit and multiplier and multiplier not in ("satuan", "satu"):
                unit = multiplier + " " + unit
            if unit in ("Rp", "rupiah", "Rupiah"):
                unit = infer_unit(title, indicator) or unit
            unit = unit or infer_unit(col, indicator) or infer_unit(title, indicator)
            period = next(
                (
                    m
                    for m in ["Februari", "Maret", "Agustus", "September"]
                    if m.lower() in col.lower()
                ),
                "Tahun",
            )
            notes = clean(body.get("catatan", ""))
            if cell.get("value_code"):
                notes += "; kode nilai=" + str(cell["value_code"])
            rows.append(
                dict(
                    zip(
                        COLUMNS,
                        [
                            region["domain_id"],
                            region["domain_name"],
                            indicator,
                            y,
                            period,
                            value,
                            unit,
                            category,
                            base_year(title),
                            title,
                            url,
                            accessed,
                            f"simdasi:1200:{table_id}",
                            f"{idx}:{col_id}",
                            str(raw),
                            notes,
                            "WebAPI SIMDASI",
                        ],
                    )
                )
            )
    return rows, issues


def collect_simdasi(client, regions, args, rows, issues, sources):
    try:
        p, _ = client.get("api/interoperabilitas/datasource/simdasi/id/26")
        master = p["data"][1]["data"]
        prov = next(r for r in master if norm(r["nama"]) == norm("Sumatera Utara"))
        code = str(prov["kode"])
        p, _ = client.get("api/interoperabilitas/datasource/simdasi/id/27", parent=code)
        mfd = {str(r["kode"]): r["nama"] for r in p["data"][1]["data"]}
        mfd[code] = prov["nama"]
        p, _ = client.get("api/interoperabilitas/datasource/simdasi/id/23", wilayah=code)
        tables = p["data"][1]["data"]
        for t in tables:
            ind = classify(t["judul"])
            indicators = {
                classify(part) for part in re.split(r"\s+dan\s+", clean(t["judul"]), flags=re.I)
            } - {None}
            if ind:
                indicators.add(ind)
            if "jumlah dan persentase penduduk miskin" in t["judul"].lower():
                indicators.update(["Jumlah penduduk miskin", "Persentase penduduk miskin"])
            indicators.intersection_update(INDICATORS)
            if not indicators:
                continue
            # Avoid duplicated growth-per-capita and distribution series.
            for y in t["ketersediaan_tahun"]:
                if not args.start_year <= y <= args.end_year:
                    continue
                if all(
                    len(
                        {r["kode_wilayah"] for r in rows if r["indikator"] == i and r["tahun"] == y}
                    )
                    == len(regions)
                    for i in indicators
                ):
                    continue
                print(f"SIMDASI {y}: {clean(t['judul'])}", flush=True)
                try:
                    data, url = client.get(
                        "api/interoperabilitas/datasource/simdasi/id/25",
                        wilayah=code,
                        tahun=y,
                        id_tabel=t["id_tabel"],
                    )
                    extracted, rejected = simdasi_rows(
                        data,
                        t["id_tabel"],
                        mfd,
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
                            "kind": "simdasi",
                            "id": t["id_tabel"],
                            "year": y,
                            "url": url,
                            "title": t["judul"],
                            "rows": len(extracted),
                        }
                    )
                except (BPSError, ValueError, KeyError) as e:
                    issues.append(
                        {"reason": str(e), "source": "simdasi", "table": t["id_tabel"], "year": y}
                    )
    except (BPSError, KeyError, ValueError, StopIteration) as e:
        issues.append({"reason": str(e), "source": "simdasi discovery"})


class TableParser(HTMLParser):
    """Expand rowspan/colspan while retaining textual cells."""

    def __init__(self):
        super().__init__()
        self.tables = []
        self.numeric_tables = []
        self.table = None
        self.row = None
        self.cell = None
        self.depth = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "table":
            self.depth += 1
            if self.depth == 1:
                self.table = []
        if self.depth != 1:
            return
        if tag == "tr":
            self.row = []
        if tag in ("td", "th"):
            self.cell = {
                "text": "",
                "number": attrs.get("x:num"),
                "rowspan": int(attrs.get("rowspan", "1")),
                "colspan": int(attrs.get("colspan", "1")),
            }
        if tag == "br" and self.cell is not None:
            self.cell["text"] += " "

    def handle_data(self, data):
        if self.cell is not None:
            self.cell["text"] += data

    def handle_endtag(self, tag):
        if self.depth == 1:
            if tag in ("td", "th") and self.cell is not None:
                if self.row is not None:
                    self.row.append(self.cell)
                self.cell = None
            if tag == "tr" and self.row is not None:
                self.table.append(self.row)
                self.row = None
            if tag == "table":
                self.tables.append(self.expand(self.table))
                self.numeric_tables.append(self.expand(self.table, numeric=True))
        if tag == "table":
            self.depth -= 1

    @staticmethod
    def expand(rows, numeric=False):
        grid = {}
        for i, row in enumerate(rows):
            j = 0
            for cell in row:
                while (i, j) in grid:
                    j += 1
                for dy in range(cell["rowspan"]):
                    for dx in range(cell["colspan"]):
                        grid[(i + dy, j + dx)] = (
                            cell.get("number") if numeric else clean(cell["text"])
                        )
                j += cell["colspan"]
        if not grid:
            return []
        return [
            [grid.get((i, j), None if numeric else "") for j in range(max(c for _, c in grid) + 1)]
            for i in range(max(r for r, _ in grid) + 1)
        ]


def static_rows(markup, title, source_id, regions, url, accessed, start, end):
    parser = TableParser()
    parser.feed(html.unescape(markup))
    lookup = {norm(r["domain_name"]): r for r in regions}
    result = []
    for ti, table in enumerate(parser.tables):
        first = next(
            (i for i, row in enumerate(table) if any(norm(c) in lookup for c in row[:3])), None
        )
        if first is None:
            continue
        headers = [
            "; ".join(dict.fromkeys(row[j] for row in table[:first] if row[j]))
            for j in range(len(table[0]))
        ]
        for ri, row in enumerate(table[first:], first):
            rc = next((j for j, c in enumerate(row[:3]) if norm(c) in lookup), None)
            if rc is None:
                continue
            region = lookup[norm(row[rc])]
            for ci in range(rc + 1, len(row)):
                header = headers[ci]
                years = re.findall(r"\b(?:19|20)\d{2}\b", header)
                if len(set(years)) != 1:
                    continue
                y = int(years[0])
                if not start <= y <= end:
                    continue
                ind = classify(header) or classify(title)
                if ind not in INDICATORS:
                    continue
                raw_numeric = parser.numeric_tables[ti][ri][ci]
                try:
                    value = (
                        number(raw_numeric, "api")
                        if raw_numeric not in (None, "")
                        else number(row[ci], "id")
                    )
                except ValueError:
                    continue
                if value is None:
                    continue
                period = next(
                    (
                        m
                        for m in ["Februari", "Maret", "Agustus", "September"]
                        if m.lower() in header.lower()
                    ),
                    "Tahun",
                )
                unit = infer_unit(header, ind) or infer_unit(title, ind)
                result.append(
                    dict(
                        zip(
                            COLUMNS,
                            [
                                region["domain_id"],
                                region["domain_name"],
                                ind,
                                y,
                                period,
                                value,
                                unit,
                                header,
                                base_year(title),
                                title,
                                url,
                                accessed,
                                source_id,
                                f"{ti}:{ri}:{ci}",
                                row[ci],
                                "",
                                "WebAPI tabel statis",
                            ],
                        )
                    )
                )
    return result


def collect_static(client, regions, args, rows, issues, sources):
    # Search documented static service even when dynamic coverage is good.
    catalog = {}
    for keyword in [
        "Indeks Pembangunan Manusia",
        "Kemiskinan",
        "Pengangguran",
        "Angkatan Kerja",
        "PDRB",
        "per Kapita Atas Dasar",
    ]:
        try:
            for t in client.listing("statictable", "1200", keyword=keyword):
                catalog[t["table_id"]] = t
        except BPSError as e:
            issues.append({"reason": str(e), "source": "static discovery"})
    for t in catalog.values():
        ind = classify(t["title"])
        if ind not in INDICATORS:
            continue
        missing = {
            y
            for y in range(args.start_year, args.end_year + 1)
            if len({r["kode_wilayah"] for r in rows if r["indikator"] == ind and r["tahun"] == y})
            < len(regions)
        }
        title_years = {int(y) for y in re.findall(r"\b(?:19|20)\d{2}\b", t["title"])}
        if not missing or (title_years and not title_years.intersection(missing)):
            continue
        try:
            # /v1/view in the docs returned 404; /v1/api/view verified live.
            p, url = client.get(
                "api/view", model="statictable", domain="1200", lang="ind", id=t["table_id"]
            )
            body = p["data"]
            extracted = static_rows(
                body.get("table", ""),
                body.get("title", t["title"]),
                f"static:1200:{t['table_id']}",
                regions,
                url,
                client.access[url],
                args.start_year,
                args.end_year,
            )
            extracted = select_rows(extracted, args.start_year, args.end_year)
            rows.extend(extracted)
            sources.append(
                {
                    "kind": "static",
                    "id": t["table_id"],
                    "url": url,
                    "title": t["title"],
                    "rows": len(extracted),
                }
            )
            if not extracted:
                issues.append(
                    {
                        "reason": "Static table requires explicit layout mapping; no values inferred",
                        "url": url,
                    }
                )
        except (BPSError, KeyError, ValueError, TypeError) as e:
            issues.append({"reason": str(e), "source": "static", "id": t["table_id"]})

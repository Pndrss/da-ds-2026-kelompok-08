"""Conservative normalization: numbers only from source, no interpolation."""

from __future__ import annotations

import html
import itertools
import math
import re

START_YEAR = 2021
END_YEAR = 2026
# Classification remains broad so excluded measures in mixed tables are recognized.
INDICATORS = [
    "PDRB ADHK",
    "Pertumbuhan ekonomi",
    "PDRB per kapita",
    "Indeks Pembangunan Manusia",
    "Persentase penduduk miskin",
    "Tingkat Pengangguran Terbuka (TPT)",
    "Tingkat Partisipasi Angkatan Kerja (TPAK)",
]


def select_rows(rows, start=START_YEAR, end=END_YEAR):
    return [
        r
        for r in rows
        if r["indikator"] in INDICATORS
        and max(start, START_YEAR) <= r["tahun"] <= min(end, END_YEAR)
    ]


COLUMNS = [
    "kode_wilayah",
    "nama_wilayah",
    "indikator",
    "tahun",
    "periode",
    "nilai",
    "satuan",
    "kategori",
    "tahun_dasar",
    "sumber",
    "url_sumber",
    "tanggal_akses",
    "id_sumber",
    "kunci_data",
    "nilai_asli",
    "catatan",
    "metode",
]


def clean(value):
    return re.sub(r"\s+", " ", re.sub("<[^>]+>", " ", html.unescape(str(value or "")))).strip()


def norm(value):
    s = clean(value).lower()
    s = re.sub(r"^(kabupaten|kab\.?|kota|provinsi)\s+", "", s)
    s = s.replace("toba samosir", "toba")
    return re.sub("[^a-z0-9]", "", s)


def classify(title):
    s = clean(title).lower().replace("-", " ")
    if "peringkat" in s or "selisih" in s:
        return None
    if "indeks pembangunan manusia" in s or re.search(r"\bipm\b", s):
        return "Indeks Pembangunan Manusia"
    if ("per kapita" in s or "perkapita" in s) and "pertumbuhan" in s:
        return None  # Not aggregate economic growth.
    if "implisit" in s:
        return None
    if re.search(r"\b(q to q|y on y|c to c)\b", s) and "pdrb" in s:
        return "Pertumbuhan ekonomi"
    if re.search(
        r"pertumbuhan.*(ekonomi|pdrb|produk domestik regional bruto)|(ekonomi|pdrb).*pertumbuhan", s
    ):
        return "Pertumbuhan ekonomi"
    if "pdrb" in s or "produk domestik regional bruto" in s:
        if any(x in s for x in ["distribusi", "kontribusi", "struktur"]):
            return "Distribusi PDRB"
        if "indeks" in s:
            return None
        if re.search(r"per\s*kapita", s):
            return "PDRB per kapita"
        if "adhb" in s or "harga berlaku" in s:
            return "PDRB ADHB"
        if "adhk" in s or "harga konstan" in s:
            return "PDRB ADHK"
    rules = [
        (r"(umur|angka) harapan hidup", "Umur Harapan Hidup"),
        (r"harapan lama sekolah", "Harapan Lama Sekolah"),
        (r"rata\s*rata lama sekolah", "Rata-rata Lama Sekolah"),
        (r"pengeluaran.*(disesuaikan|riil)", "Pengeluaran riil per kapita yang disesuaikan"),
        (r"indeks pembangunan manusia|\bipm\b", "Indeks Pembangunan Manusia"),
        (r"kedalaman kemiskinan|\bp1\b", "Indeks Kedalaman Kemiskinan (P1)"),
        (r"keparahan kemiskinan|\bp2\b", "Indeks Keparahan Kemiskinan (P2)"),
        (r"garis kemiskinan", "Garis kemiskinan"),
        (r"persentase penduduk miskin", "Persentase penduduk miskin"),
        (r"jumlah penduduk miskin", "Jumlah penduduk miskin"),
        (r"tingkat pengangguran terbuka|\btpt\b", "Tingkat Pengangguran Terbuka (TPT)"),
        (
            r"tingkat partisipasi angkatan kerja|\btpak\b",
            "Tingkat Partisipasi Angkatan Kerja (TPAK)",
        ),
        (r"jumlah penganggur|pengangguran terbuka", "Jumlah pengangguran"),
        (r"jumlah angkatan kerja|termasuk angkatan kerja", "Jumlah angkatan kerja"),
        (r"jumlah penduduk(?!\s*miskin)|penduduk menurut", "Jumlah penduduk"),
        (r"jumlah usaha|jumlah umkm|unit usaha", "Jumlah usaha"),
    ]
    return next((label for pattern, label in rules if re.search(pattern, s)), None)


def number(value, locale="api"):
    if value is None or isinstance(value, bool):
        return None
    if isinstance(value, (int, float)):
        return float(value) if math.isfinite(value) else None
    s = clean(value).replace("\u2212", "-").replace("\u00a0", "").replace(" ", "")
    if s.lower() in ("", "-", "–", "—", "...", "…", "na", "n/a", "null", "*"):
        return None
    s = re.sub(r"\*+$", "", s)
    if locale == "id":
        s = s.replace(".", "").replace(",", ".")
    elif "," in s and "." in s:
        # API uses decimal dot; Indonesian HTML must explicitly select locale=id.
        s = s.replace(",", "")
    elif "," in s:
        raise ValueError("Ambiguous API numeric format: " + s)
    if not re.fullmatch(r"[+-]?\d+(?:\.\d+)?", s):
        raise ValueError("Unrecognized numeric value: " + s)
    return float(s)


def year(label):
    m = re.fullmatch(r"\s*((?:19|20)\d{2})(?:\s*\*+)?\s*", str(label))
    return int(m[1]) if m else None


def region_lookup(regions):
    return {norm(r["domain_name"]): r for r in regions}


def base_year(text):
    m = re.search(r"(?:harga konstan|adhk|tahun dasar|seri)\s*\(?\s*((?:19|20)\d{2})", text, re.I)
    return int(m[1]) if m else ""


def dynamic_rows(payload, domain, regions, url, accessed, start, end):
    rows, issues = [], []
    if payload.get("data-availability") == "not-available":
        return rows, issues
    dimensions = ["vervar", "var", "turvar", "tahun", "turtahun"]
    if any(not isinstance(payload.get(d), list) or not payload[d] for d in dimensions):
        return [], [{"reason": "Missing dynamic dimensions", "url": url}]
    lookup = region_lookup(regions)
    own = next(r for r in regions if r["domain_id"] == domain)
    by_key = {}
    # BPS keys concatenate IDs, whose widths are NOT fixed.
    for dims in itertools.product(*(payload[d] for d in dimensions)):
        key = "".join(str(d["val"]) for d in dims)
        if key in by_key:
            raise ValueError("Ambiguous concatenated BPS dimension key: " + key)
        by_key[key] = dims
    content = payload.get("datacontent") or {}
    if not isinstance(content, dict):
        raise ValueError("Unexpected datacontent type")
    for key, value in content.items():
        if key not in by_key:
            issues.append({"reason": "Unknown data key", "key": key, "url": url})
            continue
        vertical, var, derived, th, period = by_key[key]
        y = year(th["label"])
        if y is None or not start <= y <= end:
            continue
        title = clean(var["label"])
        vertical_label, derived_label = clean(vertical["label"]), clean(derived["label"])
        indicator = classify(derived_label) or classify(vertical_label) or classify(title)
        if not indicator:
            issues.append(
                {
                    "reason": "Unclassified measure",
                    "title": title,
                    "vertical": vertical_label,
                    "derived": derived_label,
                    "url": url,
                }
            )
            continue
        # Keep recognition of excluded measures to avoid inheriting a mixed table's title.
        if indicator not in INDICATORS:
            continue
        labelver = clean(payload.get("labelvervar", "")).lower()
        region = lookup.get(norm(vertical_label)) or lookup.get(norm(derived_label))
        if not region and any(t in labelver for t in ["kabupaten", "provinsi", "wilayah"]):
            # Only geography dimensions may use IDs as BPS region codes.
            region = next((r for r in regions if r["domain_id"] == str(vertical["val"])), None)
        if not region:
            if "indonesia" in norm(vertical_label):
                continue  # Outside requested geographic scope.
            if any(
                t in labelver for t in ["kabupaten", "provinsi", "wilayah", "kecamatan", "desa"]
            ):
                issues.append({"reason": "Unmapped geography", "label": vertical_label, "url": url})
                continue
            region = own
        try:
            n = number(value)
        except ValueError as e:
            issues.append({"reason": str(e), "key": key, "url": url})
            continue
        if n is None:
            continue
        categories = []
        for label in (vertical_label, derived_label):
            if (
                label
                and norm(label) not in lookup
                and label not in ("-", "Tidak ada")
                and not (label == vertical_label and str(vertical["val"]) == region["domain_id"])
            ):
                categories.append(label)
        # Source title preserves series differences (SP2010 vs LF SP2020 etc.).
        notes = clean(var.get("note", ""))
        unit = clean(var.get("unit", ""))
        if not unit:
            if indicator.startswith("Indeks "):
                unit = "Indeks"
            elif indicator.startswith("Tingkat ") or indicator in (
                "Persentase penduduk miskin",
                "Pertumbuhan ekonomi",
            ):
                unit = "Persen"
        period_label = clean(period["label"])
        if period_label == "Tahun" and "hanya berdasarkan Susenas Maret" in notes:
            period_label = "Maret"
        rows.append(
            dict(
                zip(
                    COLUMNS,
                    [
                        region["domain_id"],
                        region["domain_name"],
                        indicator,
                        y,
                        period_label,
                        n,
                        unit,
                        "; ".join(categories) or "Total",
                        base_year(title + " " + notes),
                        title,
                        url,
                        accessed,
                        f"dynamic:{domain}:{var['val']}",
                        key,
                        str(value),
                        notes,
                        "WebAPI dinamis",
                    ],
                )
            )
        )
    return rows, issues

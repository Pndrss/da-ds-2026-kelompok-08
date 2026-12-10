"""Read only IPM from the documented five-column BPS Sumut appendices."""

import hashlib
import json
import re
from pathlib import Path

from bps_transform import COLUMNS, END_YEAR, START_YEAR, norm, number, select_rows

ALIASES = {
    "humbahas": "Humbang Hasundutan",
    "pakpakbarat": "Pakpak Bharat",
    "paluta": "Padang Lawas Utara",
    "labusel": "Labuhan Batu Selatan",
    "labura": "Labuhan Batu Utara",
    "psiantar": "Pematang Siantar",
    "psidempuan": "Padangsidimpuan",
}


def extract_pdf(path, regions):
    from pypdf import PdfReader

    path = Path(path)
    source = json.loads(Path(str(path) + ".source.json").read_text(encoding="utf-8"))
    if not source["title"].startswith("Indeks Pembangunan Manusia Provinsi Sumatera Utara "):
        raise ValueError("Publication title does not match explicit adapter")
    lookup = {norm(r["domain_name"]): r for r in regions}
    rows = []
    reader = PdfReader(path)
    for page_number, page in enumerate(reader.pages, 1):
        text = page.extract_text() or ""
        heading = re.search(
            r"Lampiran\s+\d+\.?\s+Indeks Pembangunan Manusia\s*\(IPM\)\s*per Komponen menurut\s+Kabupaten/Kota di Sumatera Utara,\s*(20\d{2})",
            text,
            re.S,
        )
        if not heading:
            continue
        y = int(heading[1])
        if not START_YEAR <= y <= END_YEAR:
            continue
        if not all(token in text for token in ["SP2020LF", "Disesuaikan", "ribu rupiah"]):
            raise ValueError("Unexpected IPM appendix column definitions")
        page_rows = []
        seen = set()
        for line in text.splitlines():
            match = re.fullmatch(
                r"\s*(.+?)\s+(\d{2},\d{2})\s+(\d{1,2},\d{2})\s+(\d{1,2},\d{2})\s+([\d.]+)\s+(\d{2},\d{2})\s*",
                line,
            )
            if not match:
                continue
            label = match[1]
            canonical = ALIASES.get(norm(label), label)
            region = lookup.get(norm(canonical))
            if region is None:
                raise ValueError("Unknown PDF region: " + label)
            if region["domain_id"] in seen:
                raise ValueError("Duplicate PDF region")
            seen.add(region["domain_id"])
            # The last of the five measures is IPM; retain its original source-cell index.
            raw = match[6]
            page_rows.append(
                dict(
                    zip(
                        COLUMNS,
                        [
                            region["domain_id"],
                            region["domain_name"],
                            "Indeks Pembangunan Manusia",
                            y,
                            "Tahun",
                            number(raw, "id"),
                            "Indeks",
                            "Total; UHH berbasis LF SP2020",
                            "",
                            source["title"] + f"; Lampiran komponen {y}, halaman PDF {page_number}",
                            source["url"],
                            source["accessed_at"],
                            "publication:" + path.stem,
                            f"{page_number}:{region['domain_id']}:4",
                            raw,
                            f"Label wilayah sumber: {label}; tabel lima komponen diperiksa; LF SP2020",
                            "Publikasi BPS PDF",
                        ],
                    )
                )
            )
        if seen != set(r["domain_id"] for r in regions):
            raise ValueError(f"Incomplete PDF appendix page {page_number}: {len(seen)} regions")
        rows.extend(page_rows)
    if not rows:
        raise ValueError("No matching IPM component appendices")
    return rows


def collect_publications(regions, args, rows, issues, sources):
    paths = sorted(args.publication_dir.glob("ipm_202*.pdf"))
    if not paths:
        issues.append(
            {
                "reason": "PDF supplement absent; run python fetch_publication.py",
                "source": "publication",
            }
        )
        return
    for path in paths:
        try:
            extracted = select_rows(extract_pdf(path, regions), args.start_year, args.end_year)
            rows.extend(extracted)
            sources.append(
                {
                    "kind": "publication",
                    "file": path.as_posix(),
                    "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
                    "url": extracted[0]["url_sumber"] if extracted else "",
                    "rows": len(extracted),
                }
            )
        except (OSError, ValueError, KeyError) as error:
            issues.append({"source": "publication", "file": path.as_posix(), "reason": str(error)})

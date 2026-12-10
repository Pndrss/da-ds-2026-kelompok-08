"""Download BPS Sumut publications supported by the IPM appendix parser."""

import argparse
import json
from pathlib import Path
from urllib.parse import urlparse

import requests

from bps_client import BPSError, Client, read_key, timestamp

PUBLICATION_YEARS = (2024, 2025)


def download_publications(client, output):
    output.mkdir(parents=True, exist_ok=True)
    publications = client.listing("publication", "1200", keyword="Indeks Pembangunan Manusia")
    by_title = {p["title"]: p for p in publications}
    for year in PUBLICATION_YEARS:
        title = f"Indeks Pembangunan Manusia Provinsi Sumatera Utara {year}"
        if title not in by_title:
            raise BPSError(f"Publication not found: {title}")
        path = output / f"ipm_{year}.pdf"
        metadata = path.with_suffix(".pdf.source.json")
        if path.exists() and metadata.exists() and not client.refresh:
            print(f"Using local PDF: {path}")
            continue
        details, source_url = client.get(
            "api/view", model="publication", domain="1200", lang="ind", id=by_title[title]["pub_id"]
        )
        link = details["data"].get("pdf", "")
        parsed = urlparse(link)
        if parsed.scheme != "https" or not (parsed.hostname or "").endswith(".bps.go.id"):
            raise BPSError("Publication has no official HTTPS BPS download")
        try:
            response = client.session.get(link, timeout=(15, 90), allow_redirects=False)
        except requests.RequestException as error:
            raise BPSError(f"PDF download failed: {type(error).__name__}") from None
        if response.status_code != 200 or not response.content.startswith(b"%PDF"):
            raise BPSError(f"Invalid PDF response: HTTP {response.status_code}")
        temporary = path.with_suffix(".tmp")
        temporary.write_bytes(response.content)
        temporary.replace(path)
        metadata.write_text(
            json.dumps(
                {"title": title, "url": source_url, "accessed_at": timestamp()},
                ensure_ascii=False,
                indent=2,
            ),
            encoding="utf-8",
        )
        print(f"Saved: {path}")


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("data/publications"))
    parser.add_argument("--cache-dir", default="outputs/sumut")
    parser.add_argument("--refresh", action="store_true")
    args = parser.parse_args(argv)
    client = Client(read_key(Path(__file__).parent), args.cache_dir, refresh=args.refresh)
    try:
        download_publications(client, args.output)
    except (BPSError, OSError, KeyError, ValueError) as error:
        parser.exit(1, f"{error}\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

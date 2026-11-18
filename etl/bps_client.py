"""BPS HTTP client with redacted audit, cache, rate limits and bounded retries."""

from __future__ import annotations

import hashlib
import json
import os
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlencode

import requests

BASE = "https://webapi.bps.go.id/v1"
TZ = timezone(timedelta(hours=7))


def timestamp():
    return datetime.now(TZ).isoformat(timespec="seconds")


def read_key(root=Path(".")):
    key = os.environ.get("BPS_API_KEY", "").strip()
    if not key and (root / ".env").exists():
        for line in (root / ".env").read_text(encoding="utf-8-sig").splitlines():
            if line.startswith("BPS_API_KEY="):
                key = line.split("=", 1)[1].strip().strip("\"'")
    return key


class BPSError(RuntimeError):
    pass


class Client:
    def __init__(self, key, output="outputs/sumut", delay=1.0, refresh=False, offline=False):
        self.key, self.delay, self.refresh, self.offline = key.strip(), delay, refresh, offline
        self.root = Path(output)
        self.cache = self.root / "cache"
        self.cache.mkdir(parents=True, exist_ok=True)
        self.session = requests.Session()
        self.session.headers.update(
            {"User-Agent": "BPS-Sumut-Research/1.0", "Accept": "application/json"}
        )
        self.last = 0
        self.access = {}
        self.used_cache = set()

    def log(self, **record):
        with (self.root / "requests.jsonl").open("a", encoding="utf-8") as f:
            f.write(json.dumps({"time": timestamp(), **record}, ensure_ascii=False) + "\n")

    def get(self, path, **params):
        public = BASE + "/" + path.strip("/") + "/?" + urlencode(sorted(params.items()))
        cache = self.cache / (hashlib.sha256(public.encode()).hexdigest() + ".json")
        if cache.exists() and (self.offline or not self.refresh):
            envelope = json.loads(cache.read_text(encoding="utf-8"))
            self.used_cache.add(cache.name)
            self.access[public] = envelope["accessed_at"]
            return envelope["payload"], public
        if self.offline:
            raise BPSError("Not cached: " + public)
        if not self.key:
            raise BPSError("BPS_API_KEY is required")
        for attempt in range(4):
            time.sleep(max(0, self.delay - (time.monotonic() - self.last)))
            self.last = time.monotonic()
            try:
                r = self.session.get(
                    BASE + "/" + path.strip("/") + "/",
                    params={**params, "key": self.key},
                    timeout=(15, 60),
                )
            except requests.RequestException as e:
                self.log(url=public, status=type(e).__name__, attempt=attempt + 1)
                if attempt == 3:
                    raise BPSError(type(e).__name__ + ": " + public) from None
                time.sleep(2**attempt)
                continue
            self.log(url=public, status=r.status_code, attempt=attempt + 1)
            if r.status_code in (429, 500, 502, 503, 504) and attempt < 3:
                retry = r.headers.get("Retry-After", "")
                time.sleep(min(120, float(retry)) if retry.isdigit() else 2 ** (attempt + 1))
                continue
            if r.status_code != 200:
                raise BPSError(f"HTTP {r.status_code}: {public}")
            try:
                data = r.json()
            except ValueError:
                raise BPSError("Non-JSON response: " + public) from None
            if not isinstance(data, dict) or data.get("status") != "OK":
                raise BPSError(
                    "BPS API status not OK: "
                    + public
                    + " "
                    + json.dumps(data).replace(self.key, "[REDACTED]")[:500]
                )
            accessed = timestamp()
            envelope = {"url": public, "accessed_at": accessed, "payload": data}
            tmp = cache.with_suffix(".tmp")
            tmp.write_text(
                json.dumps(envelope, ensure_ascii=False).replace(self.key, "[REDACTED]"),
                encoding="utf-8",
            )
            tmp.replace(cache)
            self.used_cache.add(cache.name)
            self.access[public] = accessed
            return data, public
        raise BPSError("Retry exhausted: " + public)

    def listing(self, model, domain, **params):
        records = []
        page, pages = 1, 1
        while page <= pages:
            payload, url = self.get(
                "api/list", model=model, domain=domain, lang="ind", page=page, **params
            )
            if payload.get("data-availability") in ("not-available", "list-not-available"):
                return records
            data = payload.get("data")
            if not isinstance(data, list) or len(data) != 2 or not isinstance(data[1], list):
                raise BPSError("Unexpected list schema: " + url)
            meta, rows = data
            if int(meta["page"]) != page:
                raise BPSError("Pagination did not advance: " + url)
            pages = int(meta["pages"])
            if pages > 10000:
                raise BPSError("Pagination exceeds safety bound")
            records.extend(rows)
            print(f"{model} {domain}: page {page}/{pages}, {len(records)} entries", flush=True)
            page += 1
        return records

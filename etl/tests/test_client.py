import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

from bps_client import BPSError, Client


def response(data, status=200):
    r = Mock(status_code=status, headers={})
    r.json.return_value = data
    return r


class ClientTest(unittest.TestCase):
    def test_cache_redacts_key_and_offline_preserves_access_time(self):
        with tempfile.TemporaryDirectory() as folder:
            c = Client(" test-secret ", folder, delay=0)
            c.session.get = Mock(return_value=response({"status": "OK", "data": {"x": 42}}))
            payload, url = c.get("api/domain", type="prov")
            self.assertNotIn("test-secret", url)
            cached = json.loads(next(c.cache.glob("*.json")).read_text())
            offline = Client("", folder, offline=True)
            self.assertEqual(offline.get("api/domain", type="prov")[0], payload)
            self.assertEqual(offline.access[url], cached["accessed_at"])
            self.assertNotIn("test-secret", (Path(folder) / "requests.jsonl").read_text())
            with self.assertRaises(BPSError):
                offline.get("api/domain", type="kab")

    @patch("bps_client.time.sleep")
    def test_retry_and_status_error(self, sleep):
        with tempfile.TemporaryDirectory() as folder:
            c = Client("key", folder, delay=0)
            c.session.get = Mock(
                side_effect=[response({}, 429), response({"status": "OK", "data": []})]
            )
            self.assertEqual(c.get("api/list", model="var")[0]["status"], "OK")
            self.assertEqual(c.session.get.call_count, 2)
            c.session.get = Mock(return_value=response({"status": "Error", "message": "failed"}))
            with self.assertRaises(BPSError):
                c.get("api/list", model="data")

    def test_empty_and_broken_pagination(self):
        with tempfile.TemporaryDirectory() as folder:
            c = Client("key", folder, delay=0)
            c.get = Mock(
                return_value=(
                    {"status": "OK", "data-availability": "list-not-available", "data": ""},
                    "url",
                )
            )
            self.assertEqual(c.listing("var", "1200"), [])
            c.get = Mock(
                return_value=(
                    {"status": "OK", "data": [{"page": 1, "pages": 2}, [{"id": 1}]]},
                    "url",
                )
            )
            with self.assertRaises(BPSError):
                c.listing("var", "1200")


if __name__ == "__main__":
    unittest.main()

"""Testes de API sem depender de Docker."""
import importlib.util
import json
import threading
import unittest
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "service.py"
spec = importlib.util.spec_from_file_location("incident_service", path)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

class IncidentApiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), mod.Handler)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.url = f"http://127.0.0.1:{cls.server.server_address[1]}"

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join(timeout=2)

    def test_health_http_200(self):
        with urllib.request.urlopen(self.url + "/health", timeout=2) as result:
            self.assertEqual(result.status, 200)

    def test_health_payload(self):
        with urllib.request.urlopen(self.url + "/health", timeout=2) as result:
            self.assertEqual(json.loads(result.read())["status"], "ok")

    def test_route_inexistente_http_404(self):
        with self.assertRaises(urllib.error.HTTPError) as ctx:
            urllib.request.urlopen(self.url + "/nao-existe", timeout=2)
        self.assertEqual(ctx.exception.code, 404)

if __name__ == "__main__":
    unittest.main()

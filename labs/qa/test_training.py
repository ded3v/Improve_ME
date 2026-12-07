"""Exemplos mínimos para o estagiário expandir com novos cenários."""
import unittest
from app.service import health_status

class TrainingQualityTest(unittest.TestCase):
    def test_default_is_healthy(self):
        self.assertEqual(health_status()["status"], "ok")
    def test_custom_service_name(self):
        self.assertEqual(health_status("demo")["service"], "demo")

if __name__ == "__main__":
    unittest.main()

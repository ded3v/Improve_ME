import unittest
from app.service import health_status

class HealthStatusTests(unittest.TestCase):
    def test_returns_healthy(self):
        self.assertTrue(health_status()["healthy"])

    def test_returns_status_ok(self):
        self.assertEqual(health_status("portal")["status"], "ok")

    def test_rejects_empty_name(self):
        with self.assertRaises(ValueError):
            health_status(" ")

if __name__ == "__main__":
    unittest.main()

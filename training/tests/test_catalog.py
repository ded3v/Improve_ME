"""Testes do catálogo e seletor. Não avaliam as 50 tarefas individualmente."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]
CATALOG = json.loads((ROOT / "training" / "catalog.json").read_text(encoding="utf-8"))
TASKS = CATALOG["tarefas"]

class TrainingCatalogTest(unittest.TestCase):
    def test_50_entries_five_areas(self):
        self.assertEqual(len(TASKS),50)
        for area in ["FRONT","BACK","QA","DEVOPS","DB"]:
            entries = [t for t in TASKS if t["area_codigo"] == area]
            self.assertEqual(len(entries),10,area)
            self.assertEqual([t["nivel"] for t in entries],list(range(1,11)))
    def test_unique_ids_and_fields(self):
        self.assertEqual(len({t["id"] for t in TASKS}),len(TASKS))
        for t in TASKS:
            for f in ("titulo","demanda","pergunta_copiloto","criterio_aceite","evidencias","comando_apoio"):
                self.assertTrue(t[f].strip(),(t["id"],f))
            self.assertEqual(t["estado"],"proposto_nao_executado")
    def test_every_area_has_practice_scaffold(self):
        for area,path in (("FRONT","labs/frontend/index.html"),
                          ("BACK","labs/backend/service.py"),
                          ("QA","labs/qa/test_training.py"),
                          ("DEVOPS",".github/workflows/ci.yml"),
                          ("DB","labs/database/schema.sql")):
            self.assertTrue((ROOT/path).is_file(),area)
    def test_cli_list(self):
        p = subprocess.run([sys.executable,"-m","training.cli","listar","--area","QA"],
                           cwd=ROOT, capture_output=True, text=True)
        self.assertEqual(p.returncode,0,p.stderr)
        self.assertEqual(len(p.stdout.strip().splitlines()),10)
        self.assertIn("QA-10",p.stdout)
    def test_cli_local_ticket_without_ai_or_remote_write(self):
        with tempfile.TemporaryDirectory() as d:
            p = subprocess.run([sys.executable,"-m","training.cli","iniciar","FRONT-01",
                                "--sem-ia","--saida",d], cwd=ROOT,capture_output=True,text=True)
            self.assertEqual(p.returncode,0,p.stderr)
            outputs=list(Path(d).glob("FRONT-01_*.md"))
            self.assertEqual(len(outputs),1)
            t=outputs[0].read_text(encoding="utf-8")
            self.assertIn("Sem autorização",t)
            self.assertIn("não foi publicado",t)
    def test_cli_requires_explicit_consent_noninteractive(self):
        with tempfile.TemporaryDirectory() as d:
            p = subprocess.run([sys.executable,"-m","training.cli","iniciar","DEVOPS-06","--saida",d],
                              cwd=ROOT, capture_output=True,text=True,input="")
            self.assertEqual(p.returncode,2)
            self.assertEqual(list(Path(d).glob("*.md")),[])
    def test_cli_explicit_authorization(self):
        with tempfile.TemporaryDirectory() as d:
            p = subprocess.run([sys.executable,"-m","training.cli","iniciar","DB-03",
                                "--autorizar-ia","--saida",d],cwd=ROOT,capture_output=True,text=True)
            self.assertEqual(p.returncode,0,p.stderr)
            txt=next(Path(d).glob("*.md")).read_text(encoding="utf-8")
            self.assertIn("Prompt para colar no GitHub Copilot",txt)
            self.assertIn("minha aprovação explícita",txt)

if __name__ == "__main__":
    unittest.main()

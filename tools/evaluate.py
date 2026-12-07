"""Verificador independente do cenário CI-001; não utiliza avaliação de IA."""
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
WORKFLOW = ROOT / ".github" / "workflows" / "ci.yml"
EXPECTED = "python -m unittest discover -s tests -v"

def main() -> int:
    config = WORKFLOW.read_text(encoding="utf-8")
    commands = re.findall(r"(?m)^\s*run:\s*(python -m unittest[^\r\n]*)", config)
    if len(commands) != 1:
        print("FAIL: deveria existir um comando de testes unittest no workflow.")
        return 1
    command = commands[0].strip()
    if command != EXPECTED:
        print(f"FAIL: comando incorreto: {command!r}. Esperado: {EXPECTED!r}.")
        return 1
    result = subprocess.run([sys.executable, "-m", "unittest", "discover", "-s", "tests", "-v"],
                            cwd=ROOT, capture_output=True, text=True, check=False)
    print(result.stdout + result.stderr, end="")
    if result.returncode:
        print("FAIL: testes não passaram.")
        return 1
    print("PASS: workflow aponta para 'tests' e todos os testes passaram.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())

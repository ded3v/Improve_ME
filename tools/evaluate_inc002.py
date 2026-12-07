"""Verificador técnico separado da conversa; sem avaliação por IA."""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
ROOT_INC = ROOT / "incidents" / "INC-002"

def main():
    compose = (ROOT_INC / "compose.yaml").read_text(encoding="utf-8")
    if '"8000:8080"' not in compose:
        print("FAIL: host 8000 não aponta para a porta interna 8080.")
        return 1
    if "EXPOSE 8080" not in (ROOT_INC / "Dockerfile").read_text(encoding="utf-8"):
        print("FAIL: Dockerfile não declara EXPOSE 8080.")
        return 1
    result = subprocess.run([sys.executable, "-m", "unittest", "discover", "-s",
                             str(ROOT_INC / "tests"), "-v"],
                            cwd=ROOT, text=True, capture_output=True, check=False)
    print(result.stdout + result.stderr, end="")
    if result.returncode:
        print("FAIL: testes Python não passaram.")
        return 1
    print("PASS: porta 8000:8080 e 3 testes unitários aprovados.")
    return 0

if __name__ == "__main__":
    sys.exit(main())

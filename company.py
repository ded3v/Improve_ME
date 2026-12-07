"""Demonstração determinística de personagens — não executa agentes LLM."""
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent

def main():
    if len(sys.argv) != 2 or sys.argv[1] not in {"demanda", "revisao"}:
        print("Uso: python company.py demanda|revisao")
        return 2
    if sys.argv[1] == "demanda":
        print("Mariana (gestora virtual): Bom dia! A automação de testes está falhando.")
        print("Abra o chamado CI-001, reproduza o problema e apresente uma correção com evidências.")
        print("A descrição completa está em challenges/CI-001/task.md")
        return 0
    result = subprocess.run([sys.executable, "tools/evaluate.py"], cwd=ROOT, capture_output=True, text=True)
    print("Rafael (revisor virtual): Conferi o avaliador técnico.")
    print("Rafael: " + ("Os testes passaram. Agora documente o motivo da correção no PR." if result.returncode == 0 else "Há pendências técnicas. Confira o diagnóstico e tente novamente."))
    print(result.stdout.strip())
    return result.returncode

if __name__ == "__main__":
    raise SystemExit(main())

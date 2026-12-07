"""Simulação dialogada do INC-002 por REGRAS; não é integração LLM.
Uso:
  python incidents/INC-002/colleagues.py --demo
  python incidents/INC-002/colleagues.py --record evidencias/minha_sessao.json
"""
from pathlib import Path
import argparse
import json
import re
import subprocess
import sys
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[2]
ROLES = {
    "mariana": "Mariana — gestora",
    "bruno": "Bruno — DevOps sênior",
    "carol": "Carol — QA",
    "rafael": "Rafael — revisor técnico",
}
INFO = {
    "mariana": [
        (("prioridade", "prazo", "urgente", "impacto"), "A equipe de QA precisa liberar a homologação. Como você está começando, Bruno pode acompanhar sua investigação. Priorize entender o problema e me atualize antes de corrigir."),
        (("mudou", "mudança", "deploy", "implant"), "O código Python é o mesmo. O ambiente foi recriado com Docker Compose. Consulte Bruno e Carol; não altere a aplicação sem evidências."),
        (("ajuda", "equipe", "quem", "coleg"), "Bruno conhece o contêiner; Carol conhece a reprodução. Registre o que apurar na Issue."),
    ],
    "bruno": [
        (("log", "erro", "serviço", "processo"), "O processo está rodando. Log: INFO improve-me-api ready; listening on 0.0.0.0:8080. Não há traceback."),
        (("porta", "docker", "compose", "config"), "O contêiner escuta em 8080. Compare o Dockerfile, o log e o lado interno do mapeamento de portas em compose.yaml."),
        (("rede", "conect", "host"), "Repare na diferença entre a porta do host e a porta onde o processo realmente está ouvindo."),
    ],
    "carol": [
        (("reprodu", "curl", "teste", "erro", "falha"), "Consigo reproduzir: curl http://localhost:8000/health não responde com HTTP 200. A API Python isolada funciona."),
        (("critério", "aceite", "esper", "valid"), "Espero HTTP 200 no host:8000, resposta JSON status=ok e testes Python sem regressões."),
        (("rota", "regress"), "A rota /nao-existe deve continuar devolvendo HTTP 404."),
    ],
}
DEFAULT = {
    "mariana": "Pode perguntar sobre prioridade, implantação ou quem conhece o ambiente.",
    "bruno": "Posso informar logs, portas ou configuração de rede.",
    "carol": "Posso informar reprodução, testes e critérios de aceite.",
}

def answer(role, question):
    if role == "rafael":
        p = subprocess.run([sys.executable, str(ROOT / "tools/evaluate_inc002.py")],
                           cwd=ROOT, capture_output=True, text=True)
        msg = "PASSOU" if p.returncode == 0 else "AINDA FALHA"
        tail = next((line for line in p.stdout.splitlines() if line.startswith(("PASS:", "FAIL:"))), "sem conclusão")
        return f"Verificador: {msg}. {tail} Também preciso do diagnóstico e do pull request."
    text = question.casefold()
    for words, reply in INFO[role]:
        if any(word in text for word in words):
            return reply
    return DEFAULT[role]

DEMO = [
    ("mariana", "Qual é a prioridade e o impacto?"),
    ("carol", "Como consigo reproduzir o erro?"),
    ("bruno", "O que você viu nos logs?"),
    ("bruno", "O que devo conferir no Docker Compose e nas portas?"),
    ("rafael", "Pode revisar as evidências da correção?"),
]

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--demo", action="store_true", help="Demonstração SINTÉTICA com perguntas escritas no roteiro")
    p.add_argument("--record", help="Salvar transcrição (simulação, não estudo com participante)")
    args = p.parse_args()
    history = []
    print("Improve_ME — INC-002 | personagens por regras (não agentes LLM)")
    print("Mariana: Bem-vindo à Improve_ME! Como primeira tarefa acompanhada, vamos investigar juntos uma falha da API de homologação. Registrei a Issue #3; Bruno e Carol podem te orientar.")
    if args.demo:
        exchange = DEMO
    else:
        print("Pergunte com 'mariana: ...', 'bruno: ...', 'carol: ...' ou 'rafael: ...'. Digite 'sair' para encerrar.")
        exchange = []
        while True:
            try: line = input("estagiário> ").strip()
            except EOFError: break
            if line.casefold() in ("sair", "exit"): break
            m = re.fullmatch(r"([a-z]+)\s*:\s*(.+)", line, flags=re.I)
            if not m or m.group(1).lower() not in ROLES:
                print("Use nome: pergunta — mariana, bruno, carol ou rafael.")
                continue
            role, question = m.group(1).lower(), m.group(2)
            response = answer(role, question)
            print(f"{ROLES[role]}: {response}")
            history.append({"role": role, "question": question, "answer": response})
    if args.demo:
        for role, question in exchange:
            response = answer(role, question)
            print(f"estagiário> {role}: {question}\n{ROLES[role]}: {response}")
            history.append({"role": role, "question": question, "answer": response})
    if args.record:
        dest = Path(args.record)
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(json.dumps({"scenario":"INC-002",
            "origin":"perguntas sinteticas assistidas por IA" if args.demo else "entrada interativa",
            "date_utc":datetime.now(timezone.utc).isoformat(),
            "interaction_model":"regras, sem LLM","turns":history},ensure_ascii=False,indent=2), encoding="utf-8")
        print(f"Transcrição gravada em: {dest}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())

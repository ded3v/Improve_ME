"""Seletor offline de 50 desafios do Improve_ME. Não chama IA ou GitHub por padrão."""
from __future__ import annotations
import argparse
from datetime import datetime
import json
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "training" / "catalog.json"
SESSIONS = ROOT / "training" / "sessoes_local"
REPO = "ded3v/Improve_ME"
ROLES = {
    "FRONT": "Helena (front-end)", "BACK": "Miguel (back-end)",
    "QA": "Carol (QA)", "DEVOPS": "Bruno (DevOps)", "DB": "Lívia (dados)"
}

def load_tasks():
    payload = json.loads(CATALOG.read_text(encoding="utf-8"))
    return payload["tarefas"]

def get_task(task_id, tasks):
    item = next((t for t in tasks if t["id"] == task_id.upper()), None)
    if item is None:
        raise ValueError(f"Desafio {task_id!r} não encontrado. Use 'listar'.")
    return item

def show_task(item):
    for title, key in (("Código", "id"), ("Área", "area"), ("Nível", "nivel"),
                       ("Título", "titulo"), ("Demanda", "demanda"),
                       ("Pergunta ao copiloto", "pergunta_copiloto"),
                       ("Critério de aceite", "criterio_aceite"),
                       ("Comando de apoio", "comando_apoio")):
        print(f"{title}: {item[key]}")
    print("Arquivos:", ", ".join(item["arquivos_de_pratica"]))
    print("Situação: desafio preparado; ainda não executado.")

def prepare_text(item, consent):
    person = ROLES[item["area_codigo"]]
    prompt = (
        f"Você está representando a Improve_ME, empresa fictícia. "
        f"Atue como {person}; Mariana é gestora e Rafael é revisor. "
        f"Eu sou estagiário recém-contratado. Atividade {item['id']} "
        f"(nível {item['nivel']}): {item['demanda']} "
        f"Minha pergunta: {item['pergunta_copiloto']} "
        "Responda como colega, dê contexto e até duas pistas graduais, "
        "não entregue a solução pronta. Pergunte minha hipótese antes de sugerir código. "
        "Não realize alterações, comandos ou publicações sem minha aprovação explícita. "
        "Peça testes e justificativa ao concluir."
    )
    header = [
        f"# Chamado de treinamento — {item['id']} | {item['titulo']}",
        "", "**Ambiente:** Improve_ME, empresa fictícia; estagiário acompanhado.",
        f"**Área/nível:** {item['area']} / {item['nivel']} ({item['faixa']}).",
        f"**Demanda:** {item['demanda']}",
        f"**Critério de aceite:** {item['criterio_aceite']}",
        f"**Arquivos:** {', '.join(item['arquivos_de_pratica'])}",
        "", "## Autorização do copiloto",
        ("Autorização afirmativa registrada apenas nesta sessão local."
         if consent else
         "Sem autorização para IA nesta sessão; usar o chamado manualmente."),
        "A autorização não permite acesso a segredos, produção, escrita ou publicação sem novo consentimento.",
        "", "## Pergunta inicial", item["pergunta_copiloto"],
        "", "## Prompt para colar no GitHub Copilot", 
        prompt if consent else "Não disponibilizado: participante não autorizou uso de copiloto.",
        "", "## Registro do estagiário",
        "- Hipótese inicial:",
        "- Colega consultado / pergunta:",
        "- Ação e justificativa:",
        "- Testes e evidências:",
        "- Limites / dúvidas:",
        "- Revisão de Rafael:",
        "", "## Publicação",
        "Este arquivo é local e não foi publicado no GitHub automaticamente. "
        "Revise antes de criar uma Issue ou PR. Não compartilhe dados reais."
    ]
    return "\n".join(header) + "\n"

def start(item, args):
    consent = args.autorizar_ia
    if not args.sem_ia and not consent:
        if not sys.stdin.isatty():
            print("IA não autorizada neste terminal. Use --autorizar-ia para consentimento explícito ou --sem-ia.", file=sys.stderr)
            return 2
        v = input("Autoriza o uso do copiloto para esta sessão fictícia (sem escrita automática)? [s/N] ").strip().lower()
        consent = v in ("s", "sim")
    outdir = Path(args.saida).expanduser() if args.saida else SESSIONS
    outdir.mkdir(parents=True, exist_ok=True)
    now = datetime.now().strftime("%Y%m%d_%H%M%S_%f")
    output = outdir / f"{item['id']}_{now}.md"
    output.write_text(prepare_text(item, consent), encoding="utf-8")
    print(f"Chamado local gerado: {output}")
    print(f"Copiloto: {'autorizado para orientação, NÃO para alterar arquivos automaticamente' if consent else 'não autorizado'}")
    print("Abra o arquivo, confira a tarefa e faça o trabalho em branch própria.")
    return 0

def main(argv=None):
    parser = argparse.ArgumentParser(description="Improve_ME: treinamento de estagiários em 5 áreas")
    cmds = parser.add_subparsers(dest="command", required=True)
    cmds.add_parser("areas", help="Mostrar as cinco áreas")
    ls = cmds.add_parser("listar", help="Listar os 50 desafios")
    ls.add_argument("--area", choices=list(ROLES), help="Filtrar pela área")
    detail = cmds.add_parser("ver", help="Ler um desafio")
    detail.add_argument("codigo")
    start_parser = cmds.add_parser("iniciar", help="Gerar chamado local de treinamento")
    start_parser.add_argument("codigo")
    opts = start_parser.add_mutually_exclusive_group()
    opts.add_argument("--autorizar-ia", action="store_true", help="Autorização explícita para mostrar prompt do copiloto nesta sessão")
    opts.add_argument("--sem-ia", action="store_true", help="Usar somente a tarefa, sem prompt de IA")
    start_parser.add_argument("--saida", help="Pasta de saída local")
    args = parser.parse_args(argv)
    tasks = load_tasks()
    if args.command == "areas":
        for code,name in [(x["area_codigo"],x["area"]) for x in tasks if x["nivel"] == 1]:
            print(f"{code:7} {name}: 10 desafios")
        return 0
    if args.command == "listar":
        for item in tasks:
            if not args.area or item["area_codigo"] == args.area:
                print(f"{item['id']:10} nível {item['nivel']:2} ({item['faixa']:13}) | {item['titulo']}")
        return 0
    try:
        item = get_task(args.codigo,tasks)
    except ValueError as e:
        print(e,file=sys.stderr)
        return 2
    if args.command == "ver":
        show_task(item)
        return 0
    return start(item,args)

if __name__ == "__main__":
    sys.exit(main())

"""Bancada de prática verificada e registro de sessões de teste (somente local).

O participante edita um único arquivo de treino. O servidor grava a edição em
pratica_local/<sessao>/, executa uma verificação fixa e registra data, hora e
resultado de cada tentativa. Nenhum texto do participante é executado como código.
"""
from __future__ import annotations
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'pratica_local'
LOCK = threading.RLock()
SESSION_RE = re.compile(r'^(LOCAL|P[0-9]{1,2})$')
EVENTS = {'hint', 'survey_pre', 'survey_post', 'consent', 'delivery', 'note'}
MAX_TEXT = 6000

TASKS = {
    'DEVOPS-03': {'template': ROOT / 'labs/devops/CI-001/ci.yml', 'file': 'ci.yml'},
    'DEVOPS-05': {'template': ROOT / 'labs/devops/INC-002/compose.yaml', 'file': 'compose.yaml'},
}
CI_LOG = """Run python -m unittest discover -s checks -v
ImportError: Start directory is not importable: 'checks'
Error: Process completed with exit code 1."""
CI_TREE = """improve_me/
├── app/
│   ├── __init__.py
│   └── service.py
├── docs/
├── tests/
│   ├── __init__.py
│   └── test_service.py
└── README.md"""
# Chave de resposta do questionário (não é enviada ao navegador).
ANSWERS = {'k1': 'b', 'k2': 'c', 'k3': 'a', 'k4': 'd'}


def now():
    return datetime.now(timezone.utc).isoformat(timespec='seconds')


def check_ids(session, task=None):
    if not isinstance(session, str) or not SESSION_RE.fullmatch(session):
        raise ValueError('Código de sessão inválido')
    if task is not None and task not in TASKS:
        raise ValueError('Esta missão não possui verificação automática')


def read_log(session):
    try:
        return json.loads((DATA / session / 'registro.json').read_text(encoding='utf-8'))
    except FileNotFoundError:
        return {'sessao': session, 'eventos': []}


def add_event(session, kind, task=None, **data):
    with LOCK:
        log = read_log(session)
        log['eventos'].append({'quando': now(), 'tipo': kind, 'missao': task, **data})
        folder = DATA / session
        folder.mkdir(parents=True, exist_ok=True)
        temp = folder / 'registro.tmp'
        temp.write_text(json.dumps(log, ensure_ascii=False, indent=2), encoding='utf-8')
        temp.replace(folder / 'registro.json')
        return log


def workfile(session, task):
    return DATA / session / task / TASKS[task]['file']


def start(session, task):
    """Cria o arquivo com a falha original e devolve o material de consulta."""
    check_ids(session, task)
    target = workfile(session, task)
    if not target.exists():
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(TASKS[task]['template'].read_text(encoding='utf-8'), encoding='utf-8', newline='\n')
        add_event(session, 'inicio', task)
    if task == 'DEVOPS-03':
        docs = [{'nome': 'Log da pipeline (falhou)', 'texto': CI_LOG}, {'nome': 'Pastas do projeto', 'texto': CI_TREE}]
    else:
        base = ROOT / 'incidents/INC-002'
        docs = [{'nome': 'Registro do incidente', 'texto': (base / 'incident.log').read_text(encoding='utf-8')},
                {'nome': 'Dockerfile', 'texto': (base / 'Dockerfile').read_text(encoding='utf-8')}]
    return {'arquivo': TASKS[task]['file'], 'conteudo': target.read_text(encoding='utf-8'), 'consulta': docs}


def verify_ci(content):
    commands = re.findall(r'(?m)^\s*(?:-\s*)?run:\s*(.+?)\s*$', content)
    if 'actions/checkout' not in content or 'setup-python' not in content:
        return False, 'O workflow perdeu etapas que já funcionavam. Restaure-as e mude só o necessário.'
    found = [re.fullmatch(r'python -m unittest discover -s ([A-Za-z0-9_./-]+)(?: -v)?', c) for c in commands]
    found = [m for m in found if m]
    if len(found) != 1:
        return False, 'Não encontrei um único comando no formato: python -m unittest discover -s PASTA -v'
    folder = found[0].group(1).rstrip('/')
    if folder.startswith('/') or '..' in folder:
        return False, 'Use uma pasta de dentro do projeto.'
    with tempfile.TemporaryDirectory() as tmp:
        project = Path(tmp)
        shutil.copytree(ROOT / 'app', project / 'app', ignore=shutil.ignore_patterns('__pycache__'))
        (project / 'docs').mkdir()
        (project / 'tests').mkdir()
        (project / 'tests/__init__.py').write_text('', encoding='utf-8')
        shutil.copy(ROOT / 'tests/test_service.py', project / 'tests/test_service.py')
        run = subprocess.run([sys.executable, '-m', 'unittest', 'discover', '-s', folder, '-v'],
                             cwd=project, capture_output=True, text=True, timeout=30, check=False)
    output = (run.stdout + run.stderr).strip()
    if run.returncode == 0 and 'Ran 3 tests' in output:
        return True, output
    last = [line for line in output.splitlines() if line.strip()][-1:] or ['Falha sem mensagem.']
    if 'Ran 0 tests' in output or 'NO TESTS RAN' in output:
        last = ['A pasta foi aberta, mas nenhum teste foi encontrado nela.']
    return False, f'$ python -m unittest discover -s {folder} -v\n{last[0]}'


def probe_service(port_name):
    """Executa a API do incidente em porta livre e consulta /health."""
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        port = s.getsockname()[1]
    env = {**os.environ, 'APP_PORT': str(port)}
    process = subprocess.Popen([sys.executable, str(ROOT / 'incidents/INC-002/service.py')], env=env,
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(50):
            try:
                with urllib.request.urlopen(f'http://127.0.0.1:{port}/health', timeout=2) as r:
                    return r.status, r.read().decode('utf-8')
            except (urllib.error.URLError, ConnectionError):
                time.sleep(.1)
        return 0, ''
    finally:
        process.terminate()
        process.wait(timeout=5)


def verify_compose(content):
    ports = re.findall(r'(?m)^\s*-\s*["\']?(\d{2,5}):(\d{2,5})["\']?\s*$', content)
    app = re.search(r'(?m)^\s*APP_PORT:\s*["\']?(\d{2,5})["\']?\s*$', content)
    if 'services:' not in content or 'build:' not in content:
        return False, 'O compose.yaml perdeu partes que já funcionavam. Restaure-as e mude só o necessário.'
    if len(ports) != 1 or not app:
        return False, 'Mantenha uma linha de portas no formato "PORTA:PORTA" e a variável APP_PORT.'
    host, inside = ports[0]
    head = '$ curl http://localhost:8000/health\n'
    if host != '8000':
        return False, head + f'Conexão recusada. O QA acessa a porta 8000 do computador, e ela não foi publicada (publicada: {host}).'
    if inside != app.group(1):
        return False, head + f'Conexão recusada. O pedido entrou pela porta 8000 do computador e foi levado à porta {inside} do contêiner. Ninguém respondeu lá.'
    status, body = probe_service(inside)
    if status != 200:
        return False, head + 'A API não iniciou nesta máquina. Avise o pesquisador.'
    return True, head + f'HTTP {status}\n{body}'


VERIFIERS = {'DEVOPS-03': verify_ci, 'DEVOPS-05': verify_compose}


def verify(session, task, content):
    check_ids(session, task)
    if not isinstance(content, str) or not content.strip() or len(content) > MAX_TEXT:
        raise ValueError('Conteúdo do arquivo inválido')
    start(session, task)
    content = content.replace('\r\n', '\n')
    workfile(session, task).write_text(content, encoding='utf-8', newline='\n')
    passed, output = VERIFIERS[task](content)
    code = hashlib.sha256(f'{session}|{task}|{content}'.encode()).hexdigest()[:8].upper() if passed else None
    log = add_event(session, 'verificacao', task, aprovado=passed, saida=output[-600:], codigo=code)
    attempts = sum(e['tipo'] == 'verificacao' and e['missao'] == task for e in log['eventos'])
    return {'aprovado': passed, 'saida': output, 'codigo': code, 'tentativas': attempts}


def record(session, kind, task, data):
    check_ids(session, task)
    if kind not in EVENTS:
        raise ValueError('Tipo de registro inválido')
    if not isinstance(data, dict) or len(json.dumps(data)) > 12000:
        raise ValueError('Registro inválido')
    if kind == 'consent' and (DATA / session).exists():
        archive = DATA / '_anteriores'
        archive.mkdir(exist_ok=True)
        shutil.move(str(DATA / session), str(archive / f"{session}-{datetime.now():%Y%m%d-%H%M%S-%f}"))
    add_event(session, kind, task, dados=data)
    return {'ok': True}


def sus_score(items):
    """Pontuação padrão do SUS: 0 a 100 (Brooke, 1996)."""
    if not isinstance(items, list) or len(items) != 10 or not all(isinstance(i, int) and 1 <= i <= 5 for i in items):
        return None
    return sum((v - 1) if n % 2 == 0 else (5 - v) for n, v in enumerate(items)) * 2.5


def seconds(a, b):
    return int((datetime.fromisoformat(b) - datetime.fromisoformat(a)).total_seconds())


def summary(session):
    check_ids(session)
    events = read_log(session)['eventos']
    result = {'sessao': session, 'missoes': {}}
    for task in TASKS:
        own = [e for e in events if e['missao'] == task]
        begin = next((e['quando'] for e in own if e['tipo'] == 'inicio'), None)
        checks = [e for e in own if e['tipo'] == 'verificacao']
        until = next((i for i, e in enumerate(checks) if e['aprovado']), None)
        ok = checks[until] if until is not None else None
        before = [e for e in own if e['tipo'] == 'hint' and (not ok or e['quando'] <= ok['quando'])]
        result['missoes'][task] = {
            'iniciada': bool(begin), 'concluida': bool(ok),
            'tentativas_ate_aprovar': until + 1 if ok else len(checks),
            'dicas': len({e['dados'].get('n') for e in before} - {3}),
            'usou_passo_a_passo': any(e['dados'].get('n') == 3 for e in before),
            'segundos': seconds(begin, ok['quando']) if ok and begin else None,
            'folha_entregue': any(e['tipo'] == 'delivery' for e in own)}
    for stage in ('pre', 'post'):
        item = next((e['dados'] for e in reversed(events) if e['tipo'] == 'survey_' + stage), None)
        if item:
            got = item.get('conhecimento', {})
            result['acertos_' + stage] = sum(got.get(k) == v for k, v in ANSWERS.items())
            result[stage] = item
    result['sus'] = sus_score(result.get('post', {}).get('sus'))
    return result

"""Servidor opcional LOCAL: jogo + delegação via GitHub + SMTP.
Não exponha publicamente sem autenticação real/OAuth e proteção contra abuso.
Uso: IMPROVE_DEMO_KEY=<chave> IMPROVE_GITHUB_TOKEN=<token> python integrations/server.py
"""
from __future__ import annotations
import hashlib
import hmac
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import smtplib
import ssl
from email.message import EmailMessage
import sys
import threading
import urllib.error
import urllib.request
from urllib.parse import parse_qs, urlsplit

sys.path.insert(0,str(Path(__file__).resolve().parent))
import practice

ROOT=Path(__file__).resolve().parents[1]
REPO='ded3v/Improve_ME'
LOG=ROOT/'integrations'/'.dispatch_log.json'
LOCK=threading.RLock()
TASK_RE=re.compile(r'^(FRONT|BACK|QA|DEVOPS|DB)-(0[1-9]|10)$')
EMAIL_RE=re.compile(r'^[^\s@]+@[^\s@]+\.[^\s@]+$')


def find_task(task_id):
    if not isinstance(task_id,str) or not TASK_RE.fullmatch(task_id):
        raise ValueError('Código de missão inválido')
    p=ROOT/'training'/'catalog.json'
    if not p.exists():
        raise RuntimeError('Catálogo oficial training/catalog.json não encontrado')
    tasks=json.loads(p.read_text(encoding='utf-8'))['tarefas']
    t=next((t for t in tasks if t['id']==task_id),None)
    if not t: raise ValueError('Missão não encontrada')
    return t


def make_issue(task):
    title=f"[TREINO {task['id']}] {task['titulo']}"
    files='\n'.join(f'- `{path}`' for path in task.get('arquivos_de_pratica',[]))
    body=(f"## Delegação de estágio — Improve_ME\n\n"
          f"**Empresa fictícia**; sem relação trabalhista ou serviços reais.\n"
          f"**Missão:** {task['id']} — {task['area']} (nível {task['nivel']}/10)\n\n"
          f"### Demanda\n{task['demanda']}\n\n"
          f"### Critérios de aceite\n{task['criterio_aceite']}\n\n"
          f"### Arquivos para prática\n{files}\n\n"
          f"### Registro do estagiário\n- Hipótese:\n- Interações:\n- Testes:\n- Decisão e evidências:\n\n"
          f"_Criada mediante autorização explícita no mini-game Improve_ME._")
    return {'title':title,'body':body}


def post_issue(task, token):
    req=urllib.request.Request(
       f'https://api.github.com/repos/{REPO}/issues',
       data=json.dumps(make_issue(task)).encode(),method='POST',
       headers={'Accept':'application/vnd.github+json','Authorization':'Bearer '+token,
                'X-GitHub-Api-Version':'2022-11-28','Content-Type':'application/json',
                'User-Agent':'Improve-ME-demo/1.0'})
    with urllib.request.urlopen(req,timeout=15) as resp:
        result=json.load(resp)
    return result['html_url']


def mail_notice(to_email,task,issue_url):
    host=os.environ.get('IMPROVE_SMTP_HOST','')
    sender=os.environ.get('IMPROVE_SMTP_FROM','')
    if not host or not sender: return False,'SMTP não configurado; use a preparação manual de e-mail.'
    msg=EmailMessage();msg['Subject']=f"Improve_ME · Sua missão {task['id']}";msg['From']=sender;msg['To']=to_email
    msg.set_content(f"Olá!\n\nVocê aceitou a missão {task['id']} ({task['area']}) na empresa fictícia Improve_ME.\n\n{task['demanda']}\n\nConfira a delegação registrada:\n{issue_url}\n\nEste envio é parte de uma simulação educacional; nenhuma empresa real foi representada.\n")
    port=int(os.environ.get('IMPROVE_SMTP_PORT','587'))
    user=os.environ.get('IMPROVE_SMTP_USERNAME','');password=os.environ.get('IMPROVE_SMTP_PASSWORD','')
    with smtplib.SMTP(host,port,timeout=12) as smtp:
        smtp.starttls(context=ssl.create_default_context())
        if user and password:smtp.login(user,password)
        smtp.send_message(msg)
    return True,'Notificação SMTP enviada.'


def digest_key(task_id,recipient):return hashlib.sha256((task_id+'\x00'+recipient.lower()).encode()).hexdigest()


def load_log():
    try:return json.loads(LOG.read_text(encoding='utf-8'))
    except(FileNotFoundError,json.JSONDecodeError):return {}


def persist_log(data):
    LOG.parent.mkdir(parents=True,exist_ok=True)
    temp=LOG.with_suffix('.tmp');temp.write_text(json.dumps(data,indent=2),encoding='utf-8');temp.replace(LOG)


def delegate(payload,github_token):
    if not isinstance(payload,dict):raise ValueError('Formato de pedido inválido')
    if payload.get('confirm') is not True:raise ValueError('Autorização explícita ausente')
    task=find_task(payload.get('task_id'))
    recipient=payload.get('recipient') or ''
    if not isinstance(recipient,str) or len(recipient)>254 or (recipient and not EMAIL_RE.fullmatch(recipient)):
        raise ValueError('Endereço de e-mail inválido')
    if not github_token:raise RuntimeError('IMPROVE_GITHUB_TOKEN não configurado; use o fluxo manual do jogo')
    key=digest_key(task['id'],recipient)
    with LOCK:
        history=load_log()
        if key in history:
            return {'message':'Delegação já criada anteriormente; nenhuma nova Issue foi publicada.','issue_url':history[key], 'email_sent':False}
        url=post_issue(task,github_token)
        history[key]=url;persist_log(history)
    msg=f'Issue criada com autorização: {url}'
    sent=False
    if recipient:
        try:sent,comment=mail_notice(recipient,task,url);msg+=' '+comment
        except Exception:msg+=' Issue criada, mas o envio do e-mail falhou. Verifique a configuração SMTP.'
    return {'message':msg,'issue_url':url,'email_sent':sent}


REMOTE=False # ligado por --remoto: aceita a sessão de teste por um link temporário
REMOTE_ORIGIN=re.compile(r'^https://[a-z0-9.-]+\.(devtunnels\.ms|trycloudflare\.com)$')

class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
    # Serve apenas os recursos do jogo, mesmo se a pasta estiver dentro do clone.
    PUBLIC_PATHS=frozenset({
        '/game/index.html','/game/styles.css','/game/app.js','/game/armor-art.mjs',
        '/game/progression.mjs','/game/mission-utils.mjs','/game/modes.mjs',
        '/game/lesson-guides.mjs','/game/reflections.mjs',
        '/game/practice-ui.mjs','/game/pesquisa.html','/game/pesquisa.mjs','/game/solutions.mjs','/game/journey.mjs','/game/assets/aponti-academy.png','/training/catalog.json'
    })
    def end_headers(self):
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('Cache-Control','no-store')
        super().end_headers()
    def guess_type(self,path):
        if str(path).endswith(('.js','.mjs')): return 'text/javascript; charset=utf-8'
        return super().guess_type(path)
    def serve_public(self,head=False):
        path=urlsplit(self.path).path
        if path in ('/','/game'):
            self.send_response(302)
            self.send_header('Location','/game/')
            self.end_headers()
            return
        if path=='/game/': path='/game/index.html'
        if path not in self.PUBLIC_PATHS or not (ROOT/path.lstrip('/')).resolve().is_relative_to(ROOT.resolve()):
            self.send_error(404,'Recurso nao encontrado')
            return
        self.path=path
        return super().do_HEAD() if head else super().do_GET()
    def do_GET(self):
        if urlsplit(self.path).path=='/api/status':
            return self.reply(200,{'server':'local','github_enabled':bool(os.environ.get('IMPROVE_GITHUB_TOKEN')),'smtp_enabled':bool(os.environ.get('IMPROVE_SMTP_HOST'))})
        if urlsplit(self.path).path in ('/api/practice','/api/session'):
            query=parse_qs(urlsplit(self.path).query)
            get=lambda k:(query.get(k) or [''])[0]
            try:
                if self.path.startswith('/api/practice'):return self.reply(200,practice.start(get('session'),get('task')))
                return self.reply(200,practice.summary(get('session')))
            except ValueError as e:return self.reply(400,{'message':str(e)})
        return self.serve_public()
    def do_HEAD(self):
        return self.serve_public(head=True)
    def do_POST(self):
        if self.path not in ('/api/delegations','/api/practice','/api/session'):return self.reply(404,{'message':'Rota não encontrada'})
        origin=self.headers.get('Origin','')
        port=self.server.server_address[1]
        if REMOTE and self.path=='/api/delegations':return self.reply(403,{'message':'Desativado na sessão remota'})
        if origin and origin not in (f'http://127.0.0.1:{port}',f'http://localhost:{port}') and not (REMOTE and REMOTE_ORIGIN.fullmatch(origin)):
            return self.reply(403,{'message':'Origem não autorizada'})
        if self.path!='/api/delegations':return self.local_record()
        expected=os.environ.get('IMPROVE_DEMO_KEY','')
        given=self.headers.get('X-Improve-Demo-Key','')
        if not expected or not hmac.compare_digest(expected,given):
            return self.reply(403,{'message':'Chave local ausente ou inválida'})
        try:
            n=int(self.headers.get('Content-Length',0))
            if n>4096 or n<=0:raise ValueError('Tamanho de pedido inválido')
            data=json.loads(self.rfile.read(n))
            result=delegate(data,os.environ.get('IMPROVE_GITHUB_TOKEN',''))
            return self.reply(200,result)
        except(ValueError,KeyError) as e:return self.reply(400,{'message':str(e)})
        except urllib.error.HTTPError as e:return self.reply(502,{'message':f'GitHub recusou a operação (HTTP {e.code}). Verifique permissões.'})
        except Exception as e:
            # Não vazar tokens nem mensagens sensíveis do serviço para o navegador.
            return self.reply(503,{'message': 'Delegação indisponível. Confirme a configuração local e tente a opção manual.'})
    def local_record(self):
        # Exigir JSON impede envio simples por formulário de outro site.
        if not self.headers.get('Content-Type','').startswith('application/json'):
            return self.reply(415,{'message':'Envie JSON'})
        try:
            n=int(self.headers.get('Content-Length',0))
            if n>20000 or n<=0:raise ValueError('Tamanho de pedido inválido')
            data=json.loads(self.rfile.read(n))
            if not isinstance(data,dict):raise ValueError('Formato de pedido inválido')
            if self.path=='/api/practice':
                return self.reply(200,practice.verify(data.get('session'),data.get('task'),data.get('content')))
            return self.reply(200,practice.record(data.get('session'),data.get('kind'),data.get('task'),data.get('data',{})))
        except ValueError as e:return self.reply(400,{'message':str(e)})
        except Exception:return self.reply(500,{'message':'Não foi possível verificar. Avise o pesquisador.'})
    def reply(self,code,payload):
        b=json.dumps(payload,ensure_ascii=False).encode('utf-8');self.send_response(code)
        self.send_header('Content-Type','application/json; charset=utf-8')
        self.send_header('Content-Length',str(len(b)))
        self.end_headers();self.wfile.write(b)

class LocalServer(ThreadingHTTPServer):
    # No Windows, reutilizar o endereço deixaria duas versões abertas na mesma porta.
    allow_reuse_address=os.name!='nt'

def open_server():
    for port in range(8768,8788):
        try:return LocalServer(('127.0.0.1',port),Handler)
        except OSError:continue
    raise SystemExit('Nenhuma porta livre. Feche as outras janelas do jogo e tente de novo.')

if __name__=='__main__':
    REMOTE='--remoto' in sys.argv
    server=open_server();base=f'http://127.0.0.1:{server.server_address[1]}/game/'
    print('IMPROVE_ME v4.5 - deixe esta janela aberta')
    print('Jogo:           '+base)
    print('Teste (P0, P1): '+base+'pesquisa.html')
    if REMOTE:
        port=server.server_address[1]
        print('\nMODO REMOTO LIGADO. Porta para encaminhar no VS Code: '+str(port))
        print('Encerre esta janela assim que a pessoa terminar.\n')
    if '--abrir' in sys.argv:
        import webbrowser
        threading.Timer(.8,webbrowser.open,[base+'pesquisa.html']).start()
    try:server.serve_forever()
    except KeyboardInterrupt:print('Servidor encerrado.')

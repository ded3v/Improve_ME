// Passo a passo completo de cada missão, para quem está começando.
// Campos: ideia em palavras simples, passos, código (opcional) e como conferir.
const R=String.raw,G={};
const S=(id,ideia,passos,codigo,confere)=>{G[id]={ideia,passos,codigo:codigo?codigo.replace(/^\n/,'').trimEnd():'',confere}};
export const solutionIds=()=>Object.keys(G);
export const solutionFor=id=>G[id]||null;

S('FRONT-01','Uma página é feita de blocos com nomes. Você vai abrir a página e descobrir o nome e a função de três blocos.',
['Abra a pasta labs/frontend e dê dois cliques em index.html. A página abre no navegador.','Clique com o botão direito sobre o título e escolha Inspecionar. Um painel mostra o código daquele pedaço.','Passe o mouse sobre as linhas do painel. O navegador destaca na página o bloco correspondente.','Encontre header (cabeçalho), ul com id tarefas (lista) e form com id nova-tarefa (formulário).','Anote a função de cada um.'],R`
header       -> apresenta o nome da empresa
ul#tarefas   -> mostra a lista de tarefas
form#nova-tarefa -> recebe o título de uma nova tarefa`,'Você consegue apontar os três blocos na tela e no código.');
S('FRONT-02','Semântica é usar a etiqueta certa para cada conteúdo. Isso ajuda leitores de tela e quem for manter a página.',
['Abra labs/frontend/index.html no VS Code.','Veja que a página já usa header, main, section e footer. São etiquetas com significado.','Compare com div, que não diz nada sobre o conteúdo.','Uma melhoria possível: dar um nome ao cabeçalho da lista de tarefas usando nav só se houver links. Como não há, preservar é a decisão correta.','Escreva a justificativa: a estrutura atual já descreve o conteúdo.'],null,'A página continua abrindo e o formulário continua adicionando tarefas.');
S('FRONT-03','CSS controla a aparência. Você vai dar mais respiro aos cartões mexendo em espaço, sem trocar tudo.',
['Abra index.html no navegador e tire uma captura de tela.','Abra labs/frontend/styles.css no VS Code.','Ache a linha que começa com section e troque-a pela linha abaixo.','Salve, volte ao navegador e aperte F5.','Tire outra captura e compare.'],R`
section { background:white; border-radius:12px; padding:1.5rem; line-height:1.6; box-shadow:0 2px 8px #0002; }`,'Os cartões ficam com mais espaço interno e o formulário continua funcionando.');
S('FRONT-04','Uma página responsiva se ajusta à tela. O sinal de problema é precisar arrastar para o lado no celular.',
['Abra index.html no navegador e aperte F12.','Clique no ícone de celular e tablet, no topo do painel.','Digite 375 na largura. Confira se aparece barra de rolagem horizontal.','Repita com 1280.','Abra styles.css e localize a regra form: flex-wrap: wrap é o que faz o botão descer quando falta espaço.','No Console do navegador, cole a linha abaixo nas duas larguras.'],R`
document.documentElement.scrollWidth <= window.innerWidth`,'O Console responde true em 375 e em 1280.');
S('FRONT-05','Validar é conferir o que a pessoa digitou antes de aceitar. Um título só com espaços não vale.',
['Abra index.html no navegador.','Clique em Adicionar com o campo vazio. Leia a mensagem.','Digite três espaços e clique de novo.','Digite Estudar CSS e clique. A lista ganha um item.','Abra app.js e ache o trecho abaixo. trim() tira os espaços das pontas e return interrompe o cadastro.'],R`
const title = input.value.trim();
if (!title) {
  message.textContent = "Informe um título antes de adicionar.";
  input.focus();
  return;
}`,'Vazio e espaços mostram aviso. O título válido aparece uma única vez.');
S('FRONT-06','DOM é a página vista pelo JavaScript. O código cria um item e o encaixa na lista sem recarregar.',
['Abra index.html e conte os itens da lista: há 1.','Adicione Tarefa A e depois Tarefa B.','Conte de novo: devem ser 3.','Em app.js, acompanhe a ordem do código abaixo: criar, escrever o texto, encaixar.','Repare que há só um addEventListener de submit. É por isso que nada duplica.'],R`
const li = document.createElement("li"); // cria o item
li.textContent = title;                  // escreve o texto com segurança
list.appendChild(li);                    // encaixa na lista`,'Dois envios aumentam a lista em exatamente dois itens.');
S('FRONT-07','Muita gente navega sem mouse. A página precisa funcionar só com o teclado.',
['Abra index.html e não use o mouse.','Aperte Tab até chegar ao campo Título. Deve aparecer um contorno amarelo.','Aperte Tab de novo: o contorno vai para o botão.','Aperte Enter com o campo vazio. O foco volta ao campo e surge o aviso.','Abra index.html e confirme que label for="titulo" aponta para o campo com id="titulo".','Melhoria: em index.html, ligue o aviso ao campo com a linha abaixo.'],R`
<input id="titulo" name="titulo" type="text" aria-describedby="mensagem" placeholder="Ex.: revisar interface">`,'Você consegue cadastrar uma tarefa inteira usando só Tab, letras e Enter.');
S('FRONT-08','Em vez de escrever as tarefas à mão, a página vai buscá-las em um arquivo de dados, como faria com uma API.',
['Em labs/frontend, crie o arquivo tarefas.json com a primeira parte abaixo.','Em app.js, cole a segunda parte antes da última linha, que é });','No terminal, na raiz do projeto, rode: python -m http.server 8001','Abra http://127.0.0.1:8001/labs/frontend/','Para testar o erro, renomeie tarefas.json e aperte F5.'],R`
{"items": [{"titulo": "Revisar interface"}, {"titulo": "Ajustar endpoint"}]}

// app.js
fetch("tarefas.json")
  .then(resposta => {
    if (!resposta.ok) throw new Error("HTTP " + resposta.status);
    return resposta.json();
  })
  .then(dados => {
    list.replaceChildren(...dados.items.map(tarefa => {
      const li = document.createElement("li");
      li.textContent = tarefa.titulo;
      return li;
    }));
  })
  .catch(() => { message.textContent = "Não foi possível carregar as tarefas."; });`,'Com o arquivo, aparecem duas tarefas. Sem ele, aparece a mensagem de erro.');
S('FRONT-09','Uma tela que busca dados tem mais de um estado: carregando, com itens, vazia e com erro.',
['Em app.js, cole a função abaixo antes da última linha, que é });','Logo depois dela, escreva mostrar("carregando") e aperte F5 no navegador.','Troque por mostrar("lista", []) e aperte F5.','Troque por mostrar("lista", ["Estudar"]) e aperte F5.','Troque por mostrar("erro") e aperte F5. Tire uma captura de cada estado.'],R`
function mostrar(estado, itens = []) {
  list.replaceChildren();
  const textos = { carregando: "Carregando…", erro: "Não foi possível carregar.", lista: itens.length ? "" : "Nenhuma tarefa ainda." };
  message.textContent = textos[estado];
  for (const texto of itens) {
    const li = document.createElement("li");
    li.textContent = texto;
    list.appendChild(li);
  }
}`,'Cada estado mostra só a própria mensagem, sem restos do anterior.');
S('FRONT-10','Refatorar é arrumar o código sem mudar o que ele faz. Você vai separar uma parte em uma função com nome.',
['Crie uma branch: git switch -c treino/front-10','Em app.js, cole a função abaixo logo depois da linha que começa com const message.','No envio do formulário, troque as três linhas que criam o li por: adicionarItem(title);','Teste: vazio, título válido, 375px e só com teclado.','Salve e registre: git add labs/frontend/app.js e git commit -m "refactor: separa criação de item"','Envie com git push -u origin treino/front-10 e abra o pull request explicando o motivo.'],R`
function adicionarItem(texto) {
  const li = document.createElement("li");
  li.textContent = texto;
  list.appendChild(li);
}`,'Tudo funciona como antes, e o código que cria itens está em um só lugar.');

S('BACK-01','Uma API é um programa que fica esperando pedidos. Você vai ligá-la, fazer um pedido e desligá-la.',
['Abra o terminal na raiz do projeto.','Rode o primeiro comando. O terminal fica parado: é a API esperando.','Abra http://127.0.0.1:8765/health no navegador.','Leia a resposta.','Volte ao terminal e aperte Ctrl+C para desligar.'],R`
python labs/backend/service.py

Resposta no navegador:
{"status": "ok", "environment": "treinamento"}`,'A resposta aparece com a API ligada e some quando você a desliga.');
S('BACK-02','A rota /health responde se o serviço está vivo. O código 200 quer dizer deu certo.',
['Ligue a API: python labs/backend/service.py','Em outro terminal, rode o comando abaixo. No Windows, use curl.exe.','Ache HTTP/1.0 200 OK (status), Content-Type (formato) e o corpo em JSON.','Abra service.py e encontre a linha if self.path == "/health".','Anote o limite: responder /health não garante que as outras rotas funcionem.'],R`
curl -i http://127.0.0.1:8765/health`,'Você localiza status, formato e corpo na resposta.');
S('BACK-03','GET serve para ler. A rota /tasks devolve a lista de tarefas sem mudar nada.',
['Ligue a API: python labs/backend/service.py','Abra http://127.0.0.1:8765/tasks no navegador.','Confira que a lista vem dentro de items e que cada tarefa tem id, titulo e status.','Em service.py, ache a variável TASKS e a rota /tasks.','Documente o contrato como abaixo.'],R`
GET /tasks -> 200
{"items": [{"id": 1, "titulo": "Conhecer a Improve_ME", "status": "a_fazer"}]}`,'A resposta real tem o mesmo formato que você documentou.');
S('BACK-04','Quando o endereço não existe, a API deve avisar com o código 404, e não fingir que deu certo.',
['Ligue a API: python labs/backend/service.py','Rode o comando abaixo em outro terminal. No Windows, use curl.exe.','Confira o status 404 e o corpo em JSON.','Em service.py, veja o else no fim de do_GET. É ele que responde.','Peça /health de novo para confirmar que as rotas válidas continuam em 200.'],R`
curl -i http://127.0.0.1:8765/nao-existe

HTTP/1.0 404 Not Found
{"error": "not_found"}`,'Rota errada devolve 404 e rota certa devolve 200.');
S('BACK-05','A API não pode confiar no que recebe. Sem título, ela deve recusar com o código 400.',
['Abra labs/backend/service.py.','Cole a primeira parte acima da linha class Handler.','Cole a segunda parte dentro da classe, logo acima de def respond, com o mesmo recuo.','Salve e, na raiz do projeto, rode o teste da terceira parte.','A primeira resposta deve ser None (recusado) e a segunda, Estudar.'],R`
def validar_titulo(dados):
    if not isinstance(dados, dict):
        return None
    titulo = dados.get("titulo")
    if not isinstance(titulo, str) or not titulo.strip():
        return None
    return titulo.strip()

# ---- dentro da classe Handler ----
    def do_POST(self):
        if self.path != "/tasks":
            return self.respond(404, {"error": "not_found"})
        try:
            tamanho = int(self.headers.get("Content-Length", 0))
            dados = json.loads(self.rfile.read(tamanho))
        except ValueError:
            return self.respond(400, {"error": "json_invalido"})
        titulo = validar_titulo(dados)
        if titulo is None:
            return self.respond(400, {"error": "titulo_obrigatorio"})
        return self.respond(200, {"titulo": titulo})

# ---- teste no terminal ----
python -c "from labs.backend.service import validar_titulo as v; print(v({'titulo': '  '}), v({'titulo': 'Estudar'}))"`,'O terminal mostra: None Estudar');
S('BACK-06','POST serve para criar. Quando dá certo, a API responde 201 e devolve o que criou.',
['Conclua antes o BACK-05.','Em service.py, troque a última linha de do_POST pela primeira parte abaixo.','Crie o arquivo testar_post.py na raiz com a segunda parte.','Ligue a API em um terminal e rode python testar_post.py em outro.','Abra /tasks no navegador: a nova tarefa está lá. Ao reiniciar a API ela some, porque fica só na memória.'],R`
        nova = {"id": max((t["id"] for t in TASKS), default=0) + 1, "titulo": titulo, "status": "a_fazer"}
        TASKS.append(nova)
        return self.respond(201, nova)

# ---- testar_post.py ----
import json, urllib.request
pedido = urllib.request.Request("http://127.0.0.1:8765/tasks",
    data=json.dumps({"titulo": "Estudar"}).encode(), headers={"Content-Type": "application/json"})
with urllib.request.urlopen(pedido) as resposta:
    print(resposta.status, resposta.read().decode())`,'O terminal mostra 201 e a tarefa criada com id 2.');
S('BACK-07','Paginar é entregar a lista em pedaços, como páginas de um livro.',
['Em service.py, junte a primeira linha abaixo aos imports.','Cole a função paginar acima da classe.','Em do_GET, troque o trecho do /tasks pela última parte.','Ligue a API e abra /tasks?page=1&limit=1','Teste também /tasks?page=0 e /tasks?limit=abc. As duas devem dar 400.'],R`
from urllib.parse import parse_qs, urlsplit

def paginar(consulta):
    parametros = parse_qs(consulta)
    try:
        pagina = int(parametros.get("page", ["1"])[0])
        limite = int(parametros.get("limit", ["10"])[0])
    except ValueError:
        return None
    if pagina < 1 or not 1 <= limite <= 50:
        return None
    inicio = (pagina - 1) * limite
    return sorted(TASKS, key=lambda t: t["id"])[inicio:inicio + limite]

# ---- em do_GET, no lugar do trecho de /tasks ----
        elif urlsplit(self.path).path == "/tasks":
            itens = paginar(urlsplit(self.path).query)
            if itens is None:
                self.respond(400, {"error": "paginacao_invalida"})
            else:
                self.respond(200, {"items": itens})`,'page=1&limit=1 devolve uma tarefa. Valores inválidos devolvem 400.');
S('BACK-08','Log é o diário do programa. Ele ajuda a investigar, mas não pode guardar dados pessoais.',
['Em service.py, junte a primeira parte aos imports.','Cole a segunda parte dentro da classe Handler. Ela desliga o log padrão, que mostra o endereço completo.','No começo de def respond, cole a terceira parte.','Ligue a API e abra /health e /nao-existe?senha=123','Confira no terminal que a senha não apareceu.'],R`
import logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")

# ---- dentro da classe Handler ----
    def log_message(self, *args):
        pass

# ---- primeira linha de respond ----
        logging.info("%s %s -> %s", self.command, self.path.split("?")[0], code)`,'O terminal mostra GET /health -> 200 e GET /nao-existe -> 404, sem a senha.');
S('BACK-09','A regra do negócio não deve ficar misturada com a parte de rede. Separada, ela pode ser testada sozinha.',
['Conclua antes o BACK-05.','Crie labs/backend/regras.py e mova para lá a função validar_titulo.','Em service.py, apague a função e escreva: from regras import validar_titulo','Crie labs/qa/test_regras.py com o código abaixo.','Rode: python -m unittest discover -s labs/qa -v','Ligue a API e confirme que as rotas respondem como antes.'],R`
import unittest
from labs.backend.regras import validar_titulo

class RegrasTest(unittest.TestCase):
    def test_aceita_titulo_e_tira_espacos(self):
        self.assertEqual(validar_titulo({"titulo": " Estudar "}), "Estudar")

    def test_recusa_vazio_ausente_e_tipo_errado(self):
        for dados in ({"titulo": "  "}, {}, {"titulo": 5}, []):
            self.assertIsNone(validar_titulo(dados))`,'Os testes novos passam sem ligar a API.');
S('BACK-10','Um serviço robusto não quebra em silêncio e pode ser configurado sem mexer no código.',
['Em service.py, junte import os e import logging aos imports.','Troque o nome de do_GET para tratar_get e cole a primeira parte dentro da classe.','No fim do arquivo, troque a última linha pela segunda parte.','Rode com outra porta. PowerShell: $env:PORT="9000"; python labs/backend/service.py. Bash: PORT=9000 python labs/backend/service.py','Abra http://127.0.0.1:9000/health','Para simular uma falha, escreva raise RuntimeError("teste") na primeira linha de tratar_get, confira o 500 e apague.'],R`
    def do_GET(self):
        try:
            self.tratar_get()
        except Exception:
            logging.exception("Erro inesperado")
            self.respond(500, {"error": "erro_interno"})

# ---- última linha do arquivo ----
    porta = int(os.environ.get("PORT", "8765"))
    ThreadingHTTPServer(("127.0.0.1", porta), Handler).serve_forever()`,'A API responde na porta escolhida, e a falha simulada devolve 500 sem mostrar detalhes ao cliente.');

S('QA-01','Teste automatizado é um programa que confere outro programa. Você vai rodar os que já existem.',
['Abra o terminal na raiz do projeto.','Rode o comando abaixo.','Conte as linhas que terminam com ok: são duas.','Leia o final: Ran 2 tests e OK.','Se aparecesse FAIL, o programa respondeu errado. Se aparecesse ERROR, o teste nem conseguiu rodar.'],R`
python -m unittest discover -s labs/qa -p "test_*.py" -v`,'O final mostra Ran 2 tests e OK.');
S('QA-02','Teste positivo confere se o programa acerta quando recebe algo válido.',
['Abra labs/qa/test_training.py.','Cole o código abaixo dentro da classe, depois do último teste, com o mesmo recuo.','Salve e rode: python -m unittest discover -s labs/qa -v','Procure o nome do teste novo na saída.'],R`
    def test_servico_fica_saudavel(self):
        self.assertTrue(health_status("portal")["healthy"])`,'A saída passa a mostrar Ran 3 tests e OK.');
S('QA-03','Teste negativo confere se o programa recusa o que é inválido.',
['Abra app/service.py e leia a regra: nome vazio gera ValueError.','Em labs/qa/test_training.py, cole o código abaixo dentro da classe.','Rode: python -m unittest discover -s labs/qa -v','Confirme que os testes antigos continuam passando.'],R`
    def test_recusa_nome_vazio(self):
        with self.assertRaises(ValueError):
            health_status("")`,'O teste novo passa, o que prova que o nome vazio foi recusado.');
S('QA-04','Os erros moram nas fronteiras: o menor valor aceito e o primeiro recusado.',
['Monte a tabela que está no começo do código abaixo.','Cole os dois testes dentro da classe em labs/qa/test_training.py.','Rode: python -m unittest discover -s labs/qa -v','Anote a lacuna: a regra não define tamanho máximo.'],R`
# entrada  | esperado   | motivo
# "a"      | aceita     | menor nome válido
# "   "    | ValueError | só espaços equivale a vazio
    def test_menor_nome_valido(self):
        self.assertEqual(health_status("a")["service"], "a")

    def test_recusa_so_espacos(self):
        with self.assertRaises(ValueError):
            health_status("   ")`,'Os dois casos passam e a tabela explica por que foram escolhidos.');
S('QA-05','Fixture é a preparação comum dos testes. Ela evita repetir a mesma linha em todos.',
['Crie labs/qa/test_fixture.py com o código abaixo.','setUp roda sozinho antes de cada teste.','Rode: python -m unittest discover -s labs/qa -v','Rode só um deles: python -m unittest labs.qa.test_fixture.FixtureTest.test_status'],R`
import unittest
from app.service import health_status

class FixtureTest(unittest.TestCase):
    def setUp(self):
        self.resposta = health_status("portal")

    def test_status(self):
        self.assertEqual(self.resposta["status"], "ok")

    def test_mudanca_nao_vaza_para_outro_teste(self):
        self.resposta["status"] = "alterado"
        self.assertEqual(health_status("portal")["status"], "ok")`,'Os testes passam juntos e separados.');
S('QA-06','Mock é um dublê. Ele finge ser uma parte do sistema, para testar sem depender dela.',
['Crie labs/qa/test_mock.py com o código abaixo.','A função aviso depende de uma consulta. No teste, a consulta é um Mock que responde o que você mandar.','Rode: python -m unittest discover -s labs/qa -v','Anote o limite: o dublê não prova que o serviço real responde assim.'],R`
import unittest
from unittest.mock import Mock

def aviso(consultar):
    return "no ar" if consultar()["status"] == "ok" else "fora do ar"

class MockTest(unittest.TestCase):
    def test_servico_no_ar(self):
        consultar = Mock(return_value={"status": "ok"})
        self.assertEqual(aviso(consultar), "no ar")
        consultar.assert_called_once_with()

    def test_servico_fora_do_ar(self):
        self.assertEqual(aviso(Mock(return_value={"status": "erro"})), "fora do ar")`,'Os dois testes passam sem ligar nenhum serviço.');
S('QA-07','Aqui o teste liga a API de verdade, faz pedidos e desliga no final.',
['Crie labs/qa/test_api.py com o código abaixo.','A porta 0 pede ao computador uma porta livre qualquer.','Rode: python -m unittest discover -s labs/qa -v','Confira os dois casos: rota que existe e rota que não existe.'],R`
import json, threading, unittest, urllib.error, urllib.request
from http.server import ThreadingHTTPServer
from labs.backend.service import Handler

class ApiTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.servidor = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        threading.Thread(target=cls.servidor.serve_forever, daemon=True).start()
        cls.url = f"http://127.0.0.1:{cls.servidor.server_address[1]}"

    @classmethod
    def tearDownClass(cls):
        cls.servidor.shutdown()
        cls.servidor.server_close()

    def test_health(self):
        with urllib.request.urlopen(self.url + "/health") as resposta:
            self.assertEqual(resposta.status, 200)
            self.assertEqual(json.loads(resposta.read())["status"], "ok")

    def test_rota_inexistente(self):
        with self.assertRaises(urllib.error.HTTPError) as erro:
            urllib.request.urlopen(self.url + "/nao-existe")
        self.assertEqual(erro.exception.code, 404)
        erro.exception.close()`,'Os dois testes passam e o servidor é encerrado sozinho.');
S('QA-08','Regressão é um defeito que volta. Primeiro mostre o teste falhando, depois corrija e mostre passando.',
['Crie uma branch: git switch -c treino/qa-08','Em app/service.py, provoque o defeito: troque if not name.strip(): por if not name:','Rode: python -m unittest discover -s tests -v. O teste test_rejects_empty_name falha. Guarde a saída (vermelho).','Desfaça a troca, deixando a linha como abaixo.','Rode de novo e guarde a saída (verde).'],R`
    if not name.strip():`,'Você tem duas saídas: uma com FAILED e outra com OK, e a única diferença é essa linha.');
S('QA-09','Cobertura mostra por onde os testes passaram. O importante é achar o caminho arriscado sem teste.',
['Abra app/service.py e liste os caminhos: nome padrão, nome escolhido e nome vazio.','Abra labs/qa/test_training.py e veja quais estão testados ali.','Preencha a tabela abaixo.','Escolha a lacuna de maior risco. Aqui é o nome vazio, resolvido no QA-03.'],R`
caminho          | teste em labs/qa               | lacuna
nome padrão      | test_default_is_healthy        | não
nome escolhido   | test_custom_service_name       | não
nome vazio       | nenhum                         | sim, prioridade alta`,'A tabela liga cada caminho a um teste ou a uma lacuna.');
S('QA-10','Estratégia de qualidade é combinar antes o que testar, quando e o que fazer se falhar.',
['Copie o modelo abaixo para um arquivo plano_qa.md.','Troque os exemplos pelos riscos que você encontrou.','Rode cada comando para confirmar que funciona.','Peça que outra pessoa siga o plano sem a sua ajuda.'],R`
Risco: aceitar dado inválido    -> teste unitário  -> a cada mudança
Risco: API responder errado     -> teste de API    -> a cada pull request
Risco: deploy sem acesso        -> teste de fumaça -> depois do deploy

Comandos: python -m unittest discover -s tests -v
          python -m unittest discover -s labs/qa -v
Regra: com teste falhando, o pull request não é aceito.`,'Outra pessoa consegue executar o plano só lendo o arquivo.');

S('DEVOPS-01','Antes de mexer em um projeto, vale saber onde fica cada coisa.',
['Abra a pasta do projeto no VS Code.','Abra README.md e leia os comandos principais.','Abra as pastas app, tests, labs, incidents e .github/workflows.','Escreva o mapa como abaixo.'],R`
app/                -> código do serviço
tests/              -> conferência automática
labs/               -> lugar de treino
incidents/          -> casos com defeito para investigar
.github/workflows/  -> robôs que testam a cada envio

Fluxo: branch -> mudança -> testes -> pull request -> revisão`,'Você consegue dizer onde fica o código, os testes e a automação.');
S('DEVOPS-02','Todo comando termina com um número. Zero quer dizer que deu certo.',
['Na raiz do projeto, rode o primeiro comando.','Logo em seguida, veja o código de saída com o segundo.','Faça o mesmo com training/tests.','Anote quantos testes rodaram e o código de cada execução.'],R`
python -m unittest discover -s tests -v

echo $LASTEXITCODE     (PowerShell)
echo $?                (Bash)`,'As duas suítes terminam com OK e código 0. No PowerShell, use $LASTEXITCODE, não $?.');
S('DEVOPS-03','A automação de testes é um robô que confere o programa a cada mudança. Ele recebeu a ordem de procurar os testes em uma pasta, mas não a encontrou.',
['Leia o log da pipeline. A linha importante é: Start directory is not importable: \'checks\'. Ela diz que a pasta checks não abre.','Olhe a lista de pastas do projeto. Não existe checks. Existe tests, com o arquivo test_service.py dentro.','Conclusão: o robô está procurando no lugar errado.','No arquivo editável, vá até a última linha, que começa com run:','Apague a palavra checks e escreva tests. Não mexa em mais nada.','Clique em VERIFICAR SOLUÇÃO.'],R`
Antes:   run: python -m unittest discover -s checks -v
Depois:  run: python -m unittest discover -s tests -v`,'Aparece APROVADA e os três testes terminam com ok.');
S('DEVOPS-04','Dockerfile é uma receita: diz como montar a caixa em que o programa vai rodar.',
['Abra incidents/INC-002/Dockerfile e leia linha por linha com a tabela abaixo.','Com o Docker aberto, rode o comando build na raiz do projeto.','Rode o comando run.','Abra http://localhost:8000/health no navegador.','Encerre com Ctrl+C. Se não tiver Docker, registre isso e entregue só a explicação.'],R`
FROM     -> ponto de partida (Python pronto)
WORKDIR  -> pasta de trabalho
COPY     -> coloca o programa na caixa
ENV      -> configurações, como a porta 8080
EXPOSE   -> informa a porta de dentro
USER     -> usa um usuário sem poderes de administrador
CMD      -> comando que liga o programa

docker build -t improve-me-lab ./incidents/INC-002
docker run --rm -p 8000:8080 improve-me-lab`,'O navegador mostra status ok pela porta 8000.');
S('DEVOPS-05','Um contêiner é uma caixa com o programa dentro. Portas são como números de sala. Quem chega à porta do computador precisa ser levado à sala certa dentro da caixa.',
['Leia o registro do incidente. A linha listening on 0.0.0.0:8080 diz que a API atende na sala 8080.','A linha do QA mostra que ele chama a porta 8000 do computador e recebe conexão recusada.','No arquivo editável, ache "8000:8000". O primeiro número é a porta do computador. O segundo é a sala dentro da caixa.','Conclusão: quem chega é levado à sala 8000, mas a API está na 8080.','Troque só o segundo número, de 8000 para 8080. Não mexa em mais nada.','Clique em VERIFICAR SOLUÇÃO.'],R`
Antes:   - "8000:8000"
Depois:  - "8000:8080"`,'Aparece APROVADA com HTTP 200 e status ok.');
S('DEVOPS-06','Healthcheck é um exame de rotina: de tempos em tempos o Docker pergunta se o serviço está bem.',
['Abra incidents/INC-002/compose.yaml.','Cole o bloco abaixo no fim, alinhado com ports.','Suba com: docker compose -f incidents/INC-002/compose.yaml up -d --build','Espere uns 20 segundos e rode: docker compose -f incidents/INC-002/compose.yaml ps','Encerre com: docker compose -f incidents/INC-002/compose.yaml down'],R`
    healthcheck:
      test: ["CMD", "python", "-c", "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8080/health', timeout=2)"]
      interval: 10s
      timeout: 3s
      retries: 3`,'A coluna STATUS mostra healthy.');
S('DEVOPS-07','Configuração que muda de um computador para outro fica fora do código, em variáveis.',
['Em incidents/INC-002/compose.yaml, troque a linha da porta pela primeira linha abaixo.','Crie incidents/INC-002/.env.example com a segunda parte.','Rode: docker compose -f incidents/INC-002/compose.yaml config','Confira que aparece a porta 8000, que é o valor padrão.','Nunca envie o arquivo .env verdadeiro para o GitHub. Ele já está no .gitignore.'],R`
      - "${'$'}{PORTA_LOCAL:-8000}:8080"

# .env.example (sem segredos)
PORTA_LOCAL=8000`,'Sem definir nada, a porta é 8000. Com PORTA_LOCAL=9000, passa a ser 9000.');
S('DEVOPS-08','Ler um log é montar a história na ordem dos horários, separando fato de suposição.',
['Abra incidents/INC-002/incident.log.','Copie os horários e escreva o que aconteceu em cada um.','Marque o que é sintoma e o que é hipótese.','Escreva qual teste confirmaria a hipótese.'],R`
18:20:10  a nova versão foi instalada
18:20:11  a API ligou e atende na porta 8080
18:20:14  o QA tentou a porta 8000 e a conexão foi recusada  (sintoma)
18:20:17  o contêiner segue ativo, sem erro no programa

Hipótese: a porta do computador não leva à porta 8080.
Teste: conferir ports no compose.yaml e pedir /health.`,'Cada linha da história tem um horário do log, e a hipótese está separada dos fatos.');
S('DEVOPS-09','Pipeline é a fila de conferências automáticas. Você vai acrescentar mais uma.',
['Crie uma branch: git switch -c treino/devops-09','Abra .github/workflows/ci.yml.','Cole o bloco abaixo no fim, alinhado com o último - name.','Rode o mesmo comando no seu computador antes de enviar.','Faça commit, git push -u origin treino/devops-09 e abra o pull request.','Na aba Actions, confira o resultado.'],R`
      - name: Conferir laboratório de QA
        run: python -m unittest discover -s labs/qa -v`,'A execução no GitHub mostra as duas etapas em verde e a permissão continua contents: read.');
S('DEVOPS-10','Runbook é o manual de emergência: o que fazer, em que ordem, quando algo cai.',
['Copie o modelo abaixo para runbook.md.','Complete com o nome de quem faz cada passo.','Leia cada passo e pergunte: dá para voltar atrás?','Teste a volta em uma cópia do projeto, nunca em um sistema em uso.'],R`
Quando usar: /health falha 3 vezes seguidas ou logo após um deploy.
1. Guardar os logs: docker compose logs > logs.txt
2. Conferir versão e portas: docker compose ps
3. Voltar à versão anterior que funcionava: git switch --detach <commit>
4. Subir de novo: docker compose up -d --build
5. Conferir: /health responde 200
6. Avisar a equipe e registrar a causa.`,'Outra pessoa entende quando agir e como confirmar que voltou ao normal.');

const abre=R`
import sqlite3
from shutil import copy2
copy2("labs/database/demo.db", "labs/database/demo_treino.db")
db = sqlite3.connect("labs/database/demo_treino.db")
db.execute("PRAGMA foreign_keys = ON")
`;
const prep=['Na raiz do projeto, rode uma vez: python labs/database/seed.py','Crie um arquivo treino.py na raiz com o código abaixo. Ele trabalha em uma cópia do banco.','Rode: python treino.py'];
S('DB-01','Um banco guarda dados em tabelas, como planilhas ligadas entre si.',
[...prep,'Leia as colunas de cada tabela.','Observe equipe_id em tarefas: ele aponta para o id de equipes.'],abre+R`
for tabela in ("equipes", "tarefas"):
    print(tabela, [coluna[1] for coluna in db.execute(f"PRAGMA table_info({tabela})")])
print(db.execute("PRAGMA foreign_key_list(tarefas)").fetchall())
db.close()`,'Aparecem as colunas e a ligação de tarefas.equipe_id com equipes.id.');
S('DB-02','SELECT pergunta algo ao banco. ORDER BY define a ordem da resposta.',
[...prep,'Compare o resultado com os dados de seed.py.'],abre+R`
for linha in db.execute("SELECT id, titulo, status, prioridade FROM tarefas ORDER BY id"):
    print(linha)
db.close()`,'Aparecem três tarefas, na ordem 1, 2 e 3.');
S('DB-03','WHERE filtra. Com AND, a linha precisa cumprir as duas condições.',
[...prep,'Confira à mão: qual tarefa tem prioridade até 2 e não está concluída?'],abre+R`
print(db.execute("""SELECT id, titulo FROM tarefas
                    WHERE prioridade <= 2 AND status <> 'concluido'
                    ORDER BY id""").fetchall())
db.close()`,'Aparece só a tarefa 2, Ajustar endpoint.');
S('DB-04','Ao inserir, os dados vão separados do comando. Assim ninguém consegue injetar um comando no meio.',
[...prep,'Repare nos quatro sinais de interrogação: são os lugares dos valores.'],abre+R`
db.execute("INSERT INTO tarefas (equipe_id, titulo, status, prioridade) VALUES (?, ?, ?, ?)",
           (1, "Estudar SQL", "a_fazer", 3))
db.commit()
print(db.execute("SELECT id, titulo FROM tarefas WHERE titulo = ?", ("Estudar SQL",)).fetchall())
db.close()`,'A tarefa Estudar SQL aparece com id 4.');
S('DB-05','O banco tem regras próprias e recusa dados que as quebram.',
[...prep,'O primeiro caso não tem título. O segundo aponta para uma equipe que não existe.'],abre+R`
antes = db.execute("SELECT count(*) FROM tarefas").fetchone()[0]
for equipe, titulo in ((1, None), (999, "Equipe inexistente")):
    try:
        db.execute("INSERT INTO tarefas (equipe_id, titulo) VALUES (?, ?)", (equipe, titulo))
    except sqlite3.IntegrityError as erro:
        print("Recusado:", erro)
        db.rollback()
depois = db.execute("SELECT count(*) FROM tarefas").fetchone()[0]
print(antes, depois)
db.close()`,'Aparecem duas recusas e a contagem continua 3 e 3.');
S('DB-06','JOIN junta duas tabelas pelo que elas têm em comum.',
[...prep,'Leia a ligação: o id da equipe é igual ao equipe_id da tarefa.','Conte as linhas: três tarefas, três linhas.'],abre+R`
for linha in db.execute("""SELECT e.nome, t.titulo FROM tarefas t
                           JOIN equipes e ON e.id = t.equipe_id
                           ORDER BY e.nome, t.titulo"""):
    print(linha)
db.close()`,'Aparecem três linhas, cada tarefa com sua equipe, sem repetição.');
S('DB-07','Transação é tudo ou nada. Se um passo falha, o banco desfaz os anteriores.',
[...prep,'O primeiro comando é válido e o segundo é errado de propósito.'],abre+R`
try:
    db.execute("UPDATE tarefas SET status = 'concluido' WHERE id = 1")
    db.execute("INSERT INTO tarefas (equipe_id, titulo) VALUES (999, 'Erro proposital')")
    db.commit()
except sqlite3.IntegrityError as erro:
    db.rollback()
    print("Desfeito:", erro)
print(db.execute("SELECT status FROM tarefas WHERE id = 1").fetchone())
db.close()`,'A tarefa 1 continua a_fazer, porque a primeira mudança também foi desfeita.');
S('DB-08','Migração muda a estrutura do banco. Ela precisa poder rodar duas vezes sem quebrar.',
[...prep,'Veja que o código pergunta antes se a coluna já existe.','Para voltar atrás, use a cópia feita antes da mudança.'],abre+R`
def migrar():
    colunas = [c[1] for c in db.execute("PRAGMA table_info(tarefas)")]
    if "observacao" in colunas:
        return "já aplicada"
    db.execute("ALTER TABLE tarefas ADD COLUMN observacao TEXT")
    db.commit()
    return "aplicada"
print(migrar(), migrar())
print(db.execute("SELECT count(*) FROM tarefas").fetchone())
db.close()`,'Aparece aplicada e depois já aplicada, e as três tarefas continuam lá.');
S('DB-09','Índice é como o índice de um livro: evita folhear tudo para achar uma página.',
[...prep,'SEARCH USING INDEX quer dizer que usou o índice. SCAN quer dizer que leu tudo.','Com três linhas o tempo não muda. O ganho aparece em bases grandes.'],abre+R`
consulta = "EXPLAIN QUERY PLAN SELECT * FROM tarefas WHERE equipe_id = 1 AND status = 'a_fazer'"
print("com índice:", db.execute(consulta).fetchone()[3])
db.execute("DROP INDEX idx_tarefas_equipe_status")
db.commit()
db.close()
db = sqlite3.connect("labs/database/demo_treino.db")
print("sem índice:", db.execute(consulta).fetchone()[3])
db.close()`,'O primeiro plano mostra SEARCH e o segundo mostra SCAN.');
S('DB-10','Backup só vale quando você prova que consegue restaurar.',
[...prep,'O código copia o banco para outro arquivo e confere a cópia.'],abre+R`
copia = sqlite3.connect("labs/database/backup_treino.db")
db.backup(copia)
print(copia.execute("PRAGMA integrity_check").fetchone())
print(db.execute("SELECT count(*) FROM tarefas").fetchone(), copia.execute("SELECT count(*) FROM tarefas").fetchone())
copia.close()
db.close()`,'Aparece ok e as duas contagens são iguais.');

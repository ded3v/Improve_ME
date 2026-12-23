# Improve_ME — 50 perguntas para o copiloto (5 áreas × 10 níveis)

**Escopo:** banco de atividades **preparadas**, não 50 exercícios concluídos. Cada uma pode ser selecionada separadamente. Os cenários CI-001 e INC-002 foram executados em demonstrações anteriores; as perguntas abaixo são roteiros de continuidade.

**Papel:** você é um **estagiário recém-contratado**, autorizado a conhecer setores e ajudar em demandas de baixo risco, acompanhado por colegas. A empresa e os personagens são fictícios. Não executar comandos perigosos ou compartilhar dados reais.

**Copiloto:** para encenar a empresa com IA generativa, use GitHub Copilot (ou equivalente) **somente após consentimento explícito do participante**, verificando permissões antes de permitir alterações. Um catálogo ou CLI sem Copilot não simula diálogo generativo. Leia [guia de consentimento e uso](GUIA_COPILOTO.md).

**Níveis:** 1–3 inicial; 4–7 intermediário; 8–10 avançado. Nível indica progressão sugerida, não dificuldade empiricamente validada. Desafios altos podem requerer apoio do orientador.

**Treino individual:** `python -m training.cli listar`; `python -m training.cli iniciar FRONT-01`. O seletor gera um chamado local, sem criar automaticamente Issue ou chamar APIs. Você pode abrir a Issue manualmente após revisar o texto.

## Front-end — 10 perguntas

### FRONT-01 · Nível 1 (Inicial) — Localizar elementos da página

**Situação empresarial:** Reconhecer cabeçalho, conteúdo e botões no HTML existente.

**Pergunta que o estagiário faz ao copiloto:** “Sou estagiário de front-end. Como identifico a função de cada elemento da página sem alterar nada antes de entender a interface?”

**Onde praticar:** `index.html`.

**Como saber que terminou:** Apontar três elementos e explicar suas funções; registrar inspeção no Issue.

**Apoio:** Abrir labs/frontend/index.html no navegador; conferir HTML, CSS e JavaScript; capturar evidência antes/depois.

### FRONT-02 · Nível 2 (Inicial) — Revisar semântica do HTML

**Situação empresarial:** A página já usa marcação semântica. Verifique se cada escolha faz sentido e proponha uma melhoria justificada.

**Pergunta que o estagiário faz ao copiloto:** “Quais elementos HTML semânticos devo revisar nesta página e como confirmo que preservei a estrutura?”

**Onde praticar:** `index.html`.

**Como saber que terminou:** HTML válido, navegação preservada e descrição das mudanças.

**Apoio:** Abrir labs/frontend/index.html no navegador; conferir HTML, CSS e JavaScript; capturar evidência antes/depois.

### FRONT-03 · Nível 3 (Inicial) — Aplicar estilos básicos

**Situação empresarial:** Melhorar legibilidade e espaçamento de cartões.

**Pergunta que o estagiário faz ao copiloto:** “Como definir estilos legíveis para os cartões sem causar mudanças inesperadas no restante da página?”

**Onde praticar:** `styles.css`.

**Como saber que terminou:** Captura antes/depois em navegador e CSS sem regras conflitantes.

**Apoio:** Abrir labs/frontend/index.html no navegador; conferir HTML, CSS e JavaScript; capturar evidência antes/depois.

### FRONT-04 · Nível 4 (Intermediário) — Revisar layout no celular

**Situação empresarial:** A página já se adapta a telas estreitas. Comprove em 375px e 1280px e explique quais regras de CSS garantem isso.

**Pergunta que o estagiário faz ao copiloto:** “Como investigar o comportamento responsivo e propor uma correção para telas pequenas?”

**Onde praticar:** `styles.css`.

**Como saber que terminou:** Sem rolagem horizontal em 375px e 1280px; evidências visuais.

**Apoio:** Abrir labs/frontend/index.html no navegador; conferir HTML, CSS e JavaScript; capturar evidência antes/depois.

### FRONT-05 · Nível 5 (Intermediário) — Revisar validação de formulário

**Situação empresarial:** O formulário já rejeita título vazio. Teste os casos de borda e explique como a validação funciona.

**Pergunta que o estagiário faz ao copiloto:** “Que validações devo implementar no formulário e como testar entrada inválida sem depender só do navegador?”

**Onde praticar:** `index.html`, `app.js`.

**Como saber que terminou:** Erro útil para campo vazio e envio válido demonstrado.

**Apoio:** Abrir labs/frontend/index.html no navegador; conferir HTML, CSS e JavaScript; capturar evidência antes/depois.

### FRONT-06 · Nível 6 (Intermediário) — Revisar interação com o DOM

**Situação empresarial:** A lista já é atualizada sem recarregar. Comprove que não há duplicação e explique o fluxo do evento.

**Pergunta que o estagiário faz ao copiloto:** “Como organizar um evento JavaScript para atualizar a lista de tarefas sem recarregar a página?”

**Onde praticar:** `app.js`.

**Como saber que terminou:** Nova tarefa exibida e nenhuma duplicação ao interagir.

**Apoio:** Abrir labs/frontend/index.html no navegador; conferir HTML, CSS e JavaScript; capturar evidência antes/depois.

### FRONT-07 · Nível 7 (Intermediário) — Melhorar acessibilidade

**Situação empresarial:** Revisar navegação por teclado e mensagens de erro.

**Pergunta que o estagiário faz ao copiloto:** “Que barreiras de acessibilidade um estagiário deveria verificar antes de entregar este formulário?”

**Onde praticar:** `index.html`, `styles.css`.

**Como saber que terminou:** Campos rotulados, foco visível e caminho de teclado demonstrado.

**Apoio:** Abrir labs/frontend/index.html no navegador; conferir HTML, CSS e JavaScript; capturar evidência antes/depois.

### FRONT-08 · Nível 8 (Avançado) — Integrar dados de API

**Situação empresarial:** Substituir dados fixos por resposta da API de treino.

**Pergunta que o estagiário faz ao copiloto:** “Como consumir um endpoint local e exibir seus dados com cuidado para não quebrar a interface?”

**Onde praticar:** `app.js`, `labs/backend/service.py`.

**Como saber que terminou:** Dados exibidos após resposta simulada; erro de rede tratado.

**Apoio:** Abrir labs/frontend/index.html no navegador; conferir HTML, CSS e JavaScript; capturar evidência antes/depois.

### FRONT-09 · Nível 9 (Avançado) — Testar estados da interface

**Situação empresarial:** Representar carregamento, lista vazia e erro.

**Pergunta que o estagiário faz ao copiloto:** “Como planejar e reproduzir três estados da interface para uma revisão de QA?”

**Onde praticar:** `app.js`.

**Como saber que terminou:** Demonstração dos três estados com roteiro verificável.

**Apoio:** Abrir labs/frontend/index.html no navegador; conferir HTML, CSS e JavaScript; capturar evidência antes/depois.

### FRONT-10 · Nível 10 (Avançado) — Preparar entrega de interface

**Situação empresarial:** Refatorar componentes simples e justificar trade-offs.

**Pergunta que o estagiário faz ao copiloto:** “Como modularizar o JavaScript, documentar o impacto e revisar desempenho/acessibilidade antes do PR?”

**Onde praticar:** `index.html`, `styles.css`, `app.js`.

**Como saber que terminou:** PR com justificativa, revisão funcional, teclado e evidências.

**Apoio:** Abrir labs/frontend/index.html no navegador; conferir HTML, CSS e JavaScript; capturar evidência antes/depois.

## Back-end — 10 perguntas

### BACK-01 · Nível 1 (Inicial) — Executar serviço Python

**Situação empresarial:** Iniciar a API local e reconhecer seu comportamento.

**Pergunta que o estagiário faz ao copiloto:** “Acabei de chegar ao back-end. Como iniciar a API e verificar se está funcionando antes de modificá-la?”

**Onde praticar:** `service.py`.

**Como saber que terminou:** Resposta HTTP /health documentada e serviço encerrado sem erro.

**Apoio:** python labs/backend/service.py; acessar http://localhost:8765/health; executar testes da área antes/depois.

### BACK-02 · Nível 2 (Inicial) — Entender o endpoint de saúde

**Situação empresarial:** Explicar a rota /health e seu contrato HTTP.

**Pergunta que o estagiário faz ao copiloto:** “Quais partes do código respondem ao /health e como confirmo status e conteúdo?”

**Onde praticar:** `service.py`.

**Como saber que terminou:** Status 200 e JSON de saúde registrados.

**Apoio:** python labs/backend/service.py; acessar http://localhost:8765/health; executar testes da área antes/depois.

### BACK-03 · Nível 3 (Inicial) — Revisar rota de leitura

**Situação empresarial:** A rota GET /tasks já existe. Verifique seu contrato e documente a estrutura da resposta.

**Pergunta que o estagiário faz ao copiloto:** “Como desenhar um endpoint GET simples respeitando o contrato existente e sem alterar outras rotas?”

**Onde praticar:** `service.py`.

**Como saber que terminou:** GET /tasks retorna JSON com estrutura definida.

**Apoio:** python labs/backend/service.py; acessar http://localhost:8765/health; executar testes da área antes/depois.

### BACK-04 · Nível 4 (Intermediário) — Revisar rota inexistente

**Situação empresarial:** A API já responde 404 em JSON. Comprove o comportamento e avalie se a mensagem é útil.

**Pergunta que o estagiário faz ao copiloto:** “Qual é a forma correta de diagnosticar e padronizar uma resposta para recurso inexistente?”

**Onde praticar:** `service.py`.

**Como saber que terminou:** GET /nao-existe retorna 404 e mensagem útil.

**Apoio:** python labs/backend/service.py; acessar http://localhost:8765/health; executar testes da área antes/depois.

### BACK-05 · Nível 5 (Intermediário) — Validar entrada

**Situação empresarial:** Rejeitar criação de tarefa sem título.

**Pergunta que o estagiário faz ao copiloto:** “Que entradas devo considerar inválidas e como explicar ao cliente o erro sem expor detalhes internos?”

**Onde praticar:** `service.py`.

**Como saber que terminou:** Retorno 400 em payload inválido e caso válido preservado.

**Apoio:** python labs/backend/service.py; acessar http://localhost:8765/health; executar testes da área antes/depois.

### BACK-06 · Nível 6 (Intermediário) — Criar recurso via POST

**Situação empresarial:** Implementar cadastro temporário de tarefa para treinamento.

**Pergunta que o estagiário faz ao copiloto:** “Como estruturar um POST /tasks seguro para este protótipo e testar sem persistência real?”

**Onde praticar:** `service.py`.

**Como saber que terminou:** POST válido retorna 201; inválido retorna erro.

**Apoio:** python labs/backend/service.py; acessar http://localhost:8765/health; executar testes da área antes/depois.

### BACK-07 · Nível 7 (Intermediário) — Paginar resultados

**Situação empresarial:** Aceitar limite e página com valores controlados.

**Pergunta que o estagiário faz ao copiloto:** “Como evitar que uma API devolva dados ilimitados e como testar casos de borda da paginação?”

**Onde praticar:** `service.py`.

**Como saber que terminou:** Parâmetros validados; resposta limitada previsível.

**Apoio:** python labs/backend/service.py; acessar http://localhost:8765/health; executar testes da área antes/depois.

### BACK-08 · Nível 8 (Avançado) — Registrar logs úteis

**Situação empresarial:** Introduzir mensagens de diagnóstico sem dados pessoais.

**Pergunta que o estagiário faz ao copiloto:** “O que registrar em logs de requisição para investigar erros e o que não devo registrar?”

**Onde praticar:** `service.py`.

**Como saber que terminou:** Logs de método/status, sem segredos ou payload sensível.

**Apoio:** python labs/backend/service.py; acessar http://localhost:8765/health; executar testes da área antes/depois.

### BACK-09 · Nível 9 (Avançado) — Isolar regra de negócio

**Situação empresarial:** Separar lógica do handler HTTP e criar testes.

**Pergunta que o estagiário faz ao copiloto:** “Como identificar acoplamento no servidor e fazer um refactor sem regressão?”

**Onde praticar:** `service.py`, `labs/qa/`.

**Como saber que terminou:** Funções de negócio testáveis e rotas preservadas.

**Apoio:** python labs/backend/service.py; acessar http://localhost:8765/health; executar testes da área antes/depois.

### BACK-10 · Nível 10 (Avançado) — Projetar robustez mínima

**Situação empresarial:** Lidar com erro inesperado e configuração por ambiente.

**Pergunta que o estagiário faz ao copiloto:** “Quais falhas e riscos devo testar antes de colocar esta API fictícia em homologação?”

**Onde praticar:** `service.py`.

**Como saber que terminou:** Erros padronizados, configuração documentada e testes de regressão.

**Apoio:** python labs/backend/service.py; acessar http://localhost:8765/health; executar testes da área antes/depois.

## Testes / QA — 10 perguntas

### QA-01 · Nível 1 (Inicial) — Rodar suíte existente

**Situação empresarial:** Executar testes Python e entender a saída.

**Pergunta que o estagiário faz ao copiloto:** “Como descubro quais testes existem e como interpreto sucesso, falha e erro na suíte?”

**Onde praticar:** `test_training.py`.

**Como saber que terminou:** Comando executado e resultado descrito corretamente.

**Apoio:** python -m unittest discover -s labs/qa -p 'test_*.py' -v

### QA-02 · Nível 2 (Inicial) — Criar teste positivo

**Situação empresarial:** Escrever um teste unitário simples de retorno válido.

**Pergunta que o estagiário faz ao copiloto:** “Qual comportamento principal devo testar primeiro e como escrever uma asserção clara?”

**Onde praticar:** `test_training.py`.

**Como saber que terminou:** Novo teste reproduz requisito e passa.

**Apoio:** python -m unittest discover -s labs/qa -p 'test_*.py' -v

### QA-03 · Nível 3 (Inicial) — Testar entrada inválida

**Situação empresarial:** Cobrir caso de valor vazio ou ausente.

**Pergunta que o estagiário faz ao copiloto:** “Que caso inválido seria importante e como verificar que falha do modo esperado?”

**Onde praticar:** `test_training.py`.

**Como saber que terminou:** Teste de rejeição executado sem quebrar os positivos.

**Apoio:** python -m unittest discover -s labs/qa -p 'test_*.py' -v

### QA-04 · Nível 4 (Intermediário) — Definir casos de borda

**Situação empresarial:** Examinar limites de tamanho, valores e listas vazias.

**Pergunta que o estagiário faz ao copiloto:** “Como levantar três casos de borda para essa função e justificar a escolha?”

**Onde praticar:** `test_training.py`.

**Como saber que terminou:** Tabela de casos e pelo menos dois testes implementados.

**Apoio:** python -m unittest discover -s labs/qa -p 'test_*.py' -v

### QA-05 · Nível 5 (Intermediário) — Preparar fixtures

**Situação empresarial:** Reduzir duplicação de dados de teste.

**Pergunta que o estagiário faz ao copiloto:** “Como organizar dados de teste reutilizáveis sem criar dependência entre casos?”

**Onde praticar:** `test_training.py`.

**Como saber que terminou:** SetUp/fixtures legíveis e independência dos testes.

**Apoio:** python -m unittest discover -s labs/qa -p 'test_*.py' -v

### QA-06 · Nível 6 (Intermediário) — Isolar dependência

**Situação empresarial:** Simular uma função externa com mock.

**Pergunta que o estagiário faz ao copiloto:** “Em que situação usar mock evita teste instável e como sei que não exagerei no isolamento?”

**Onde praticar:** `test_training.py`.

**Como saber que terminou:** Teste com mock previsível e explicação do limite.

**Apoio:** python -m unittest discover -s labs/qa -p 'test_*.py' -v

### QA-07 · Nível 7 (Intermediário) — Criar teste de API

**Situação empresarial:** Verificar status HTTP e conteúdo JSON.

**Pergunta que o estagiário faz ao copiloto:** “Como construir um teste integrado de endpoint sem depender de produção?”

**Onde praticar:** `test_training.py`, `labs/backend/service.py`.

**Como saber que terminou:** Status e payload verificados em execução local.

**Apoio:** python -m unittest discover -s labs/qa -p 'test_*.py' -v

### QA-08 · Nível 8 (Avançado) — Investigar regressão

**Situação empresarial:** Reproduzir um defeito antes de propor correção.

**Pergunta que o estagiário faz ao copiloto:** “Como transformar um bug relatado em teste que falha antes e passa depois da correção?”

**Onde praticar:** `test_training.py`.

**Como saber que terminou:** Evidência vermelho→verde no Issue/PR.

**Apoio:** python -m unittest discover -s labs/qa -p 'test_*.py' -v

### QA-09 · Nível 9 (Avançado) — Revisar cobertura

**Situação empresarial:** Identificar caminhos sem teste, sem perseguir só porcentagem.

**Pergunta que o estagiário faz ao copiloto:** “Como combinar cobertura de código e risco funcional na priorização de novos testes?”

**Onde praticar:** `test_training.py`.

**Como saber que terminou:** Relatório de lacunas e casos priorizados.

**Apoio:** python -m unittest discover -s labs/qa -p 'test_*.py' -v

### QA-10 · Nível 10 (Avançado) — Criar estratégia de qualidade

**Situação empresarial:** Organizar testes unitários, integração e critérios de PR.

**Pergunta que o estagiário faz ao copiloto:** “Como definir uma estratégia de QA para a equipe fictícia, considerando custos, automação e regressão?”

**Onde praticar:** `test_training.py`, `.github/workflows/`.

**Como saber que terminou:** Plano com tipos de teste, riscos e comandos reproduzíveis.

**Apoio:** python -m unittest discover -s labs/qa -p 'test_*.py' -v

## DevOps — 10 perguntas

### DEVOPS-01 · Nível 1 (Inicial) — Mapear ambiente

**Situação empresarial:** Identificar repositório, README, workflows e dependências.

**Pergunta que o estagiário faz ao copiloto:** “Como reconheço a arquitetura do repositório e os pontos de execução antes de trabalhar no ambiente?”

**Onde praticar:** `README.md`, `.github/workflows/`.

**Como saber que terminou:** Mapa curto dos arquivos e comandos principais.

**Apoio:** python -m unittest discover -s tests -v; conferir workflows e usar Docker somente se instalado.

### DEVOPS-02 · Nível 2 (Inicial) — Executar verificações locais

**Situação empresarial:** Rodar testes e identificar código de saída.

**Pergunta que o estagiário faz ao copiloto:** “Qual é a rotina mínima de verificação antes de abrir um PR no projeto?”

**Onde praticar:** `tests/`, `training/tests/`.

**Como saber que terminou:** Testes executados e saída documentada.

**Apoio:** python -m unittest discover -s tests -v; conferir workflows e usar Docker somente se instalado.

### DEVOPS-03 · Nível 3 (Inicial) — Investigar CI-001

**Situação empresarial:** A automação de testes falha antes de executar qualquer teste. Descubra a causa e corrija o arquivo de treino.

**Pergunta que o estagiário faz ao copiloto:** “Como analisar o histórico da Issue CI-001 e demonstrar por que o pipeline falhava?”

**Onde praticar:** `labs/devops/CI-001/ci.yml`, na bancada do jogo.

**Como saber que terminou:** Três testes executados e aprovados, com a causa explicada.

**Apoio:** A edição e a verificação são feitas na bancada do jogo.

### DEVOPS-04 · Nível 4 (Intermediário) — Examinar Dockerfile

**Situação empresarial:** Entender imagem base, usuário, portas e comando de início.

**Pergunta que o estagiário faz ao copiloto:** “O que devo inspecionar num Dockerfile e quais riscos são evitados ao usar usuário não-root?”

**Onde praticar:** `incidents/INC-002/Dockerfile`.

**Como saber que terminou:** Explicação de instruções, build e verificação de execução.

**Apoio:** python -m unittest discover -s tests -v; conferir workflows e usar Docker somente se instalado.

### DEVOPS-05 · Nível 5 (Intermediário) — Investigar INC-002

**Situação empresarial:** A API está ativa, mas o QA não consegue acessá-la. Descubra a causa e corrija o arquivo de treino.

**Pergunta que o estagiário faz ao copiloto:** “Como ler logs e Docker Compose para levantar hipóteses antes de mudar a configuração?”

**Onde praticar:** `labs/devops/INC-002/compose.yaml`, na bancada do jogo.

**Como saber que terminou:** A consulta a /health responde HTTP 200, com a causa explicada.

**Apoio:** A edição e a verificação são feitas na bancada do jogo.

### DEVOPS-06 · Nível 6 (Intermediário) — Adicionar healthcheck

**Situação empresarial:** Propor verificação de saúde do contêiner.

**Pergunta que o estagiário faz ao copiloto:** “Como escolher um healthcheck útil sem confundir aplicação ativa com aplicação funcional?”

**Onde praticar:** `incidents/INC-002/compose.yaml`.

**Como saber que terminou:** Healthcheck reproduzível com estado saudável documentado.

**Apoio:** python -m unittest discover -s tests -v; conferir workflows e usar Docker somente se instalado.

### DEVOPS-07 · Nível 7 (Intermediário) — Gerenciar configurações

**Situação empresarial:** Usar variáveis de ambiente sem publicar credenciais.

**Pergunta que o estagiário faz ao copiloto:** “Como separar configuração e código e quais dados nunca devo enviar ao GitHub?”

**Onde praticar:** `incidents/INC-002/compose.yaml`.

**Como saber que terminou:** Exemplo fictício sem segredo real e instrução de configuração.

**Apoio:** python -m unittest discover -s tests -v; conferir workflows e usar Docker somente se instalado.

### DEVOPS-08 · Nível 8 (Avançado) — Analisar logs de execução

**Situação empresarial:** Distinguir erro de rede, aplicação e imagem.

**Pergunta que o estagiário faz ao copiloto:** “Que sequência de comandos ajuda a localizar a camada de uma falha sem mudanças precipitadas?”

**Onde praticar:** `incidents/INC-002/incident.log`.

**Como saber que terminou:** Linha do tempo do incidente com logs e comandos.

**Apoio:** python -m unittest discover -s tests -v; conferir workflows e usar Docker somente se instalado.

### DEVOPS-09 · Nível 9 (Avançado) — Aprimorar pipeline

**Situação empresarial:** Acrescentar verificações independentes e permissões mínimas.

**Pergunta que o estagiário faz ao copiloto:** “Como melhorar o workflow de testes respeitando permissões mínimas e resultados rastreáveis?”

**Onde praticar:** `.github/workflows/`.

**Como saber que terminou:** Workflow válido, CI aprovada e justificativa do impacto.

**Apoio:** python -m unittest discover -s tests -v; conferir workflows e usar Docker somente se instalado.

### DEVOPS-10 · Nível 10 (Avançado) — Planejar resposta e recuperação

**Situação empresarial:** Propor monitoramento e rollback para homologação.

**Pergunta que o estagiário faz ao copiloto:** “Como organizar comunicação, diagnóstico, rollback e pós-incidente sem confundir simulação com produção real?”

**Onde praticar:** `incidents/INC-002/`, `docs/`.

**Como saber que terminou:** Runbook testável com gatilhos, riscos e passos reversíveis.

**Apoio:** python -m unittest discover -s tests -v; conferir workflows e usar Docker somente se instalado.

## Banco de Dados — 10 perguntas

### DB-01 · Nível 1 (Inicial) — Reconhecer esquema SQLite

**Situação empresarial:** Identificar tabelas, chaves e relações da base fictícia.

**Pergunta que o estagiário faz ao copiloto:** “Sou novo na equipe de dados. Como descubro as tabelas e chaves antes de escrever consultas?”

**Onde praticar:** `schema.sql`.

**Como saber que terminou:** Descrição do esquema e das relações.

**Apoio:** python labs/database/seed.py; abrir banco SQLite temporário e executar consultas.

### DB-02 · Nível 2 (Inicial) — Consultar registros

**Situação empresarial:** Escrever SELECT com ordenação explícita.

**Pergunta que o estagiário faz ao copiloto:** “Como consultar as tarefas abertas sem alterar dados e garantir ordem previsível?”

**Onde praticar:** `queries.sql`.

**Como saber que terminou:** Consulta SELECT correta com resultado conhecido.

**Apoio:** python labs/database/seed.py; abrir banco SQLite temporário e executar consultas.

### DB-03 · Nível 3 (Inicial) — Filtrar dados

**Situação empresarial:** Aplicar WHERE com condição composta.

**Pergunta que o estagiário faz ao copiloto:** “Como recuperar apenas tarefas de certa situação e priorizar sem perder filtros?”

**Onde praticar:** `queries.sql`.

**Como saber que terminou:** SELECT com filtros e resultado justificado.

**Apoio:** python labs/database/seed.py; abrir banco SQLite temporário e executar consultas.

### DB-04 · Nível 4 (Intermediário) — Inserir com segurança

**Situação empresarial:** Usar parâmetro para inserir dados sem concatenar SQL.

**Pergunta que o estagiário faz ao copiloto:** “Como devo realizar uma inserção parametrizada em Python e demonstrar que não depende de SQL concatenado?”

**Onde praticar:** `seed.py`.

**Como saber que terminou:** INSERT parametrizado e registro consultável.

**Apoio:** python labs/database/seed.py; abrir banco SQLite temporário e executar consultas.

### DB-05 · Nível 5 (Intermediário) — Aplicar integridade

**Situação empresarial:** Testar restrições NOT NULL e chave estrangeira.

**Pergunta que o estagiário faz ao copiloto:** “O que ocorre quando uma tarefa referencia um setor inexistente e como comprovo a restrição?”

**Onde praticar:** `schema.sql`, `seed.py`.

**Como saber que terminou:** Exceção esperada e nenhuma linha inválida inserida.

**Apoio:** python labs/database/seed.py; abrir banco SQLite temporário e executar consultas.

### DB-06 · Nível 6 (Intermediário) — Revisar junção de tabelas

**Situação empresarial:** A consulta com JOIN já existe em queries.sql. Execute-a, explique a relação e comprove que não há duplicação.

**Pergunta que o estagiário faz ao copiloto:** “Como escolher uma junção correta para listar tarefa e nome da equipe?”

**Onde praticar:** `queries.sql`.

**Como saber que terminou:** Consulta JOIN sem duplicações indevidas.

**Apoio:** python labs/database/seed.py; abrir banco SQLite temporário e executar consultas.

### DB-07 · Nível 7 (Intermediário) — Controlar transações

**Situação empresarial:** Usar commit e rollback em erro proposital.

**Pergunta que o estagiário faz ao copiloto:** “Como testar atomicidade de duas alterações sem comprometer a base original?”

**Onde praticar:** `seed.py`.

**Como saber que terminou:** Rollback comprovado e registro íntegro.

**Apoio:** python labs/database/seed.py; abrir banco SQLite temporário e executar consultas.

### DB-08 · Nível 8 (Avançado) — Evoluir esquema

**Situação empresarial:** Planejar migração compatível com dados existentes.

**Pergunta que o estagiário faz ao copiloto:** “Como adicionar campo sem perder os registros e como planejar a reversão?”

**Onde praticar:** `schema.sql`.

**Como saber que terminou:** Script de migração idempotente e plano de rollback.

**Apoio:** python labs/database/seed.py; abrir banco SQLite temporário e executar consultas.

### DB-09 · Nível 9 (Avançado) — Investigar desempenho

**Situação empresarial:** Comparar EXPLAIN QUERY PLAN antes/depois de índice.

**Pergunta que o estagiário faz ao copiloto:** “Que consulta merece índice e como medir o efeito sem prometer ganho por achismo?”

**Onde praticar:** `queries.sql`.

**Como saber que terminou:** Planos registrados e decisão justificada.

**Apoio:** python labs/database/seed.py; abrir banco SQLite temporário e executar consultas.

### DB-10 · Nível 10 (Avançado) — Plano de recuperação

**Situação empresarial:** Criar e verificar backup e restaurar em ambiente descartável.

**Pergunta que o estagiário faz ao copiloto:** “Como documentar backup, integridade e recuperação sem usar dados reais?”

**Onde praticar:** `seed.py`, `docs/`.

**Como saber que terminou:** Backup SQLite restaurável e consulta de integridade aprovada.

**Apoio:** python labs/database/seed.py; abrir banco SQLite temporário e executar consultas.

## Antes de concluir qualquer desafio

1. Registrar a hipótese antes de pedir a resposta; solicitar **pistas graduais**, não solução pronta.
2. Executar mudanças apenas no seu clone/branch e após autorização para ferramentas de escrita.
3. Comprovar os critérios com testes ou inspeção, registrar os resultados e criar PR quando houver alteração.
4. Um teste genérico do catálogo **não prova a resolução de uma tarefa específica**: o revisor confere a evidência correspondente.
5. Nunca usar dados privados de empresas reais, credenciais ou acesso de produção.

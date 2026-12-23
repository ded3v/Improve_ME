# Improve_ME — uma empresa virtual para aprender na prática

**Como seria a primeira semana de um estagiário numa equipe de tecnologia?** Esta é a pergunta prática por trás do Improve_ME, uma prova de conceito desenvolvida para o artigo acadêmico da APONTI.

O estagiário recebe uma demanda, consulta colegas fictícios, investiga o projeto, faz uma alteração e apresenta evidências. A demonstração usa **Python, GitHub, Docker e testes**.

## Como jogar — início rápido (versão 4.5)

**Pré-requisito:** [Python 3.10 ou superior](https://www.python.org/downloads/). Não é necessário instalar bibliotecas extras, Docker ou Node.js, nem ter conta no GitHub para jogar localmente.

1. [Baixe o ZIP da versão atual](https://github.com/ded3v/Improve_ME/archive/refs/heads/main.zip) (**Code → Download ZIP**).
2. Extraia o ZIP e abra a pasta `Improve_ME-main`, que contém `INICIAR_GAME.bat` e as pastas `game/` e `integrations/`.
3. No Windows, dê dois cliques em **`INICIAR_GAME.bat`**. Se preferir o terminal, abra-o na raiz do projeto e execute:

   ```bash
   python integrations/server.py --abrir
   ```

   No Windows, se necessário, use `py -3 integrations/server.py --abrir`. No Linux/macOS, use `python3 integrations/server.py --abrir`.

4. O jogo abrirá no navegador em [http://127.0.0.1:8768/game/](http://127.0.0.1:8768/game/). Se a porta estiver ocupada, use **o endereço exibido no terminal**. Mantenha o servidor aberto enquanto joga; Ctrl+C encerra a execução.

**Para conhecer o jogo:** selecione **Demonstração offline → Iniciar demonstração rápida**. Avance pelas entregas de exemplo até montar o MECH-10.

**Para praticar:** selecione **Treinamento real → Entrar no prédio**, escolha um setor e uma missão. As missões DEVOPS-03 e DEVOPS-05 têm bancada com verificação automática e podem ser abertas diretamente. A mentoria via Copilot e a integração com GitHub são opcionais e exigem autorização.

O jogo abre diretamente, sem questionário de pesquisa. O endereço é local: não basta clicar no link antes de iniciar o servidor, nem abrir o `index.html` diretamente.

[Guia completo de inicialização e solução de problemas](INICIAR_GAME.md) · [Guia dos modos de jogo](docs/MODOS_E_GUIA_DIDATICO.md)

## Mini-game com verificação objetiva (versão 4.5)

- **Duas missões verificadas** (DEVOPS-03/CI-001 e DEVOPS-05/INC-002): o participante corrige o arquivo na própria tela. A peça só é liberada depois que o verificador executa a checagem e aprova.
- **Jornada do chamado:** um mesmo problema atravessa Dados, Back-end, Front-end, QA e DevOps, em cinco missões. Cada etapa mostra o que a área recebe, confere e entrega à próxima.
- **41 missões de prática** e **7 de revisão** de um comportamento que já existe no laboratório. Nelas, a entrega é declarada e precisa de revisão humana.
- O modo Demonstração mostra o **passo a passo completo das 50 missões**, para iniciantes. No treino, as duas missões verificadas têm o botão "Travei", e o uso fica registrado.
- A entrega pede uma única resposta. Texto repetido ou sem conteúdo não libera a recompensa.
- Os registros das sessões ficam em `pratica_local/`, fora do Git. Resumo: `python tools/resumo_sessoes.py`. Protocolo: [docs/PROTOCOLO_TESTE.md](docs/PROTOCOLO_TESTE.md).

No jogo, o mapeamento de portas do Docker é interpretado pelo verificador, e a API é executada de verdade em uma porta local livre. O teste com Docker real roda no GitHub Actions.

## Cinco setores e 50 missões progressivas

O protótipo agora possui **um banco de treinamento de 50 desafios (10 por área)**, do nível 1 ao 10, para que o estagiário recém-contratado possa circular, sob supervisão, por **Front-end, Back-end, Testes/QA, DevOps e Banco de Dados**. Estes são **roteiros preparados**, não atividades já realizadas ou soluções validadas uma a uma.

- [Documento com as 50 perguntas ao copiloto](docs/GUIA_50_PERGUNTAS.md)
- [Primeiro dia e rotina do estagiário](docs/PRIMEIRA_SEMANA.md)
- [Como usar GitHub Copilot com autorização e segurança](docs/GUIA_COPILOTO.md)
- [Plano de integração com GitHub Projects](docs/PROXIMA_ETAPA_JOGO.md)
- [Catálogo estruturado consumível por aplicação](training/catalog.json)

### Teste agora, sem instalar bibliotecas Python extras

```bash
python -m training.cli areas
python -m training.cli listar --area FRONT
python -m training.cli ver FRONT-01
python -m training.cli iniciar FRONT-01
# Ao ser perguntado, autorize o copiloto apenas se desejar.
# Para preparar sem IA:
python -m training.cli iniciar DEVOPS-03 --sem-ia
# Para executar checagens estruturais do catálogo:
python -m unittest discover -s training/tests -v
```

O comando `iniciar` **gera um chamado local** em `training/sessoes_local/` e não publica nada no GitHub. Para abrir Issue, utilize o [formulário de treinamento](https://github.com/ded3v/Improve_ME/issues/new/choose). **Não são realizadas chamadas automáticas ao Copilot**: o estudante deve ativá-lo no próprio ambiente e autorizar a sessão. O repositório oferece `.github/copilot-instructions.md` e perfis `.github/agents/` para orientar o comportamento dos personagens.

### Ambientes de prática

| Área | Ponto de partida | Como experimentar |
|---|---|---|
| Front-end | `labs/frontend/index.html` | Abrir no navegador |
| Back-end | `labs/backend/service.py` | `python labs/backend/service.py` |
| QA | `labs/qa/test_training.py` | `python -m unittest discover -s labs/qa -v` |
| DevOps | `challenges/`, `incidents/`, `.github/workflows/` | Ver os dois ciclos e suas evidências |
| Banco de Dados | `labs/database/seed.py` | `python labs/database/seed.py` (SQLite local) |

---

## Dois ciclos demonstrativos

| Ciclo | Demanda | Evidências |
|---|---|---|
| **CI-001** | Consertar o diretório usado pela pipeline Python | [Issue #1](https://github.com/ded3v/Improve_ME/issues/1) · [PR #2](https://github.com/ded3v/Improve_ME/pull/2) |
| **INC-002 — onboarding** | Investigar por que uma API de **homologação fictícia** não responde após uma implantação Docker | [Issue #3](https://github.com/ded3v/Improve_ME/issues/3) · [PR #4](https://github.com/ded3v/Improve_ME/pull/4) |

O segundo ciclo tem personagens com informações diferentes:
- **Mariana**, gestora, explica a prioridade e acompanha a entrega.
- **Carol**, QA, informa como reproduzir o problema.
- **Bruno**, DevOps sênior, compartilha logs e detalhes do ambiente.
- **Rafael**, revisor, solicita testes, explicação e pull request.

O objetivo não é jogar um iniciante numa emergência de produção: trata-se de uma **tarefa supervisionada, em homologação**, para praticar investigação, comunicação e documentação.

## Explore o segundo ciclo

```bash
git clone https://github.com/ded3v/Improve_ME.git
cd Improve_ME

# Interaja digitando, por exemplo: mariana: qual a prioridade?
python incidents/INC-002/colleagues.py

# Demonstração com perguntas predefinidas
python incidents/INC-002/colleagues.py --demo

# Testes Python e conferência da configuração
python -m unittest discover -s incidents/INC-002/tests -v
python tools/evaluate_inc002.py

# Teste opcional com Docker instalado
docker compose -f incidents/INC-002/compose.yaml up -d --build
curl http://localhost:8000/health
docker compose -f incidents/INC-002/compose.yaml down
```

A falha inicial e sua correção aparecem no histórico do GitHub Actions: [execução que falhou](https://github.com/ded3v/Improve_ME/actions/runs/47724797229) e [execução aprovada](https://github.com/ded3v/Improve_ME/actions/runs/47724900614).

## O que já é real e o que ainda é proposta?

**Já executado:** mini-game local com duas missões verificadas, aplicação Python fictícia, cenário com falha controlada, GitHub Issues, commits, pull requests, três testes do incidente e teste HTTP em contêiner no Actions.

**Ainda não implementado:** personagens ligados a LLM em tempo real, sincronização com o GitHub Projects e avaliação de aprendizagem com amostra de estudantes. Os diálogos atuais funcionam **por regras e palavras-chave**, com respostas predefinidas.

A criação do protótipo, a execução demonstrativa e os textos receberam assistência do ChatGPT. A versão 4.5 também recebeu assistência do Claude. O projeto demonstra viabilidade técnica; não mede ganho de aprendizagem.

## Referências arquiteturais

Inspirado na separação de papéis do [ChatDev](https://github.com/OpenBMB/ChatDev) e nas tarefas verificáveis do [TheAgentCompany](https://github.com/TheAgentCompany/TheAgentCompany). Não foram incorporados os respectivos frameworks ou código-fonte.

# Como iniciar o Improve_ME (versão 4.5)

## 1. Baixar e preparar

- [Baixe o ZIP da versão atual](https://github.com/ded3v/Improve_ME/archive/refs/heads/main.zip) ou use **Code → Download ZIP** na página do repositório.
- Extraia os arquivos. Abra a pasta que contém `README.md`, `INICIAR_TESTE.bat`, `game/` e `integrations/`.
- Tenha Python 3.10 ou superior instalado. Para executar o jogo localmente, não são necessários pacotes Python adicionais, Node.js, Docker, token ou conta GitHub.

## 2. Iniciar o jogo

**Opção A — Windows:** dê dois cliques no arquivo `INICIAR_TESTE.bat`.

**Opção B — Terminal:** abra o PowerShell, terminal do VS Code ou terminal do sistema na raiz do projeto e execute:

```bash
python integrations/server.py --abrir
```

Se o comando não for reconhecido, tente no Windows:

```powershell
py integrations/server.py --abrir
```

No Linux ou macOS:

```bash
python3 integrations/server.py --abrir
```

O jogo abre automaticamente. Se necessário, acesse manualmente **[http://127.0.0.1:8768/game/](http://127.0.0.1:8768/game/)**. Mantenha o terminal aberto enquanto joga. Ctrl+C encerra o servidor.

## 3. Experimentar os modos

- **Demonstração offline:** percorra os dez níveis com exemplos de entrega, sem executar laboratórios e sem publicar nada.
- **Treinamento real:** experimente as tarefas. As missões DEVOPS-03 (CI-001) e DEVOPS-05 (INC-002) possuem verificação técnica automatizada, disponível desde o início.
- A mentoria via Copilot e a delegação ao GitHub são opcionais, dependem de autorização e conexão. A prática local não exige essas opções.

O [protocolo de pesquisa](docs/PROTOCOLO_TESTE.md) é separado e reservado a uma futura avaliação com participantes; não é necessário para jogar.

## 4. Se algo não funcionar

- **Python não encontrado:** confirme a instalação com `python --version` ou `py --version`, e reabra o terminal após instalar.
- **Arquivo server.py não encontrado:** confirme que o terminal está na pasta que contém `integrations/`, não dentro de `game/`.
- **Página não carrega:** confirme que a janela do servidor permanece aberta. Se a porta 8768 estiver ocupada, use o endereço indicado no terminal.
- **Abriu uma página antiga:** feche as janelas e terminais das versões anteriores e baixe a versão atual do repositório.

## Verificações automatizadas (opcional, para desenvolvimento)

```bash
node --test tests/game.test.mjs
python -m unittest discover -s tests -v
python -m unittest discover -s training/tests -v
```

Node.js é necessário somente para os testes JavaScript indicados acima, não para abrir e jogar.

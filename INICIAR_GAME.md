# Como iniciar o Improve_ME (versão 4.5)

## 1. Preparar o projeto

Tenha [Python 3.10 ou superior](https://www.python.org/downloads/) instalado. O jogo usa apenas a biblioteca padrão do Python. Para a execução local, não precisa de Docker, Node.js, token, Copilot ou conta no GitHub.

- **Sem Git:** [baixe o ZIP](https://github.com/ded3v/Improve_ME/archive/refs/heads/main.zip), extraia todos os arquivos e abra a pasta interna `Improve_ME-main`.
- **Com Git:** abra um terminal e clone o repositório:

  ```bash
  git clone https://github.com/ded3v/Improve_ME.git
  cd Improve_ME
  ```

Em ambos os casos, a pasta principal deve conter `INICIAR_GAME.bat`, `README.md`, `game/` e `integrations/`.

## 2. Abrir o jogo

### Windows — dois cliques

Execute **`INICIAR_GAME.bat`** na pasta extraída. Uma janela de terminal inicia o servidor local e abre o jogo no navegador padrão.

### Windows — PowerShell ou terminal do VS Code

Abra o terminal na pasta principal e execute:

```powershell
py -3 integrations/server.py --abrir
```

Se o comando `py` não estiver disponível, tente `python integrations/server.py --abrir`.

### Linux ou macOS — terminal

Na pasta principal do projeto, execute:

```bash
python3 integrations/server.py --abrir
```

### Abrir manualmente pelo navegador

Se preferir, execute o comando correspondente ao seu sistema sem a opção `--abrir`. Com o servidor em execução, abra [http://127.0.0.1:8768/game/](http://127.0.0.1:8768/game/).

Se a porta 8768 estiver ocupada, o servidor tenta outra porta entre 8769 e 8787. **Use sempre a URL impressa no terminal.** O jogo abre diretamente, sem questionário ou redirecionamento para pesquisa.

Mantenha o terminal aberto enquanto joga. Para parar, pressione Ctrl+C. O endereço 127.0.0.1 corresponde à sua própria máquina; não é um link público. Abrir `game/index.html` diretamente não é recomendado, pois o aplicativo depende do carregamento do catálogo e da bancada local.

## 3. Primeira experiência

**Demonstração offline (recomendada para a banca):**

1. Selecione **DEMONSTRAÇÃO OFFLINE** no topo.
2. Clique em **INICIAR DEMONSTRAÇÃO RÁPIDA** ou escolha uma das cinco áreas pelo botão **ENTRAR NO PRÉDIO**.
3. Abra a missão, veja o roteiro, as dicas e clique em **SIMULAR ENTREGA**.
4. Confirme **ENTREGAR EXEMPLO E MONTAR PEÇA**. Avance até o nível 10 para montar e controlar o MECH-10. Use as setas ou WASD para andar e E para alternar o Sabre Íon após desbloqueá-lo.

As entregas desse modo são exemplos, não evidências de execução técnica.

**Treinamento real:** escolha um setor, execute as atividades e registre a reflexão e as evidências. As missões DEVOPS-03 (CI-001) e DEVOPS-05 (INC-002) podem ser abertas diretamente e têm uma bancada com verificação automática. As outras missões requerem avaliação humana.

Os modos possuem progressos separados. A mentoria via Copilot e a delegação ao GitHub são opcionais e dependem de autorização e conexão.

Mais detalhes: [guia didático dos modos de jogo](docs/MODOS_E_GUIA_DIDATICO.md).

## 4. Se algo não funcionar

- **Python não encontrado ou antigo:** confira a versão com `py -3 --version` (Windows), `python --version` ou `python3 --version`. Deve ser 3.10 ou superior. No Windows, se instalar pelo instalador oficial, habilite a opção de adicionar o Python ao PATH e reabra o terminal.
- **Arquivo server.py não encontrado:** o terminal precisa estar na pasta que contém `integrations/`, não dentro de `game/`.
- **O navegador não abriu:** com o terminal ainda aberto, copie o endereço mostrado nele e cole no navegador.
- **Página não carrega:** confirme que o servidor continua aberto; a porta pode ser diferente de 8768.
- **Abriu uma versão antiga:** feche os servidores anteriores e extraia o ZIP atualizado em uma pasta nova. Se usou Git, atualize o clone com `git pull` (preserve antes suas alterações locais).
- **O arquivo .bat não está disponível:** use a opção de terminal para seu sistema.

## 5. Testes automatizados (opcionais)

Estes comandos são para desenvolvimento e verificação técnica; não são necessários para jogar:

```bash
node --test tests/game.test.mjs
python -m unittest discover -s tests -v
python -m unittest discover -s training/tests -v
```

Node.js 22 é a versão utilizada na pipeline para os testes JavaScript. Use `py -3` ou `python3` no lugar de `python` se for necessário no seu sistema.

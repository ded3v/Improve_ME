# Iniciar o Improve_ME (versão 4.5)

1. Extraia o ZIP. É preciso ter Python 3.10 ou mais recente.
2. No Windows, dê dois cliques em `INICIAR_TESTE.bat` para abrir o jogo automaticamente. Em outros sistemas, execute `python integrations/server.py --abrir`.
3. Mantenha a janela preta aberta enquanto usa o jogo. Ctrl+C encerra.

- Jogo: http://127.0.0.1:8768/game/
- O protocolo de pesquisa fica separado, em [docs/PROTOCOLO_TESTE.md](docs/PROTOCOLO_TESTE.md).

No jogo, a **Demonstração offline** percorre os dez níveis com respostas de exemplo e não vale como evidência. O **Treinamento real** tem duas missões verificadas, em DevOps níveis 3 e 5, abertas desde o início.

## Verificações

```bash
node --test tests/game.test.mjs
python -m unittest discover -s tests -v
python -m unittest discover -s training/tests -v
```

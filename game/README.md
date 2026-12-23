# Improve_ME — mini-game de estágio / Projeto MECH

No Windows, execute `INICIAR_GAME.bat` na raiz do projeto. Também é possível iniciar pelo terminal, com Python 3.10 ou superior:

```bash
python integrations/server.py --abrir
```

O navegador abre diretamente no jogo. Se necessário, acesse [http://127.0.0.1:8768/game/](http://127.0.0.1:8768/game/) ou a URL exibida no terminal (se outra porta for usada). Mantenha o servidor aberto. Para outras plataformas e solução de problemas, consulte [Como iniciar o jogo](../INICIAR_GAME.md).

A página reúne cinco setores, 50 missões (carregadas de `training/catalog.json`), personagem controlável por setas/WASD, portas clicáveis, diálogo inicial de Mariana, painel de experiência ilustrativa, aceite, encaminhamento para GitHub Issues, folhas de reflexão e progressão visual de armadura.

**Importante:** a interface é original, o prédio e os personagens são fictícios e o projeto é independente. O jogo não possui personagens generativos internos. A mentoria com IA é opcional e ocorre no GitHub Copilot, se o usuário autorizar.

**Missões verificadas:** DEVOPS-03 e DEVOPS-05 são resolvidas na bancada do jogo e só liberam a peça após aprovação do verificador.

## O que acontece ao aceitar uma missão?
1. Com autorização, registra o aceite no armazenamento **local do navegador** (não cria Issue nem envia e-mail automaticamente).
2. `CRIAR ISSUE NO GITHUB` abre um formulário **pré-preenchido** para revisão e publicação explícita pelo participante.
3. `PREPARAR E-MAIL` abre o aplicativo de mensagens com rascunho dirigido ao endereço informado. **Não é envio automático.**
4. `AUTOMAÇÃO LOCAL` envia o aceite a `integrations/server.py` **somente se** usuário informar chave do serviço local, marcar autorização específica, e o servidor tiver token de Issue configurado. Envio SMTP é opcional, credenciais restritas ao servidor.

**Nunca configure token em código frontend ou GitHub Pages.** Para tornar o backend público posteriormente, substitua a chave de demonstração local por autenticação OAuth/GitHub App, proteção CSRF, rate limiting, armazenamento cifrado e auditoria. O backend presente é um **modo de demonstração local**, não serviço pronto para acesso público.

## Modos de uso (v4.5)

- **Demonstração offline:** exemplos preenchidos, progressão rápida, nenhum laboratório executado e nenhum envio ao GitHub/e-mail/Copilot. Histórico próprio.
- **Treinamento real:** roteiro específico para cada desafio, duas dicas progressivas, prática no repositório, autorização do Copilot e preenchimento de reflexão/evidências pelo usuário. Histórico próprio, preservando as entregas da v2.
- A devolutiva apresenta referências e critérios de aceite. A verificação automática está disponível nas duas missões DEVOPS-03 e DEVOPS-05; as demais requerem revisão humana. A biblioteca libera referências após a entrega no modo correspondente. Ao concluir 50 missões, o caderno de estudo pode ser exportado.

## Entrega reflexiva e armadura

A folha de entrega pede uma única resposta, com as palavras do estudante. Rascunhos e entregas são salvos no navegador e podem ser exportados em Markdown.

Uma peça é liberada na primeira entrega de cada nível, do 1 ao 10, independente do setor. Pode-se consultar qualquer missão, mas os níveis futuros são liberados após concluir os anteriores. Ao concluir o nível 10, o robô MECH-10 pode ser controlado normalmente no cenário. A animação, a recompensa e o XP representam apenas o progresso declarado no jogo, não a avaliação da competência.

Para o percurso mediado por IA, autorize o Copilot na tela da missão e copie o prompt do mentor para o IDE. O jogo não executa um agente de IA. A folha entregue ao mentor fictício não encerra Issues nem publica automaticamente as respostas. O estudante pode copiar ou baixar a folha, anexá-la ao Issue/PR e solicitar revisão.

## Testes

```bash
node --test tests/game.test.mjs
python -m unittest discover -s tests -v
```

## Hospedagem

O workflow `.github/workflows/deploy-game-pages.yml` publica no GitHub Pages quando acionado manualmente. A bancada verificada depende do servidor local e não funciona no Pages. A publicação poderá exigir que o responsável habilite **Settings → Pages → Build and deployment → Source: GitHub Actions**. A URL só deve ser divulgada após uma execução de deploy com sucesso.

# Protocolo da sessão de teste

**Objetivo:** avaliar se pessoas conseguem usar o jogo e concluir as duas missões verificadas. Não mede aprendizagem de forma generalizável.

**Quem pode participar:** maiores de 18 anos, com aceite registrado na tela inicial. Não registre nome, voz ou imagem.

1. O pesquisador faz o ensaio com o código P0. O ensaio não entra nos resultados.
2. Cada participante usa um código (P1, P2...) e fica sozinho na tela.
3. O participante responde ao questionário inicial, faz as missões 1 e 2 e responde ao final.
4. Quem travar pode abrir as dicas e, por último, o botão "Travei: mostrar o passo a passo". Tudo fica registrado.
5. O pesquisador não explica a solução. Se precisar ajudar, anota o que disse e em qual missão.
6. Se a pessoa quiser parar, a sessão termina e isso é relatado.
7. Quem ainda vai participar não assiste à sessão do outro.

**Registro automático:** início, cada tentativa, resultado, dicas abertas, uso do passo a passo, folha entregue, quatro questões antes e depois, e escala SUS. O tempo vai da abertura do arquivo até a primeira aprovação.

**Resumo:** `python tools/resumo_sessoes.py`

## Aplicação futura — sessão local

O protocolo é reservado à avaliação futura com participantes e não é necessário para experimentar o jogo. Se retomado com o orientador e os procedimentos éticos apropriados, inicie o servidor local com `INICIAR_TESTE.bat` e abra manualmente `http://127.0.0.1:8768/game/pesquisa.html` (ou use a porta local indicada no terminal). O fluxo normal do aplicativo abre apenas o jogo.

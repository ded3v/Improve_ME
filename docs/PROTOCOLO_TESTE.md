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

## Sessão remota

Abra `INICIAR_TESTE_REMOTO.bat`, encaminhe a porta indicada pelo VS Code com visibilidade pública e envie o link terminado em `/game/pesquisa.html?sessao=P1`. Os dados continuam sendo gravados no computador do pesquisador. Encerre o encaminhamento e a janela ao final, e registre que a sessão foi remota.

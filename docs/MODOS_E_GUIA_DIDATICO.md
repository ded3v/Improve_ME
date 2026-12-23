# Improve_ME — dois modos de uso e guia didático

> Na versão 4.5, DEVOPS-03 e DEVOPS-05 são feitas na bancada do próprio jogo e exigem verificação aprovada.

> A folha de entrega agora pede uma única resposta, e a Demonstração mostra o passo a passo completo de cada missão.

## 1. Demonstração offline para a banca

O jogo utiliza apenas o servidor Python na própria máquina, sem bibliotecas adicionais ou solicitações a fontes externas. A interface, o catálogo e o material de orientação são parte do pacote. O modo demonstração não chama a API de delegação, não cria Issues, não abre e-mail nem chama Copilot.

1. Inicie o jogo com `INICIAR_GAME.bat` no Windows ou execute `python integrations/server.py --abrir` na raiz. Consulte o [guia de acesso](../INICIAR_GAME.md) para outras plataformas. Se o navegador não abrir, use a URL informada no terminal.
2. Selecione **DEMONSTRAÇÃO OFFLINE** no painel superior.
3. Clique em **INICIAR DEMONSTRAÇÃO RÁPIDA** (segue a trilha DevOps por padrão) ou escolha uma das cinco áreas.
4. Abra a missão; leia os três passos, expanda a preparação do laboratório e experimente a lâmpada de dicas (duas dicas).
5. Clique em **SIMULAR ENTREGA**, depois em **ENTREGAR EXEMPLO E MONTAR PEÇA**. A folha possui respostas-modelo, não respostas produzidas por participante ou evidências reais.
6. Veja a animação, a devolutiva e avance em **PRÓXIMA MISSÃO**. Os progressos dos níveis 1 a 10 permanecem registrados neste modo.
7. No nível 10, escolha **CONTROLAR MECH-10** e mova o robô pelo mapa. Pressione E ou use o botão do Sabre Íon para alternar a lâmina; abra o Hangar e reveja a montagem completa.
8. Volte ao modo **TREINAMENTO REAL**; as entregas de demonstração não aparecem nele. O botão REINICIAR limpa apenas o modo selecionado.

Para capturas de tela: registre a página inicial com os dois modos, uma missão com roteiro e lâmpada aberta, a folha de exemplo identificada, a primeira peça, o quinto nível e o MECH-10 em movimento. Identifique as capturas de demonstração como tais.

## 2. Treinamento real mediado pelo repositório

O jogo organiza a atividade; o GitHub fornece código, versão, ambiente de colaboração e evidências. DEVOPS-03 e DEVOPS-05 têm bancada com verificação automática local; os demais laboratórios são executados pelo estudante. Em cada missão o estagiário consulta a demanda, os arquivos, o critério oficial de aceite e o roteiro específico. A lâmpada revela dicas em dois estágios; o aprendiz pode pedir orientação sem receber imediatamente as respostas de referência.

- Clone o repositório https://github.com/ded3v/Improve_ME e abra-o no VS Code. Utilize seu próprio fork ou branch autorizada. O botão Preparar ambiente no VS Code explica como iniciar.
- Aceite a missão e pratique no laboratório correspondente. Se escolher IA, autorize expressamente o Copilot e copie o prompt do mentor.
- Execute testes/comandos, examine saídas e diff e prepare Issue/PR quando pertinente. A publicação externa exige autorização; o jogo não altera o repositório por conta própria.
- Preencha a folha de entrega com sua reflexão e evidências reais. O jogo registra a entrega localmente; as duas missões verificadas exigem aprovação da bancada.
- A devolutiva apresenta a reflexão escrita, respostas de referência e critério de aceite; outras soluções podem ser válidas. A comparação não é realizada por LLM e não equivale a correção automática. Uma revisão humana/técnica continua necessária.

Os roteiros foram elaborados a partir do catálogo e dos arquivos iniciais do repositório consultados durante o desenvolvimento. Algumas rotas, validações e consultas já existem: o participante deve inspecionar, testar e justificar preservação ou melhoria, em vez de modificar código apenas para produzir um commit. Desafios avançados continuam sendo propostas de prática, não soluções executadas e aprovadas uma a uma.

## 3. Biblioteca de revisão

Em cada modo, a entrega disponibiliza as referências naquela área. Basta abrir **BIBLIOTECA DE REVISÃO** ou a devolutiva de uma folha entregue. Os itens não concluídos permanecem bloqueados na interface desse modo. Com 50 entregas naquele modo, o botão de baixar caderno completo gera Markdown com as referências de todo o catálogo. Os exemplos são material de estudo, não um gabarito único. O caderno da demonstração é explicitamente marcado como não comprobatório. O bloqueio é pedagógico, não mecanismo de segurança: os exemplos são distribuídos no código local.

Uma futura publicação no GitHub pode divulgar o caderno ou um link de consulta após a avaliação, se o autor decidir. Não foi criado link público nesta iteração.

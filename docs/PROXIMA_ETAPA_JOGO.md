# Próxima etapa: Improve_ME como experiência visual em formato de jogo

**Status:** a interface visual foi implementada em `game/` (versão 4.5). A sincronização com GitHub Projects continua como proposta.

## Visão da experiência
Na entrada, o participante vê uma empresa de tecnologia fictícia e escolhe uma das cinco áreas — Front-end, Back-end, Testes/QA, DevOps ou Banco de Dados. Recebe uma apresentação de boas-vindas e um quadro com 10 missões progressivas daquela área. Cada missão representa uma demanda da empresa, com contexto, personagens, critérios de aceite e possibilidade de conversar com colegas.

A interface atual é uma aplicação web em JavaScript com servidor local Python. O projeto oferece `training/catalog.json` como fonte dos 50 desafios e ambientes básicos em `labs/`.

## É tecnicamente possível sincronizar com GitHub?
**Sim.** O fluxo planejado é:

1. **Escolha local:** usuário escolhe área e desafio; a aplicação exibe contexto e pede autorização para usar IA e para acessar o GitHub.
2. **Login e escopos:** autenticação segura via GitHub App com acesso mínimo, ou fluxo OAuth autorizado, com token mantido somente no backend. **Nunca incluir token no navegador, commits ou prompts.**
3. **Criar Issue:** depois que o usuário confirmar, o backend chama a API de Issues e guarda o número/URL; evitar duplicação com chave de idempotência por participante e desafio.
4. **Adicionar ao Projects:** se o usuário tiver concedido permissões específicas ao Project, a aplicação adiciona a Issue como item de um GitHub Projects v2 e atualiza o campo Status usando API REST/GraphQL. Colunas sugeridas: Backlog, A fazer, Em andamento, Em revisão, Concluído.
5. **Execução e evidências:** usuário trabalha no repositório, abre branch e PR; webhooks/consultas refletem o estado real na interface, sem declarar conclusão somente porque a IA disse que concluiu.
6. **Conclusão:** testes e revisão validam a missão; o usuário confirma a mudança de status e recebe feedback. Créditos, pontos e desbloqueios podem ser uma camada visual, não prova científica de aprendizagem.

## Limites importantes
- **Ainda não existe sincronização automática com GitHub Projects.** O CLI atual é offline; o template de Issue permite criação manual. O servidor local fornece delegação opcional por token, mediante autorização, mas não sincroniza o Projects.
- OAuth não autoriza ações ilimitadas: cada operação sensível deve solicitar permissão e mostrar o que será modificado.
- Integração requer verificação de escopos, usuário/repositório, tratamento de falhas/repetições, rate limit e revisão de privacidade.
- Copilot é a interface possível para personagens generativos, **após autorização do usuário**; trocar de papel e conversar não significa conceder permissão para modificar código.
- Para pesquisa, sessões e decisões exigem registro transparente e procedimentos éticos com o orientador.

## Critérios de sucesso da etapa visual
- Selecionar uma área e visualizar exatamente 10 desafios.
- Criar a Issue correspondente **após confirmação**, com ligação ao desafio escolhido.
- Incluir/mover o item no Project autorizado e apresentar feedback de erro se não houver permissão.
- Demonstrar um diálogo generativo com limites de papel e consentimento explícito.
- Receber atualização real de PR e CI; não marcar Concluído sem verificação.
- Usar participantes voluntários e avaliar realismo, orientação, autonomia e clareza, com instrumentos previamente definidos.

Fontes técnicas oficiais: [Projects via API](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-api-to-manage-projects) e [criação de Issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue).

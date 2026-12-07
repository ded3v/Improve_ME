# Como usar um copiloto na empresa virtual Improve_ME

## O que funciona nesta etapa
O repositório contém 50 desafios, ambientes de prática, um seletor em Python e **instruções para GitHub Copilot**. Os ciclos CI-001 e INC-002 já foram demonstrados e verificados tecnicamente. **Não há um servidor multiagente generativo executando no projeto**: o modo atual de `colleagues.py` continua baseado em regras. Para conversas generativas, o estagiário utiliza o Copilot **manualmente**, em ambiente e conta sob seu controle.

## Consentimento e responsabilidade
1. O estudante escolhe a área e o desafio. Ele deve **autorizar expressamente** o uso de um copiloto naquela sessão; sem autorização, só será gerado o chamado manual.
2. Antes de abrir o Copilot, o usuário verifica a conta e as permissões. A simulação usa somente personagens, dados, endpoints e sistemas **fictícios**.
3. O copiloto **não tem autorização implícita** para alterar arquivos, executar comandos, criar Issues, publicar commits ou fazer push. Cada ação de escrita exige revisão e aprovação específica do usuário.
4. Não enviar senhas, tokens, informações pessoais de terceiros, código proprietário, logs de empresa real ou acessos de produção.
5. O estudante registra ao final quais prompts foram usados, o que aproveitou, o que rejeitou e como conferiu tecnicamente os resultados. Não atribuir à IA tarefas realizadas pelo participante nem vice-versa.

## Primeiro uso no VS Code
- Clone `https://github.com/ded3v/Improve_ME`, abra a pasta no VS Code e ative o GitHub Copilot Chat, quando disponível na sua conta.
- Execute `python -m training.cli areas` e `python -m training.cli listar --area FRONT`.
- Escolha, por exemplo, `python -m training.cli iniciar FRONT-01 --autorizar-ia`. Alternativamente, execute sem a flag e responda à pergunta de autorização. O roteiro é criado em `training/sessoes_local/`, ignorado pelo Git.
- Abra o chamado local, leia o contexto e cole o **prompt para o copiloto** na conversa. Para trocar de profissional, escolha o agente correspondente em `.github/agents/`, se sua versão do Copilot reconhecer os perfis, ou peça explicitamente que represente aquele papel.
- Primeiro pergunte, formule hipótese, investigue e execute os testes por conta própria. Em seguida registre um Issue (modelo já disponível), crie branch, abra PR e peça revisão.
- `--sem-ia` prepara o exercício sem solicitar ou autorizar qualquer interação de IA.

## Contrato de atuação dos personagens
**Mariana (gestora):** contextualiza a demanda e o impacto, sem revelar a solução.  
**Helena (Front-end):** orienta interface, acesso e usabilidade.  
**Miguel (Back-end):** orienta contratos HTTP, Python e depuração.  
**Carol (QA):** descreve reproduções e critérios de teste.  
**Bruno (DevOps):** mostra evidências de CI, Docker, logs e implantação.  
**Lívia (Banco de dados):** discute esquema, consultas, integridade e transações.  
**Rafael (revisor):** exige evidências, raciocínio e critérios de aceite, sem se confundir com o verificador automatizado.

Em todos os casos, o profissional só deve responder dentro de sua área e fornecer **até duas pistas graduais** antes de sugerir um caminho de investigação. Ele pode fazer perguntas e simular uma conversa, mas não deve afirmar que executou testes, alterou arquivos ou registrou Issues quando isso não aconteceu.

## Progresso e dificuldade
Os 10 níveis de cada área são uma **progressão didática planejada**, não uma dificuldade empiricamente calibrada. A execução de `python -m unittest discover -s training/tests -v` valida o catálogo e o seletor, **não todas as soluções dos 50 exercícios**. Cada desafio inclui seu próprio critério de aceite e exige revisão de evidências.

## Como reproduzir as demonstrações existentes
- CI-001: [Issue #1](https://github.com/ded3v/Improve_ME/issues/1), [PR #2](https://github.com/ded3v/Improve_ME/pull/2).
- INC-002: [Issue #3](https://github.com/ded3v/Improve_ME/issues/3), [PR #4](https://github.com/ded3v/Improve_ME/pull/4).
- Ambos representam situações fictícias, executadas com apoio de ChatGPT; não houve avaliação controlada com estudantes.

Referências técnicas: [instruções para Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions), [agentes personalizados](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-custom-agents), [aprovações](https://docs.github.com/en/copilot/responsible-use/agents).

# INC-002 — API indisponível em homologação

**Solicitante:** Mariana, gestora virtual. **Papel:** estagiário. **Prioridade simulada:** alta.

## Demanda
O QA informa que, depois de uma implantação com Docker Compose, a API Python deixou de responder pela URL de homologação. Investigue logs, configuração e reprodução. Consulte colegas antes de alterar o código. A causa exata não é revelada nesta Issue.

## Rotina proposta
1. Perguntar à gestora sobre impacto, prioridade e histórico.
2. Consultar QA sobre reprodução do problema.
3. Consultar DevOps sênior sobre logs e contêineres.
4. Registrar hipótese e justificativa na Issue; criar branch.
5. Corrigir a causa com alteração mínima; apresentar testes e pull request.
6. Pedir revisão e registrar evidências.

## Critérios de aceite
- HTTP 200 em http://localhost:8000/health via Docker Compose.
- Testes Python passam e rota desconhecida permanece 404.
- PR explica a causa e relaciona a Issue; execução do GitHub Actions aprovada.

**Transparência:** cenário ficcional elaborado com auxílio de ChatGPT; não há incidente de empresa real ou participação autônoma de estudante neste piloto.

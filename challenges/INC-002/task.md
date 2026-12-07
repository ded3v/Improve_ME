# INC-002 — Primeiro plantão acompanhado: API de homologação inacessível

**Solicitante:** Mariana, gestora fictícia de tecnologia  
**Papel:** estagiário recém-contratado, na primeira semana, acompanhado pela equipe  
**Prioridade:** moderada para o estagiário; o QA precisa do ambiente liberado  
**Ambiente:** homologação fictícia — nenhuma aplicação real ou produção é afetada.

## Boas-vindas e contexto
Você entrou há poucos dias na Improve_ME. Depois da apresentação da equipe, Mariana escolheu uma tarefa de diagnóstico que pode ser resolvida com orientação, sem pressionar um iniciante a administrar produção. O serviço Python está no ar, mas a equipe não consegue acessar `http://localhost:8000/health` após iniciar o Docker Compose.

## Sua demanda
Investigue a causa do erro, **sem receber a resposta pronta**, e apresente uma mudança pequena e verificável. Você pode consultar Mariana (impacto e prioridade), Carol (QA e reprodução) e Bruno (DevOps sênior e logs). Rafael fará a revisão técnica. O registro fica na Issue #3.

## Etapas sugeridas
1. Fazer perguntas para entender o impacto e como reproduzir a falha.
2. Ler `incident.log` e comparar `Dockerfile`, `compose.yaml` e `service.py`.
3. Registrar hipótese na Issue e criar uma branch para uma correção mínima.
4. Executar testes, abrir um pull request e solicitar revisão.
5. Registrar o que aprendeu, onde precisou de ajuda e quais verificações comprovam a entrega.

## Critérios de aceite
- `GET http://localhost:8000/health` retorna HTTP 200 com a API em Docker Compose.
- Três testes Python aprovados; rota inexistente permanece com HTTP 404.
- PR contém diagnóstico, alteração pequena e evidências verificáveis.

**Limite científico:** este roteiro foi criado e demonstrado com auxílio de ChatGPT. Os personagens atuais respondem por regras programadas; não houve aluno humano independente nem agentes LLM autônomos no piloto.

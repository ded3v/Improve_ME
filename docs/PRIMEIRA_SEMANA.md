# Primeiro dia de estágio na Improve_ME

Você foi contratado como **estagiário de tecnologia** em uma empresa fictícia. A equipe está reduzida e, sob supervisão, você poderá ajudar em demandas de áreas diferentes: Front-end, Back-end, QA, DevOps e Banco de Dados. Não existe obrigação de conhecer todas no primeiro dia: a progressão deve ser segura, do nível 1 ao 10.

## Fluxo básico
1. **Boas-vindas de Mariana:** explique sua área de interesse e o nível atual.
2. **Escolha da área:** `python -m training.cli areas`.
3. **Seleção de missão:** `python -m training.cli listar --area DEVOPS`.
4. **Autorização do copiloto:** `python -m training.cli iniciar DEVOPS-01`; leia a confirmação e decida se usará IA.
5. **Conversa com um profissional:** pergunte ao personagem indicado pela atividade e registre as pistas recebidas. Ele não deve fazer o trabalho por você.
6. **Investigação e entrega:** consulte arquivos, rode testes, documente causa, registre Issue e crie PR quando houver código.
7. **Revisão:** Rafael cobra evidências. Você registra dificuldades, feedback e o que aprendeu.

**Uso em outras áreas:** a sequência é a mesma. As 50 missões são selecionáveis de forma independente; as mais difíceis podem requerer conhecimentos prévios ou apoio humano.

**Importante:** há 50 roteiros **preparados para treinamento**, mas apenas CI-001 e INC-002 tiveram suas atividades técnicas executadas e verificadas no repositório até o presente estágio. Não afirmar que estudantes já concluíram as 50.

## Áreas e pontos de partida
- Front-end: `labs/frontend/index.html` (abrir no navegador).
- Back-end: `python labs/backend/service.py` (porta 8765).
- Testes: `python -m unittest discover -s labs/qa -v`.
- DevOps: `challenges/CI-001/`, `incidents/INC-002/` e `.github/workflows/`.
- Banco de Dados: `python labs/database/seed.py` (SQLite fictício local).

## Reconhecer os limites
O Copilot pode representar colegas com conversas abertas apenas quando ativado e autorizado no ambiente do usuário. O script `incidents/INC-002/colleagues.py` representa um diálogo **por regras**, não um serviço multiagente LLM. É proibido usar dados reais ou publicar alterações sem consentimento específico.

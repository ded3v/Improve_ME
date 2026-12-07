# INC-002 — Incidente de acesso à API Python

Exercício fictício de uma rotina de empresa. Leia a [demanda](../../challenges/INC-002/task.md). A configuração original contém uma falha proposital.

## Conversar com os colegas (modo de regras, sem LLM)
```bash
python incidents/INC-002/colleagues.py
```
Pergunte sobre prioridade a Mariana, sobre ambiente a Bruno e sobre reprodução a Carol.

## Investigar e testar
```bash
cat incidents/INC-002/incident.log
python -m unittest discover -s incidents/INC-002/tests -v
python tools/evaluate_inc002.py
docker compose -f incidents/INC-002/compose.yaml up -d --build
curl --fail http://localhost:8000/health
docker compose -f incidents/INC-002/compose.yaml down -v
```
O GitHub Actions executa o teste de contêiner no runner. O script Python `evaluate_inc002.py` verifica configuração e testes unitários, mas não substitui o teste real com Docker.

# Improve_ME — Empresa Virtual (protótipo APONTI)

Projeto experimental de simulação corporativa para prática de tecnologia. O participante humano atua como estagiário; personagens virtuais representam funções de gestora e revisor.

**Fase atual:** piloto técnico de uma tarefa CI/CD em Python, com falas-modelo pré-definidas e avaliação por testes automatizados. Não há integração com agentes LLM em tempo real, nem comprovação de aprendizagem. Construído com apoio de IA.

**Referências conceituais:** [TheAgentCompany](https://github.com/TheAgentCompany/TheAgentCompany) para tarefas/checkpoints/avaliação; [ChatDev](https://github.com/OpenBMB/ChatDev) para papéis e comunicação. Não foram instalados ou copiados os frameworks.

O cenário inicial **CI-001** contém uma falha proposital no workflow (diretório de testes inexistente). A branch de correção e o respectivo PR documentam a resolução.

## Como executar

```bash
python company.py demanda
python -m unittest discover -s checks -v  # falha esperada na versão inicial
python tools/evaluate.py                # falha esperada na versão inicial
# na branch de correção:
python -m unittest discover -s tests -v
python tools/evaluate.py
python company.py revisao
```

Consulte `challenges/CI-001/` para a tarefa e os checkpoints, `evidencias/` para as evidências locais e `research/` para limites e metodologia. GitHub Projects necessita configuração no site; o quadro em `project/kanban.md` é um plano, não substitui um Project criado.

# Ciclo CI-001 — evidências registradas no GitHub

**Data local do exercício:** 06/12/2026 (Recife, UTC−3).

## Demanda e correção
- [Issue #1 — solicitação do gestor fictício](https://github.com/ded3v/Improve_ME/issues/1) — encerrada após incorporação da correção.
- [Pull request #2 — diagnóstico, mudança e evidências](https://github.com/ded3v/Improve_ME/pull/2) — incorporado à `main`.
- Diferença funcional: workflow mudou descoberta de testes de `checks` para `tests`.

## Comprovação no GitHub Actions
- [Versão inicial — falhou](https://github.com/ded3v/Improve_ME/actions/runs/47723179735)
- [Pull request corrigido — sucesso](https://github.com/ded3v/Improve_ME/actions/runs/47723225237)
- [Branch main após merge — sucesso](https://github.com/ded3v/Improve_ME/actions/runs/47723257987)

## Comprovação local
- Três testes `unittest` passaram.
- `python tools/evaluate.py` retornou PASS.
- Registro anterior à publicação: [execucao_local.md](execucao_local.md).

## Limites da demonstração
O código, as falas-modelo e a documentação foram produzidos com assistência de ChatGPT.
Os personagens não utilizaram um LLM em tempo real. Não houve teste autônomo realizado por estagiário humano, nem avaliação de ganhos de aprendizagem. GitHub Projects ainda não foi criado; a proposta do quadro está em `project/kanban.md`.

# Critérios de avaliação do CI-001

1. O workflow deve apontar para `tests`.
2. A suíte de testes da aplicação deve passar.
3. Os testes não devem ser modificados apenas para forçar aprovação.
4. O diagnóstico e a correção devem constar no registro e no pull request.

O avaliador `tools/evaluate.py` verifica os itens 1 e 2. Os itens 3 e 4 exigem revisão do diff e da documentação.

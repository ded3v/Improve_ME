# Registro de execução do piloto CI-001 (06/12/2026)

**Tipo:** demonstração técnica com assistência de IA, executada em ambiente local antes da publicação no GitHub; não foi um experimento autônomo com estudante.

## Falha inicial reproduzida

Comando no workflow inicial:

```bash
python -m unittest discover -s checks -v
```

Diretório `checks` inexistente, configurado como falha controlada. O diretório existente de testes é `tests`.

## Correção

Na branch `feature/ci-001-corrigir-diretorio-testes`, alterou-se somente a linha de descoberta de testes no workflow:

```diff
- run: python -m unittest discover -s checks -v
+ run: python -m unittest discover -s tests -v
```

## Evidência observada localmente

```text
python -m unittest discover -s tests -v
test_rejects_empty_name ... ok
test_returns_healthy ... ok
test_returns_status_ok ... ok

Ran 3 tests
OK

python tools/evaluate.py
PASS: workflow aponta para 'tests' e todos os testes passaram.
```

O avaliador é um script Python separado dos diálogos simulados. Os resultados do GitHub Actions remoto e a revisão do PR devem ser conferidos separadamente antes de serem relatados como concluídos.

## Limites

Personagens com falas predeterminadas, sem execução de agentes generativos. A realização assistida por IA não equivale ao desempenho de um estagiário humano. Não comprova ganho de aprendizagem.

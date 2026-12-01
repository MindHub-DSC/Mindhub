# 13-07 — Matriz de evidências HTTP

Números obtidos em 01/12/2026, branch `feature/uc03-13-http-rest-client-verification` (base `472cdac`). Valores de materiais anteriores são históricos.

| Nível | Ferramenta | Executado? | Resultado obtido |
| --- | --- | --- | --- |
| Manual | REST Client (`.http`) | **Não** (extensão indisponível nesta execução) | Não foi possível verificar |
| Manual | `curl -i` | Sim, pontual | `GET /` 200; `/nao-existe` 404; `POST /servicos` com `{}` 400 |
| Automatizado | `run-checks.sh` | Sim | 15 ok, 0 falha, saída 0 |
| Automatizado | `run-checks.sh --durability` | Sim | 17 ok, 0 falha, saída 0 |
| Falha detectada | `BASE_URL=http://localhost:9` | Sim | 3 ok, 12 falhas, saída 1 |
| Testes | `pnpm build` / `pnpm lint` | Sim | saída 0 / saída 0 |
| Testes | `pnpm test` (suíte rápida) | Sim | 12 arquivos, **112 passam** (igual à linha de base do Material 12) |
| Testes | `pnpm test:e2e` (integração + E2E) | Sim, após conferir o banco | 6 arquivos, **35 passam** |

## Segurança da suíte E2E

Conferido antes de executar: `vitest.config.e2e.ts` usa `global-setup`, que chama `apontarParaBancoDeTeste()`. Ela exige `DB_TEST_NAME` terminado em `_test` e recusa se for igual ao `DB_NAME`. Os testes limpam só os dados que criaram. O banco de desenvolvimento não é tocado por essa suíte.

## Observações

- O log `Banco indisponível: ECONNREFUSED` na suíte rápida vem de um teste que simula a falha de armazenamento (503) e não indica problema; a suíte passou.
- Node v26.13.1 (projeto exige 24.x) e `pnpm` via `npx pnpm@12`: os resultados acima valem para esse ambiente.
- Evidência dos Materiais 11 e 12 relida nos guias: diff de `src/oferta/dominio`, `aplicacao`, `infra` e `database` contra `19cd672` **vazio**; `grep typeorm` e `infra` nos arquivos do núcleo e do Controller **sem linhas**; `SERVICOS_REPOSITORIO` ligado no módulo; `toEqual` fechado em `servicos.http.spec.ts`.

# 12-09 — Verificação pelo guia pós-atividade do Material 12

**Data:** 01/12/2026 · **Guia:** `docs/prompts/12-guia-verificacao-pos-atividade.md` · **Base:** `feature/144-uc03-contrato-http` (`472cdac`).

| Passo do guia | Conferência | Esperado | Obtido |
| --- | --- | --- | --- |
| 1. Cenário B (preservação) | `git diff` de `src/` e `test/` na branch auditada | vazio | Não reexecutado nesta verificação; o Material 12 registrou preservação em `12-05`/`12-08`. Contra a base `19cd672`, os arquivos de domínio, aplicação, infra e `database` estão **sem diff** |
| 1. Artefatos 11 e 12 | `12-01` a `12-08` | 8 arquivos | presentes em `docs/planejamento/uc03/` (branch `docs/material-12-uc03`); `11-01` a `11-08` em `docs/material-11-uc03` |
| 2. Imports indevidos | `grep typeorm` em `servico.ts`, `servicos.repositorio.ts`, `publicar-servico.ts`, `servicos.controller.ts` | sem linhas | **sem linhas** |
| 2. `infra` no Service e Controller | `grep infra` em `publicar-servico.ts` e `servicos.controller.ts` | sem linhas | **sem linhas** |
| 3. Providers | `oferta.module.ts` | `forFeature` e token ligado ao adaptador | `TypeOrmModule.forFeature([PerfilEspecialistaOrmEntity, ServicoOrmEntity])` e `provide: SERVICOS_REPOSITORIO` |
| 3. Dois mappers | `paraResposta` (HTTP) e `servico.mapper.ts` (persistência) | distintos | distintos |
| 4. Build e lint | `pnpm build`, `pnpm lint` | saída 0 | saída 0 e saída 0 |
| 5.1 Suíte rápida | `pnpm test` | números da linha de base do `12-01` | **112 passam**, idêntico à linha de base do Material 12 |
| 5.2 Persistência real | `pnpm test:e2e` | só banco de testes | 35 passam; `global-setup` exige `DB_TEST_NAME` terminado em `_test` e recusa o banco da aplicação |
| 5.3 E2E e segurança | abrir script e setup antes de rodar | confirmar banco | confirmado antes da execução (ver `13-07`) |

## Não feito

- O diff completo `git diff -- src/ test/` da branch do Material 12 não foi reexecutado; vale a comparação contra `19cd672` acima.
- Os itens de checklist de parecer (seção 6 do guia) não foram reavaliados artefato por artefato; só a existência dos arquivos foi conferida.

# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F01: testes unitários

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T18:54:36Z
- Commit de base: 43fa654
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 22568  - 01/12/2026, 15:54:36   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 22568  - 01/12/2026, 15:54:36   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  12 passed (12)
      Tests  114 passed (114)
   Start at  15:54:34
   Duration  1.65s (transform 691ms, setup 0ms, import 2.15s, tests 1.66s, environment 3ms)
```

## GREEN da F01: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T18:54:39Z
- Commit de base: 43fa654
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## GREEN da F01: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T18:54:41Z
- Commit de base: 43fa654
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```


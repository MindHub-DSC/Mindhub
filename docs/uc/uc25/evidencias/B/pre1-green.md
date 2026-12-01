# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN do PRE-1: testes unitários

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T18:51:06Z
- Commit de base: 54300e6
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 9424  - 01/12/2026, 15:51:05   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 9424  - 01/12/2026, 15:51:06   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  11 passed (11)
      Tests  113 passed (113)
   Start at  15:51:04
   Duration  1.52s (transform 620ms, setup 0ms, import 1.95s, tests 1.59s, environment 2ms)
```

## GREEN do PRE-1: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T18:51:09Z
- Commit de base: 54300e6
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## GREEN do PRE-1: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T18:51:10Z
- Commit de base: 54300e6
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```

## GREEN do PRE-1: integração e E2E (PostgreSQL temporário, com a migration)

- Comando: `pnpm test:e2e`
- Data e hora (UTC): 2026-12-01T18:51:19Z
- Commit de base: 54300e6
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run --config ./vitest.config.e2e.ts

 RUN  v4.1.11 <REPO>/mindhub-backend


 Test Files  5 passed (5)
      Tests  50 passed (50)
   Start at  15:51:11
   Duration  8.76s (transform 282ms, setup 322ms, import 2.34s, tests 4.80s, environment 0ms)
```


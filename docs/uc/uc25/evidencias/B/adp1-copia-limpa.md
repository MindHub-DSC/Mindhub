# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Cópia limpa (mindhub-backend, sem .env): pnpm build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:12:05Z
- Commit de base: 6ee46b2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## Cópia limpa (mindhub-backend, sem .env): pnpm lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:12:06Z
- Commit de base: 6ee46b2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```

## Cópia limpa (mindhub-backend, sem .env): pnpm test

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:12:09Z
- Commit de base: 6ee46b2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <TEMP>/uc25-wt/mindhub-backend

[Nest] 25436  - 01/12/2026, 16:12:08   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 12688  - 01/12/2026, 16:12:08   ERROR [Login] Consulta do login indisponível: connect ECONNREFUSED 10.0.0.5:5432 senha=segredo
[Nest] 25436  - 01/12/2026, 16:12:08   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  14 passed (14)
      Tests  134 passed (134)
   Start at  16:12:06
   Duration  2.23s (transform 828ms, setup 0ms, import 4.24s, tests 2.00s, environment 3ms)
```

## Cópia limpa (mindhub-backend, sem .env): pnpm test:e2e (banco temporário por variáveis do processo)

- Comando: `pnpm test:e2e`
- Data e hora (UTC): 2026-12-01T19:12:21Z
- Commit de base: 6ee46b2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run --config ./vitest.config.e2e.ts

 RUN  v4.1.11 <TEMP>/uc25-wt/mindhub-backend


 Test Files  6 passed (6)
      Tests  54 passed (54)
   Start at  16:12:10
   Duration  11.24s (transform 336ms, setup 426ms, import 3.45s, tests 6.02s, environment 1ms)
```


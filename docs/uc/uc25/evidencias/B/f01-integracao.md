# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Cópia limpa (mindhub-backend, sem .env): pnpm build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T18:55:45Z
- Commit de base: 8a9d572
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## Cópia limpa (mindhub-backend, sem .env): pnpm lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T18:55:46Z
- Commit de base: 8a9d572
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```

## Cópia limpa (mindhub-backend, sem .env): pnpm test

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T18:55:49Z
- Commit de base: 8a9d572
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <TEMP>/uc25-wt/mindhub-backend

[Nest] 25416  - 01/12/2026, 15:55:49   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 25416  - 01/12/2026, 15:55:49   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  12 passed (12)
      Tests  114 passed (114)
   Start at  15:55:47
   Duration  1.78s (transform 779ms, setup 0ms, import 2.40s, tests 1.53s, environment 2ms)
```

## Cópia limpa (mindhub-backend, sem .env): pnpm test:e2e (banco temporário por variáveis do processo)

- Comando: `pnpm test:e2e`
- Data e hora (UTC): 2026-12-01T18:55:59Z
- Commit de base: 8a9d572
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run --config ./vitest.config.e2e.ts

 RUN  v4.1.11 <TEMP>/uc25-wt/mindhub-backend


 Test Files  5 passed (5)
      Tests  50 passed (50)
   Start at  15:55:50
   Duration  9.11s (transform 279ms, setup 356ms, import 2.67s, tests 4.89s, environment 0ms)
```


# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN do ADP-2: testes unitários

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:33:24Z
- Commit de base: 84e39df
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 20448  - 01/12/2026, 16:33:24   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 21176  - 01/12/2026, 16:33:24   ERROR [Login] Consulta do login indisponível: connect ECONNREFUSED 10.0.0.5:5432 senha=segredo
[Nest] 20448  - 01/12/2026, 16:33:24   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  15 passed (15)
      Tests  138 passed (138)
   Start at  16:33:22
   Duration  2.56s (transform 784ms, setup 0ms, import 7.01s, tests 3.28s, environment 3ms)
```

## GREEN do ADP-2: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:33:28Z
- Commit de base: 84e39df
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## GREEN do ADP-2: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:33:29Z
- Commit de base: 84e39df
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```

## GREEN do ADP-2: integração e E2E

- Comando: `pnpm test:e2e`
- Data e hora (UTC): 2026-12-01T19:33:42Z
- Commit de base: 84e39df
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run --config ./vitest.config.e2e.ts

 RUN  v4.1.11 <REPO>/mindhub-backend


 Test Files  6 passed (6)
      Tests  54 passed (54)
   Start at  16:33:30
   Duration  11.77s (transform 334ms, setup 453ms, import 3.28s, tests 6.47s, environment 1ms)
```


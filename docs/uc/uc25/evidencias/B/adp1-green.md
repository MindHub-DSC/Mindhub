# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN do ADP-1: testes unitários

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:11:07Z
- Commit de base: 372079b
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 12052  - 01/12/2026, 16:11:07   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 5208  - 01/12/2026, 16:11:07   ERROR [Login] Consulta do login indisponível: connect ECONNREFUSED 10.0.0.5:5432 senha=segredo
[Nest] 12052  - 01/12/2026, 16:11:07   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  14 passed (14)
      Tests  134 passed (134)
   Start at  16:11:05
   Duration  1.87s (transform 659ms, setup 0ms, import 3.79s, tests 2.24s, environment 2ms)
```

## GREEN do ADP-1: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:11:10Z
- Commit de base: 372079b
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## GREEN do ADP-1: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:11:12Z
- Commit de base: 372079b
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```

## GREEN do ADP-1: integração e E2E (PostgreSQL temporário)

- Comando: `pnpm test:e2e`
- Data e hora (UTC): 2026-12-01T19:11:24Z
- Commit de base: 372079b
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run --config ./vitest.config.e2e.ts

 RUN  v4.1.11 <REPO>/mindhub-backend


 Test Files  6 passed (6)
      Tests  54 passed (54)
   Start at  16:11:12
   Duration  11.21s (transform 357ms, setup 423ms, import 3.43s, tests 6.03s, environment 0ms)
```


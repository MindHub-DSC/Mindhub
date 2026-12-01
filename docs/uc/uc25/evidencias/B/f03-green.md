# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F03: testes unitários

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T18:59:12Z
- Commit de base: e2c5ab5
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 12488  - 01/12/2026, 15:59:12   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 12488  - 01/12/2026, 15:59:12   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  12 passed (12)
      Tests  120 passed (120)
   Start at  15:59:10
   Duration  1.88s (transform 761ms, setup 0ms, import 2.57s, tests 1.75s, environment 2ms)
```

## GREEN da F03: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T18:59:16Z
- Commit de base: e2c5ab5
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## GREEN da F03: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T18:59:17Z
- Commit de base: e2c5ab5
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```


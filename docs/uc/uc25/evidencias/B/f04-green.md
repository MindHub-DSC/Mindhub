# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F04: testes unitários

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:01:06Z
- Commit de base: 97134dc
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 23064  - 01/12/2026, 16:01:06   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 23064  - 01/12/2026, 16:01:06   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  12 passed (12)
      Tests  121 passed (121)
   Start at  16:01:05
   Duration  1.72s (transform 661ms, setup 0ms, import 2.17s, tests 1.71s, environment 2ms)
```

## GREEN da F04: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:01:10Z
- Commit de base: 97134dc
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## GREEN da F04: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:01:11Z
- Commit de base: 97134dc
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```


# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F02: testes unitários

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T18:56:34Z
- Commit de base: 31e4ca0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 11400  - 01/12/2026, 15:56:34   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 11400  - 01/12/2026, 15:56:34   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  12 passed (12)
      Tests  117 passed (117)
   Start at  15:56:32
   Duration  1.68s (transform 668ms, setup 0ms, import 2.26s, tests 1.65s, environment 2ms)
```

## GREEN da F02: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T18:56:37Z
- Commit de base: 31e4ca0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## GREEN da F02: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T18:56:38Z
- Commit de base: 31e4ca0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```


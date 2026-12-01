# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F07: testes unitários

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:06:35Z
- Commit de base: 0e1c818
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 2060  - 01/12/2026, 16:06:35   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 2060  - 01/12/2026, 16:06:35   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  12 passed (12)
      Tests  124 passed (124)
   Start at  16:06:34
   Duration  1.66s (transform 677ms, setup 0ms, import 2.16s, tests 1.69s, environment 2ms)
```

## GREEN da F07: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:06:39Z
- Commit de base: 0e1c818
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## GREEN da F07: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:06:40Z
- Commit de base: 0e1c818
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```


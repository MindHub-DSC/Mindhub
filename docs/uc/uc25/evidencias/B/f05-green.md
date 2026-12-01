# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F05: testes unitários

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:02:59Z
- Commit de base: b1b070d
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 6740  - 01/12/2026, 16:02:58   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 6740  - 01/12/2026, 16:02:59   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  12 passed (12)
      Tests  122 passed (122)
   Start at  16:02:57
   Duration  1.63s (transform 666ms, setup 0ms, import 2.07s, tests 1.67s, environment 2ms)
```

## GREEN da F05: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:03:02Z
- Commit de base: b1b070d
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## GREEN da F05: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:03:03Z
- Commit de base: b1b070d
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```


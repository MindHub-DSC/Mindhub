# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F06: testes unitários

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:04:53Z
- Commit de base: 4c887c0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 2500  - 01/12/2026, 16:04:53   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 2500  - 01/12/2026, 16:04:53   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  12 passed (12)
      Tests  123 passed (123)
   Start at  16:04:51
   Duration  1.75s (transform 883ms, setup 0ms, import 2.41s, tests 1.66s, environment 2ms)
```

## GREEN da F06: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:04:56Z
- Commit de base: 4c887c0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ nest build
```

## GREEN da F06: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:04:58Z
- Commit de base: 4c887c0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint --type-aware src/ test/
```


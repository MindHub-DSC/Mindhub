# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Linha de base do frontend na main: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:13:12Z
- Commit de base: fd43e32
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ tsc -b && vite build
vite v8.4.0 building client environment for production...
transforming...
✓ 27 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.47 kB │ gzip:  0.30 kB
dist/assets/index-D5o-LcyO.css    0.63 kB │ gzip:  0.36 kB
dist/assets/index-DmZvibl3.js   259.44 kB │ gzip: 82.48 kB

✓ built in 203ms
```

## Linha de base do frontend na main: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:13:13Z
- Commit de base: fd43e32
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint
```

## Linha de base do frontend na main: testes

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:13:16Z
- Commit de base: fd43e32
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend


 Test Files  3 passed (3)
      Tests  9 passed (9)
   Start at  16:13:13
   Duration  2.17s (environment 71%, setup 22%, tests 3%, import 2%, transform 1%, worker 1%)
```


# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F13: testes

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:28:27Z
- Commit de base: 9b57ae0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend


 Test Files  3 passed (3)
      Tests  20 passed (20)
   Start at  16:28:20
   Duration  7.03s (tests 62%, environment 27%, setup 7%, import 3%, transform 1%)
```

## GREEN da F13: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:28:29Z
- Commit de base: 9b57ae0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ tsc -b && vite build
vite v8.4.0 building client environment for production...
transforming...
✓ 28 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.47 kB │ gzip:  0.30 kB
dist/assets/index-D5o-LcyO.css    0.63 kB │ gzip:  0.36 kB
dist/assets/index-BgiplXF1.js   260.15 kB │ gzip: 82.81 kB

✓ built in 176ms
```

## GREEN da F13: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:28:30Z
- Commit de base: 9b57ae0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint
```


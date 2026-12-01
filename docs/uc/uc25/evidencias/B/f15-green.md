# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F15: testes

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:17:15Z
- Commit de base: 89f5a22
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend


 Test Files  3 passed (3)
      Tests  10 passed (10)
   Start at  16:17:12
   Duration  2.49s (environment 49%, tests 29%, setup 15%, import 5%, transform 2%, worker 1%)
```

## GREEN da F15: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:17:16Z
- Commit de base: 89f5a22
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
dist/assets/index-BEInkcYf.js   259.76 kB │ gzip: 82.61 kB

✓ built in 164ms
```

## GREEN da F15: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:17:17Z
- Commit de base: 89f5a22
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint
```


# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F12: testes

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:26:00Z
- Commit de base: 0fd5c53
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend


 Test Files  3 passed (3)
      Tests  17 passed (17)
   Start at  16:25:55
   Duration  5.25s (tests 54%, environment 34%, setup 8%, import 3%, transform 1%, worker 1%)
```

## GREEN da F12: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:26:01Z
- Commit de base: 0fd5c53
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
dist/assets/index-qN31bCGZ.js   260.07 kB │ gzip: 82.76 kB

✓ built in 177ms
```

## GREEN da F12: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:26:02Z
- Commit de base: 0fd5c53
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint
```


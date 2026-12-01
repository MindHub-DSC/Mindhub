# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F11: testes (com a caracterização)

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:24:21Z
- Commit de base: ad4dab1
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend


 Test Files  3 passed (3)
      Tests  16 passed (16)
   Start at  16:24:16
   Duration  4.84s (tests 48%, environment 32%, setup 14%, import 4%, transform 2%, worker 1%)
```

## GREEN da F11: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:24:22Z
- Commit de base: ad4dab1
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
dist/assets/index-BrwCKaWE.js   260.06 kB │ gzip: 82.76 kB

✓ built in 143ms
```

## GREEN da F11: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:24:23Z
- Commit de base: ad4dab1
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint
```


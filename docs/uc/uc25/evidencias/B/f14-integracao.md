# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Cópia limpa (frontend, sem .env): pnpm build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:31:48Z
- Commit de base: 03176dc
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
dist/assets/index-Cv2i-Q1U.js   260.22 kB │ gzip: 82.84 kB

✓ built in 164ms
```

## Cópia limpa (frontend, sem .env): pnpm lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:31:49Z
- Commit de base: 03176dc
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint
```

## Cópia limpa (frontend, sem .env): pnpm test

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:31:57Z
- Commit de base: 03176dc
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v5.1.2 <TEMP>/uc25-wt/frontend


 Test Files  3 passed (3)
      Tests  22 passed (22)
   Start at  16:31:50
   Duration  7.07s (tests 62%, environment 26%, setup 7%, import 2%, transform 2%, worker 1%)
```


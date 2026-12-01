# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Cópia limpa (frontend, sem .env): pnpm build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:15:06Z
- Commit de base: 645bc3e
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
dist/assets/index-B7ZQn_nD.js   259.71 kB │ gzip: 82.58 kB

✓ built in 132ms
```

## Cópia limpa (frontend, sem .env): pnpm lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:15:07Z
- Commit de base: 645bc3e
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint
```

## Cópia limpa (frontend, sem .env): pnpm test

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:15:10Z
- Commit de base: 645bc3e
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v5.1.2 <TEMP>/uc25-wt/frontend


 Test Files  3 passed (3)
      Tests  9 passed (9)
   Start at  16:15:08
   Duration  1.83s (environment 55%, tests 20%, setup 14%, import 5%, transform 4%, worker 1%)
```


# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F10: testes

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:21:54Z
- Commit de base: 158d469
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend


 Test Files  3 passed (3)
      Tests  14 passed (14)
   Start at  16:21:50
   Duration  3.89s (tests 47%, environment 37%, setup 10%, import 4%, transform 1%)
```

## GREEN da F10: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:21:55Z
- Commit de base: 158d469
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
dist/assets/index-BdYG4-Iu.js   259.99 kB │ gzip: 82.72 kB

✓ built in 167ms
```

## GREEN da F10: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:21:56Z
- Commit de base: 158d469
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint
```


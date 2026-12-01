# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## GREEN da F11: testes

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:23:31Z
- Commit de base: f133607
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend


 Test Files  3 passed (3)
      Tests  15 passed (15)
   Start at  16:23:26
   Duration  4.34s (tests 49%, environment 36%, setup 10%, import 3%, transform 1%, worker 1%)
```

## GREEN da F11: build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:23:33Z
- Commit de base: f133607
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

✓ built in 187ms
```

## GREEN da F11: lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:23:34Z
- Commit de base: f133607
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint
```


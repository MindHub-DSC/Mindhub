# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: MUTANTE EQUIVALENTE no DOM: sem trim no e-mail (o input type=email já descarta espaços nas pontas)

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:20:20Z
- Commit de base: 7d7d760
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text

 RUN  v5.1.2 <REPO>/frontend


 Test Files  1 passed (1)
      Tests  8 passed (8)
   Start at  16:20:17
   Duration  3.22s (tests 68%, environment 22%, setup 5%, import 4%, transform 1%)
```


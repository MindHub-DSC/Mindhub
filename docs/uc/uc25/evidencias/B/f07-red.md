# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F07

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:06:11Z
- Commit de base: 707d821
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (11 tests | 1 failed) 16ms
     × should report a failure without the cause when the lookup fails (CA07) 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should report a failure without the cause when the lookup fails (CA07)
AssertionError: expected Error: connect ECONNREFUSED 10.0.0.5:5432… to be an instance of ConsultaIndisponivel
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:162:18
    160|       .catch((e: unknown) => e);
    161|
    162|     expect(erro).toBeInstanceOf(ConsultaIndisponivel);
       |                  ^
    163|     const mensagem = (erro as Error).message;
    164|     expect(mensagem).not.toContain('ECONNREFUSED');

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  16:06:10
   Duration  272ms (transform 56ms, setup 0ms, import 76ms, tests 16ms, environment 0ms)
```


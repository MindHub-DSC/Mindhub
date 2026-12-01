# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F05

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:02:26Z
- Commit de base: a4e147d
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (9 tests | 1 failed) 12ms
     × should reject with the same error when the email is unknown (CA05) 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject with the same error when the email is unknown (CA05)
AssertionError: expected TypeError: Cannot read properties of null… to be an instance of CredenciaisInvalidas
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:117:33
    115|       .catch((erro: unknown) => erro);
    116|
    117|     expect(porEmailInexistente).toBeInstanceOf(CredenciaisInvalidas);
       |                                 ^
    118|     expect((porEmailInexistente as Error).message).toBe(
    119|       (porSenhaErrada as Error).message,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  16:02:25
   Duration  280ms (transform 47ms, setup 0ms, import 64ms, tests 12ms, environment 0ms)
```


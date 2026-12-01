# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F03

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:58:56Z
- Commit de base: a485db5
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (7 tests | 2 failed) 15ms
     × should reject the login when a field exceeds the limit (CA03): e-mail com 255 caracteres 5ms
     × should reject the login when a field exceeds the limit (CA03): senha com 129 caracteres 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field exceeds the limit (CA03): e-mail com 255 caracteres
AssertionError: expected TypeError: Cannot read properties of null… to be an instance of DadosDeLoginInvalidos
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:60:8
     58|       await expect(
     59|         cenario.servico.executar({ email, senha }),
     60|       ).rejects.toBeInstanceOf(DadosDeLoginInvalidos);
       |        ^
     61|
     62|       expect(cenario.buscas).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field exceeds the limit (CA03): senha com 129 caracteres
AssertionError: promise resolved "{ …(2) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "accessToken": "token-de:0f65d27e-9636-45c4-8fbe-52f2a7db3f72",
+   "usuario": {
+     "email": "ana@example.com",
+     "id": "0f65d27e-9636-45c4-8fbe-52f2a7db3f72",
+     "nome": "Ana",
+   },
  }

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:60:8
     58|       await expect(
     59|         cenario.servico.executar({ email, senha }),
     60|       ).rejects.toBeInstanceOf(DadosDeLoginInvalidos);
       |        ^
     61|
     62|       expect(cenario.buscas).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 5 passed (7)
   Start at  15:58:55
   Duration  277ms (transform 44ms, setup 0ms, import 61ms, tests 15ms, environment 0ms)
```


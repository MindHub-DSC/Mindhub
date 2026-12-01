# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F04

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:00:48Z
- Commit de base: 2897725
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (8 tests | 1 failed) 14ms
     × should reject the login when the password is wrong (CA04) 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when the password is wrong (CA04)
AssertionError: promise resolved "{ …(2) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "accessToken": "token-de:3a54b68a-4077-4613-b77f-de4801259d18",
+   "usuario": {
+     "email": "ana@example.com",
+     "id": "3a54b68a-4077-4613-b77f-de4801259d18",
+     "nome": "Ana",
+   },
  }

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:96:6
     94|         senha: 'senha-errada-2',
     95|       }),
     96|     ).rejects.toBeInstanceOf(CredenciaisInvalidas);
       |      ^
     97|
     98|     expect(cenario.hash.conferidos).toEqual([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
   Start at  16:00:47
   Duration  262ms (transform 50ms, setup 0ms, import 70ms, tests 14ms, environment 0ms)
```


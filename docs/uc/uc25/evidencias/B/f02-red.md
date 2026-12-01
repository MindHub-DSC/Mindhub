# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F02

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:56:17Z
- Commit de base: 8a9d572
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (4 tests | 3 failed) 12ms
     × should reject the login when a field is empty (CA02): e-mail vazio 5ms
     × should reject the login when a field is empty (CA02): e-mail só com espaços 1ms
     × should reject the login when a field is empty (CA02): senha vazia 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field is empty (CA02): e-mail vazio
 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field is empty (CA02): e-mail só com espaços
AssertionError: expected TypeError: Cannot read properties of null… to be an instance of DadosDeLoginInvalidos
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:40:8
     38|       await expect(
     39|         cenario.servico.executar({ email, senha }),
     40|       ).rejects.toBeInstanceOf(DadosDeLoginInvalidos);
       |        ^
     41|
     42|       expect(cenario.buscas).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field is empty (CA02): senha vazia
AssertionError: promise resolved "{ …(2) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "accessToken": "token-de:a61440ef-008d-4d7e-ada8-836348bd6750",
+   "usuario": {
+     "email": "ana@example.com",
+     "id": "a61440ef-008d-4d7e-ada8-836348bd6750",
+     "nome": "Ana",
+   },
  }

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:40:8
     38|       await expect(
     39|         cenario.servico.executar({ email, senha }),
     40|       ).rejects.toBeInstanceOf(DadosDeLoginInvalidos);
       |        ^
     41|
     42|       expect(cenario.buscas).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 1 passed (4)
   Start at  15:56:17
   Duration  283ms (transform 41ms, setup 0ms, import 59ms, tests 12ms, environment 0ms)
```


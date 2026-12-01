# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F01

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:54:16Z
- Commit de base: cef386a
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (1 test | 1 failed) 13ms
     × should return the access token and the user when credentials are valid (CA01) 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should return the access token and the user when credentials are valid (CA01)
AssertionError: expected { accessToken: '', usuario: { …(3) } } to deeply equal { …(2) }

- Expected
+ Received

  {
-   "accessToken": "token-de:92e57a2e-d84c-400c-adbc-30c3bee1c88b",
+   "accessToken": "",
    "usuario": {
-     "email": "ana@example.com",
-     "id": "92e57a2e-d84c-400c-adbc-30c3bee1c88b",
-     "nome": "Ana",
+     "email": "",
+     "id": "",
+     "nome": "",
    },
  }

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:18:23
     16|     });
     17|
     18|     expect(resultado).toEqual({
       |                       ^
     19|       accessToken: `token-de:${ana.id}`,
     20|       usuario: { id: ana.id, nome: 'Ana', email: 'ana@example.com' },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed (1)
   Start at  15:54:16
   Duration  242ms (transform 43ms, setup 0ms, import 60ms, tests 13ms, environment 0ms)
```


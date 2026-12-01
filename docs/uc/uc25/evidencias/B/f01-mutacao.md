# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: credencial vazia

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:54:53Z
- Commit de base: d934b7f
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (1 test | 1 failed) 10ms
     × should return the access token and the user when credentials are valid (CA01) 8ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should return the access token and the user when credentials are valid (CA01)
AssertionError: expected { accessToken: '', usuario: { …(3) } } to deeply equal { …(2) }

- Expected
+ Received

@@ -1,7 +1,7 @@
  {
-   "accessToken": "token-de:e8a0594b-9870-4061-9f32-3545304d3049",
+   "accessToken": "",
    "usuario": {
      "email": "ana@example.com",
      "id": "e8a0594b-9870-4061-9f32-3545304d3049",
      "nome": "Ana",
    },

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
   Start at  15:54:52
   Duration  230ms (transform 35ms, setup 0ms, import 50ms, tests 10ms, environment 0ms)
```

## Mutação: nome da pessoa trocado

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:54:54Z
- Commit de base: d934b7f
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (1 test | 1 failed) 10ms
     × should return the access token and the user when credentials are valid (CA01) 8ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should return the access token and the user when credentials are valid (CA01)
AssertionError: expected { …(2) } to deeply equal { …(2) }

- Expected
+ Received

  {
    "accessToken": "token-de:02f420d9-880c-4579-ab3c-8cb02558aba9",
    "usuario": {
      "email": "ana@example.com",
      "id": "02f420d9-880c-4579-ab3c-8cb02558aba9",
-     "nome": "Ana",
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
   Start at  15:54:54
   Duration  231ms (transform 35ms, setup 0ms, import 51ms, tests 10ms, environment 0ms)
```

## Mutação: hash vaza na resposta

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:54:55Z
- Commit de base: d934b7f
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (1 test | 1 failed) 9ms
     × should return the access token and the user when credentials are valid (CA01) 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should return the access token and the user when credentials are valid (CA01)
AssertionError: expected { …(2) } to deeply equal { …(2) }

- Expected
+ Received

@@ -2,7 +2,8 @@
    "accessToken": "token-de:ee798b80-7b78-4805-a4be-9d923a457b82",
    "usuario": {
      "email": "ana@example.com",
      "id": "ee798b80-7b78-4805-a4be-9d923a457b82",
      "nome": "Ana",
+     "senhaHash": "hash-de:senha-correta-1",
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
   Start at  15:54:55
   Duration  232ms (transform 37ms, setup 0ms, import 54ms, tests 9ms, environment 0ms)
```


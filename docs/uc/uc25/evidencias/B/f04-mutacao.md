# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: conferência ignorada

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:01:12Z
- Commit de base: 9bd7459
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (8 tests | 1 failed) 13ms
     × should reject the login when the password is wrong (CA04) 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when the password is wrong (CA04)
AssertionError: promise resolved "{ …(2) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "accessToken": "token-de:7129624c-7fcc-4df2-b80a-9dfdf662ae2b",
+   "usuario": {
+     "email": "ana@example.com",
+     "id": "7129624c-7fcc-4df2-b80a-9dfdf662ae2b",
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
   Start at  16:01:12
   Duration  248ms (transform 44ms, setup 0ms, import 62ms, tests 13ms, environment 0ms)
```

## Mutação: conferência invertida

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:01:14Z
- Commit de base: 9bd7459
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (8 tests | 3 failed) 14ms
     × should return the access token and the user when credentials are valid (CA01) 4ms
     × should accept the login when the fields are exactly at the limit (CA03, characterization) 1ms
     × should reject the login when the password is wrong (CA04) 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should return the access token and the user when credentials are valid (CA01)
CredenciaisInvalidas: E-mail ou senha inválidos.
 ❯ EntrarComEmailESenha.executar src/identidade/aplicacao/entrar-com-email-e-senha.ts:47:13
     45|     );
     46|     if (confere) {
     47|       throw new CredenciaisInvalidas();
       |             ^
     48|     }
     49|     const accessToken = await this.emissor.emitir(usuario!.id);
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:17:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should accept the login when the fields are exactly at the limit (CA03, characterization)
CredenciaisInvalidas: E-mail ou senha inválidos.
 ❯ EntrarComEmailESenha.executar src/identidade/aplicacao/entrar-com-email-e-senha.ts:47:13
     45|     );
     46|     if (confere) {
     47|       throw new CredenciaisInvalidas();
       |             ^
     48|     }
     49|     const accessToken = await this.emissor.emitir(usuario!.id);
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:78:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when the password is wrong (CA04)
AssertionError: promise resolved "{ …(2) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "accessToken": "token-de:83f67e99-433f-4b52-82e1-b61a9b66acd2",
+   "usuario": {
+     "email": "ana@example.com",
+     "id": "83f67e99-433f-4b52-82e1-b61a9b66acd2",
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

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 5 passed (8)
   Start at  16:01:13
   Duration  273ms (transform 47ms, setup 0ms, import 66ms, tests 14ms, environment 0ms)
```

## Mutação: confere o e-mail no lugar da senha

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:01:15Z
- Commit de base: 9bd7459
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (8 tests | 3 failed) 14ms
     × should return the access token and the user when credentials are valid (CA01) 5ms
     × should accept the login when the fields are exactly at the limit (CA03, characterization) 1ms
     × should reject the login when the password is wrong (CA04) 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should return the access token and the user when credentials are valid (CA01)
CredenciaisInvalidas: E-mail ou senha inválidos.
 ❯ EntrarComEmailESenha.executar src/identidade/aplicacao/entrar-com-email-e-senha.ts:47:13
     45|     );
     46|     if (!confere) {
     47|       throw new CredenciaisInvalidas();
       |             ^
     48|     }
     49|     const accessToken = await this.emissor.emitir(usuario!.id);
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:17:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should accept the login when the fields are exactly at the limit (CA03, characterization)
CredenciaisInvalidas: E-mail ou senha inválidos.
 ❯ EntrarComEmailESenha.executar src/identidade/aplicacao/entrar-com-email-e-senha.ts:47:13
     45|     );
     46|     if (!confere) {
     47|       throw new CredenciaisInvalidas();
       |             ^
     48|     }
     49|     const accessToken = await this.emissor.emitir(usuario!.id);
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:78:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when the password is wrong (CA04)
AssertionError: expected [ { senha: 'ana@example.com', …(1) } ] to deeply equal [ { senha: 'senha-errada-2', …(1) } ]

- Expected
+ Received

  [
    {
      "hash": "hash-de:senha-correta-1",
-     "senha": "senha-errada-2",
+     "senha": "ana@example.com",
    },
  ]

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:98:37
     96|     ).rejects.toBeInstanceOf(CredenciaisInvalidas);
     97|
     98|     expect(cenario.hash.conferidos).toEqual([
       |                                     ^
     99|       { senha: 'senha-errada-2', hash: ana.senhaHash },
    100|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 5 passed (8)
   Start at  16:01:15
   Duration  249ms (transform 44ms, setup 0ms, import 61ms, tests 14ms, environment 0ms)
```


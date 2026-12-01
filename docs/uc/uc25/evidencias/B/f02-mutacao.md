# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: aceita e-mail só com espaços (sem trim)

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:57:09Z
- Commit de base: 8530a27
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (4 tests | 1 failed) 10ms
     × should reject the login when a field is empty (CA02): e-mail só com espaços 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field is empty (CA02): e-mail só com espaços
AssertionError: expected TypeError: Cannot read properties of null… to be an instance of DadosDeLoginInvalidos
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:40:8
     38|       await expect(
     39|         cenario.servico.executar({ email, senha }),
     40|       ).rejects.toBeInstanceOf(DadosDeLoginInvalidos);
       |        ^
     41|
     42|       expect(cenario.buscas).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  15:57:09
   Duration  244ms (transform 44ms, setup 0ms, import 61ms, tests 10ms, environment 0ms)
```

## Mutação: consulta antes de recusar

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:57:11Z
- Commit de base: 8530a27
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field is empty (CA02): e-mail vazio
AssertionError: expected [ '' ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "",
+ ]

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:42:30
     40|       ).rejects.toBeInstanceOf(DadosDeLoginInvalidos);
     41|
     42|       expect(cenario.buscas).toEqual([]);
       |                              ^
     43|       expect(cenario.hash.conferidos).toEqual([]);
     44|       expect(cenario.emitidos).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field is empty (CA02): e-mail só com espaços
AssertionError: expected [ '   ' ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "   ",
+ ]

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:42:30
     40|       ).rejects.toBeInstanceOf(DadosDeLoginInvalidos);
     41|
     42|       expect(cenario.buscas).toEqual([]);
       |                              ^
     43|       expect(cenario.hash.conferidos).toEqual([]);
     44|       expect(cenario.emitidos).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field is empty (CA02): senha vazia
AssertionError: expected [ 'ana@example.com' ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "ana@example.com",
+ ]

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:42:30
     40|       ).rejects.toBeInstanceOf(DadosDeLoginInvalidos);
     41|
     42|       expect(cenario.buscas).toEqual([]);
       |                              ^
     43|       expect(cenario.hash.conferidos).toEqual([]);
     44|       expect(cenario.emitidos).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 1 passed (4)
   Start at  15:57:10
   Duration  237ms (transform 41ms, setup 0ms, import 57ms, tests 13ms, environment 0ms)
```

## Mutação: senha vazia aceita

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:57:12Z
- Commit de base: 8530a27
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (4 tests | 1 failed) 11ms
     × should reject the login when a field is empty (CA02): senha vazia 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field is empty (CA02): senha vazia
AssertionError: promise resolved "{ …(2) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "accessToken": "token-de:59b8b82e-d749-459d-9e88-595b5e770afa",
+   "usuario": {
+     "email": "ana@example.com",
+     "id": "59b8b82e-d749-459d-9e88-595b5e770afa",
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

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  15:57:12
   Duration  241ms (transform 40ms, setup 0ms, import 58ms, tests 11ms, environment 0ms)
```


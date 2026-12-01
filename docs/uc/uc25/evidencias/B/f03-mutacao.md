# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: limite do e-mail exclusivo (>= 254)

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:59:26Z
- Commit de base: b3c8280
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (7 tests | 1 failed) 10ms
     × should accept the login when the fields are exactly at the limit (CA03, characterization) 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should accept the login when the fields are exactly at the limit (CA03, characterization)
DadosDeLoginInvalidos: Informe um e-mail e uma senha válidos.
 ❯ EntrarComEmailESenha.executar src/identidade/aplicacao/entrar-com-email-e-senha.ts:36:13
     34|       comando.senha.length > LIMITE_DA_SENHA
     35|     ) {
     36|       throw new DadosDeLoginInvalidos();
       |             ^
     37|     }
     38|     const usuario = await this.usuarios.buscarPorEmail(comando.email);
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:75:45

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  15:59:26
   Duration  246ms (transform 46ms, setup 0ms, import 64ms, tests 10ms, environment 0ms)
```

## Mutação: limite da senha exclusivo (>= 128)

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:59:28Z
- Commit de base: b3c8280
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (7 tests | 1 failed) 10ms
     × should accept the login when the fields are exactly at the limit (CA03, characterization) 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should accept the login when the fields are exactly at the limit (CA03, characterization)
DadosDeLoginInvalidos: Informe um e-mail e uma senha válidos.
 ❯ EntrarComEmailESenha.executar src/identidade/aplicacao/entrar-com-email-e-senha.ts:36:13
     34|       comando.senha.length >= LIMITE_DA_SENHA
     35|     ) {
     36|       throw new DadosDeLoginInvalidos();
       |             ^
     37|     }
     38|     const usuario = await this.usuarios.buscarPorEmail(comando.email);
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:75:45

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  15:59:27
   Duration  257ms (transform 48ms, setup 0ms, import 66ms, tests 10ms, environment 0ms)
```

## Mutação: limite do e-mail ignorado

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:59:29Z
- Commit de base: b3c8280
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (7 tests | 1 failed) 13ms
     × should reject the login when a field exceeds the limit (CA03): e-mail com 255 caracteres 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field exceeds the limit (CA03): e-mail com 255 caracteres
AssertionError: expected TypeError: Cannot read properties of null… to be an instance of DadosDeLoginInvalidos
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:60:8
     58|       await expect(
     59|         cenario.servico.executar({ email, senha }),
     60|       ).rejects.toBeInstanceOf(DadosDeLoginInvalidos);
       |        ^
     61|
     62|       expect(cenario.buscas).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  15:59:29
   Duration  254ms (transform 44ms, setup 0ms, import 63ms, tests 13ms, environment 0ms)
```

## Mutação: limite da senha ignorado

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T18:59:31Z
- Commit de base: b3c8280
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (7 tests | 1 failed) 13ms
     × should reject the login when a field exceeds the limit (CA03): senha com 129 caracteres 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject the login when a field exceeds the limit (CA03): senha com 129 caracteres
AssertionError: promise resolved "{ …(2) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "accessToken": "token-de:c79e26fb-578c-4b23-8d1c-b75d4aa6a0af",
+   "usuario": {
+     "email": "ana@example.com",
+     "id": "c79e26fb-578c-4b23-8d1c-b75d4aa6a0af",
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

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  15:59:30
   Duration  249ms (transform 47ms, setup 0ms, import 65ms, tests 13ms, environment 0ms)
```


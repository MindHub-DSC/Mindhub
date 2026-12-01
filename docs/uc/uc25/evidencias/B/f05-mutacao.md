# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: e-mail inexistente sem conferir senha

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:03:19Z
- Commit de base: 6926faf
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (9 tests | 1 failed) 11ms
     × should reject with the same error when the email is unknown (CA05) 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject with the same error when the email is unknown (CA05)
AssertionError: expected [] to have a length of 1 but got +0

- Expected
+ Received

- 1
+ 0

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:125:37
    123|     );
    124|     // RN02: uma senha é conferida mesmo sem usuário, para não revelar…
    125|     expect(cenario.hash.conferidos).toHaveLength(1);
       |                                     ^
    126|     expect(cenario.hash.conferidos[0]?.senha).toBe('qualquer-senha-3');
    127|     expect(cenario.emitidos).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  16:03:19
   Duration  240ms (transform 45ms, setup 0ms, import 62ms, tests 11ms, environment 0ms)
```

## Mutação: e-mail inexistente com outra recusa (só a primeira ocorrência)

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:03:20Z
- Commit de base: 6926faf
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (9 tests | 1 failed) 10ms
     × should reject with the same error when the email is unknown (CA05) 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should reject with the same error when the email is unknown (CA05)
AssertionError: expected DadosDeLoginInvalidos: Informe um e-mail … to be an instance of CredenciaisInvalidas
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
   Start at  16:03:20
   Duration  237ms (transform 43ms, setup 0ms, import 62ms, tests 10ms, environment 0ms)
```

## Mutação: e-mail inexistente não é recusado

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:03:22Z
- Commit de base: 6926faf
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (9 tests | 1 failed) 11ms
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
   Start at  16:03:21
   Duration  240ms (transform 45ms, setup 0ms, import 63ms, tests 11ms, environment 0ms)
```


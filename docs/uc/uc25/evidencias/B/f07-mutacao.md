# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: causa na mensagem

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:06:41Z
- Commit de base: 10371b6
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (11 tests | 1 failed) 11ms
     × should report a failure without the cause when the lookup fails (CA07) 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should report a failure without the cause when the lookup fails (CA07)
AssertionError: expected Error: connect ECONNREFUSED 10.0.0.5:5432… to be an instance of ConsultaIndisponivel
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:162:18
    160|       .catch((e: unknown) => e);
    161|
    162|     expect(erro).toBeInstanceOf(ConsultaIndisponivel);
       |                  ^
    163|     const mensagem = (erro as Error).message;
    164|     expect(mensagem).not.toContain('ECONNREFUSED');

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  16:06:41
   Duration  253ms (transform 50ms, setup 0ms, import 69ms, tests 11ms, environment 0ms)
```

## Mutação: causa descartada

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:06:43Z
- Commit de base: 10371b6
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (11 tests | 1 failed) 13ms
     × should report a failure without the cause when the lookup fails (CA07) 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should report a failure without the cause when the lookup fails (CA07)
AssertionError: expected undefined to be Error: connect ECONNREFUSED 10.0.0.5:5432… // Object.is equality

- Expected:
Error {
  "message": "connect ECONNREFUSED 10.0.0.5:5432 senha=segredo",
}

+ Received:
undefined

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:167:35
    165|     expect(mensagem).not.toContain('segredo');
    166|     expect(mensagem).not.toContain('ana@example.com');
    167|     expect((erro as Error).cause).toBe(causa);
       |                                   ^
    168|     expect(cenario.hash.conferidos).toEqual([]);
    169|     expect(cenario.emitidos).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  16:06:42
   Duration  247ms (transform 48ms, setup 0ms, import 68ms, tests 13ms, environment 0ms)
```

## Mutação: falha vira recusa de credenciais

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:06:44Z
- Commit de base: 10371b6
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (11 tests | 1 failed) 17ms
     × should report a failure without the cause when the lookup fails (CA07) 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should report a failure without the cause when the lookup fails (CA07)
AssertionError: expected CredenciaisInvalidas: E-mail ou senha inv… to be an instance of ConsultaIndisponivel
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:162:18
    160|       .catch((e: unknown) => e);
    161|
    162|     expect(erro).toBeInstanceOf(ConsultaIndisponivel);
       |                  ^
    163|     const mensagem = (erro as Error).message;
    164|     expect(mensagem).not.toContain('ECONNREFUSED');

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  16:06:44
   Duration  276ms (transform 54ms, setup 0ms, import 78ms, tests 17ms, environment 0ms)
```


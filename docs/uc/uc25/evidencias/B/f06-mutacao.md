# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: sem trim

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:04:59Z
- Commit de base: 8baf815
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (10 tests | 1 failed) 10ms
     × should accept the login when the email has uppercase or spaces (CA06) 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should accept the login when the email has uppercase or spaces (CA06)
CredenciaisInvalidas: E-mail ou senha inválidos.
 ❯ EntrarComEmailESenha.executar src/identidade/aplicacao/entrar-com-email-e-senha.ts:51:13
     49|       this.hashFicticio ??= this.hashDeSenha.gerar(randomUUID());
     50|       await this.hashDeSenha.conferir(comando.senha, await this.hashFi…
     51|       throw new CredenciaisInvalidas();
       |             ^
     52|     }
     53|     const confere = await this.hashDeSenha.conferir(
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:138:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  16:04:59
   Duration  241ms (transform 46ms, setup 0ms, import 63ms, tests 10ms, environment 0ms)
```

## Mutação: sem minúsculas

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:05:00Z
- Commit de base: 8baf815
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (10 tests | 1 failed) 11ms
     × should accept the login when the email has uppercase or spaces (CA06) 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should accept the login when the email has uppercase or spaces (CA06)
CredenciaisInvalidas: E-mail ou senha inválidos.
 ❯ EntrarComEmailESenha.executar src/identidade/aplicacao/entrar-com-email-e-senha.ts:51:13
     49|       this.hashFicticio ??= this.hashDeSenha.gerar(randomUUID());
     50|       await this.hashDeSenha.conferir(comando.senha, await this.hashFi…
     51|       throw new CredenciaisInvalidas();
       |             ^
     52|     }
     53|     const confere = await this.hashDeSenha.conferir(
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:138:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  16:05:00
   Duration  243ms (transform 44ms, setup 0ms, import 62ms, tests 11ms, environment 0ms)
```

## Mutação: resposta com o e-mail digitado

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:05:02Z
- Commit de base: 8baf815
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (10 tests | 1 failed) 13ms
     × should accept the login when the email has uppercase or spaces (CA06) 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should accept the login when the email has uppercase or spaces (CA06)
AssertionError: expected { …(3) } to deeply equal { …(3) }

- Expected
+ Received

  {
-   "email": "ana@example.com",
+   "email": "  ANA@Example.COM  ",
    "id": "503e1c89-afc2-4474-8a00-10e1c6bae054",
    "nome": "Ana",
  }

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:145:31
    143|     expect(cenario.buscas).toEqual(['ana@example.com']);
    144|     // A resposta traz o e-mail cadastrado, não o digitado.
    145|     expect(resultado.usuario).toEqual({
       |                               ^
    146|       id: ana.id,
    147|       nome: 'Ana',

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  16:05:01
   Duration  293ms (transform 47ms, setup 0ms, import 66ms, tests 13ms, environment 0ms)
```


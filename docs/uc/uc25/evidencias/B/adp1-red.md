# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED do ADP-1: testes unitários novos

- Comando: `pnpm exec vitest run test/unit/identidade/http-auth.spec.ts test/unit/identidade/jwt-emissor-de-credencial.spec.ts`
- Data e hora (UTC): 2026-12-01T19:10:28Z
- Commit de base: b0a918b
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

- 401
+ 200

 ❯ test/unit/identidade/http-auth.spec.ts:63:32
     61|       .send({ email: 'ninguem@example.com', senha: 'senha-errada-2' });
     62|
     63|     expect(senhaErrada.status).toBe(401);
       |                                ^
     64|     expect(desconhecido.status).toBe(401);
     65|     expect(desconhecido.body).toEqual(senhaErrada.body);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  test/unit/identidade/http-auth.spec.ts > POST /auth/login (contrato HTTP, sem banco) > should answer 400 for campo vazio (RF02)
 FAIL  test/unit/identidade/http-auth.spec.ts > POST /auth/login (contrato HTTP, sem banco) > should answer 400 for campo acima do limite (RF02)
AssertionError: expected 200 to be 400 // Object.is equality

- Expected
+ Received

- 400
+ 200

 ❯ test/unit/identidade/http-auth.spec.ts:90:29
     88|     const resposta = await http.post('/auth/login').send(corpo);
     89|
     90|     expect(resposta.status).toBe(400);
       |                             ^
     91|     expect(cenario.buscas).toEqual([]);
     92|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  test/unit/identidade/http-auth.spec.ts > POST /auth/login (contrato HTTP, sem banco) > should answer 503 without the cause when the lookup fails (RN04)
AssertionError: expected 200 to be 503 // Object.is equality

- Expected
+ Received

- 503
+ 200

 ❯ test/unit/identidade/http-auth.spec.ts:106:29
    104|       .send({ email: 'ana@example.com', senha: 'senha-correta-1' });
    105|
    106|     expect(resposta.status).toBe(503);
       |                             ^
    107|     expect(JSON.stringify(resposta.body)).not.toMatch(
    108|       /ECONNREFUSED|segredo|10\.0\.0\.5/,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  test/unit/identidade/jwt-emissor-de-credencial.spec.ts > JwtEmissorDeCredencial (P3) > should issue an HS256 token with only the user id as subject and one hour of validity (P3)
SyntaxError: Unexpected end of JSON input
 ❯ test/unit/identidade/jwt-emissor-de-credencial.spec.ts:16:12
     14|     const [cabecalho] = token.split('.');
     15|     expect(
     16|       JSON.parse(Buffer.from(cabecalho ?? '', 'base64url').toString()),
       |            ^
     17|     ).toMatchObject({ alg: 'HS256' });
     18|     const conteudo = await verificador.verifyAsync<{

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯


 Test Files  2 failed (2)
      Tests  6 failed | 4 passed (10)
   Start at  16:10:27
   Duration  1.07s (transform 116ms, setup 0ms, import 925ms, tests 265ms, environment 0ms)
```

## RED do ADP-1: integração e E2E novos (PostgreSQL temporário)

- Comando: `pnpm exec vitest run --config ./vitest.config.e2e.ts test/e2e/login.e2e-spec.ts test/integracao/usuarios.typeorm.spec.ts`
- Data e hora (UTC): 2026-12-01T19:10:31Z
- Commit de base: b0a918b
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
+ Received

- 200
+ 404

 ❯ test/e2e/login.e2e-spec.ts:47:29
     45|     const resposta = await login({ email: `  ${email.toUpperCase()}  `…
     46|
     47|     expect(resposta.status).toBe(200);
       |                             ^
     48|     expect(resposta.body.usuario).toEqual({ id, nome: 'Ana', email });
     49|     const verificador = new JwtService({ secret: process.env.JWT_SECRE…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  test/e2e/login.e2e-spec.ts > UC25 — Entrar com e-mail e senha (E2E, PostgreSQL) > should refuse a wrong password and an unknown email with the same 401 (RN01)
AssertionError: expected 404 to be 401 // Object.is equality

- Expected
+ Received

- 401
+ 404

 ❯ test/e2e/login.e2e-spec.ts:67:32
     65|     });
     66|
     67|     expect(senhaErrada.status).toBe(401);
       |                                ^
     68|     expect(desconhecido.status).toBe(401);
     69|     expect(desconhecido.body).toEqual(senhaErrada.body);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  test/e2e/login.e2e-spec.ts > UC25 — Entrar com e-mail e senha (E2E, PostgreSQL) > should refuse a user registered before the password existed (RN06)
AssertionError: expected 404 to be 401 // Object.is equality

- Expected
+ Received

- 401
+ 404

 ❯ test/e2e/login.e2e-spec.ts:83:29
     81|     const resposta = await login({ email, senha: 'qualquer-senha-1' });
     82|
     83|     expect(resposta.status).toBe(401);
       |                             ^
     84|   });
     85| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  test/integracao/usuarios.typeorm.spec.ts > Usuários (C1) — buscarPorEmail no PostgreSQL > should find the user by email, with the password hash, and return null when unknown (UC25)
TypeError: repositorio.buscarPorEmail is not a function
 ❯ test/integracao/usuarios.typeorm.spec.ts:94:38
     92|     await repositorio.adicionar(usuario);
     93|
     94|     const achado = await repositorio.buscarPorEmail(email);
       |                                      ^
     95|     const ausente = await repositorio.buscarPorEmail(
     96|       `nao-existe-${randomUUID()}@exemplo.test`,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  2 failed (2)
      Tests  4 failed | 2 passed (6)
   Start at  16:10:29
   Duration  2.64s (transform 237ms, setup 152ms, import 1.06s, tests 691ms, environment 0ms)
```


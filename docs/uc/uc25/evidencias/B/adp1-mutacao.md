# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: validade do token de 2 horas

- Comando: `pnpm exec vitest run test/unit/identidade/http-auth.spec.ts test/unit/identidade/jwt-emissor-de-credencial.spec.ts`
- Data e hora (UTC): 2026-12-01T19:11:37Z
- Commit de base: 6ee46b2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/jwt-emissor-de-credencial.spec.ts (2 tests | 1 failed) 15ms
     × should issue an HS256 token with only the user id as subject and one hour of validity (P3) 11ms
[Nest] 20884  - 01/12/2026, 16:11:37   ERROR [Login] Consulta do login indisponível: connect ECONNREFUSED 10.0.0.5:5432 senha=segredo

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/jwt-emissor-de-credencial.spec.ts > JwtEmissorDeCredencial (P3) > should issue an HS256 token with only the user id as subject and one hour of validity (P3)
AssertionError: expected 7200 to be 3600 // Object.is equality

- Expected
+ Received

- 3600
+ 7200

 ❯ test/unit/identidade/jwt-emissor-de-credencial.spec.ts:25:41
     23|     expect(Object.keys(conteudo).sort()).toEqual(['exp', 'iat', 'sub']…
     24|     expect(conteudo.sub).toBe(id);
     25|     expect(conteudo.exp - conteudo.iat).toBe(3600);
       |                                         ^
     26|   });
     27|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 9 passed (10)
   Start at  16:11:36
   Duration  1.11s (transform 122ms, setup 0ms, import 1.01s, tests 257ms, environment 0ms)
```

## Mutação: algoritmo HS384

- Comando: `pnpm exec vitest run test/unit/identidade/http-auth.spec.ts test/unit/identidade/jwt-emissor-de-credencial.spec.ts`
- Data e hora (UTC): 2026-12-01T19:11:39Z
- Commit de base: 6ee46b2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/jwt-emissor-de-credencial.spec.ts (2 tests | 1 failed) 19ms
     × should issue an HS256 token with only the user id as subject and one hour of validity (P3) 13ms
[Nest] 12104  - 01/12/2026, 16:11:39   ERROR [Login] Consulta do login indisponível: connect ECONNREFUSED 10.0.0.5:5432 senha=segredo

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/jwt-emissor-de-credencial.spec.ts > JwtEmissorDeCredencial (P3) > should issue an HS256 token with only the user id as subject and one hour of validity (P3)
AssertionError: expected { alg: 'HS384', typ: 'JWT' } to match object { alg: 'HS256' }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "alg": "HS256",
+   "alg": "HS384",
  }

 ❯ test/unit/identidade/jwt-emissor-de-credencial.spec.ts:17:7
     15|     expect(
     16|       JSON.parse(Buffer.from(cabecalho ?? '', 'base64url').toString()),
     17|     ).toMatchObject({ alg: 'HS256' });
       |       ^
     18|     const conteudo = await verificador.verifyAsync<{
     19|       sub: string;

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 9 passed (10)
   Start at  16:11:38
   Duration  1.10s (transform 123ms, setup 0ms, import 961ms, tests 289ms, environment 0ms)
```

## Mutação: login responde 201

- Comando: `pnpm exec vitest run test/unit/identidade/http-auth.spec.ts test/unit/identidade/jwt-emissor-de-credencial.spec.ts`
- Data e hora (UTC): 2026-12-01T19:11:41Z
- Commit de base: 6ee46b2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 25088  - 01/12/2026, 16:11:41   ERROR [Login] Consulta do login indisponível: connect ECONNREFUSED 10.0.0.5:5432 senha=segredo
 ❯ test/unit/identidade/http-auth.spec.ts (8 tests | 1 failed) 244ms
     × should answer 200 with the token and the user when the credentials are valid (RF01) 172ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/http-auth.spec.ts > POST /auth/login (contrato HTTP, sem banco) > should answer 200 with the token and the user when the credentials are valid (RF01)
AssertionError: expected 201 to be 200 // Object.is equality

- Expected
+ Received

- 200
+ 201

 ❯ test/unit/identidade/http-auth.spec.ts:44:29
     42|       .send({ email: 'ana@example.com', senha: 'senha-correta-1' });
     43|
     44|     expect(resposta.status).toBe(200);
       |                             ^
     45|     expect(resposta.body).toEqual({
     46|       accessToken: `token-de:${ana.id}`,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 9 passed (10)
   Start at  16:11:40
   Duration  1.05s (transform 127ms, setup 0ms, import 929ms, tests 254ms, environment 0ms)
```

## Mutação: recusa responde 403

- Comando: `pnpm exec vitest run test/unit/identidade/http-auth.spec.ts test/unit/identidade/jwt-emissor-de-credencial.spec.ts`
- Data e hora (UTC): 2026-12-01T19:11:43Z
- Commit de base: 6ee46b2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 12016  - 01/12/2026, 16:11:43   ERROR [Login] Consulta do login indisponível: connect ECONNREFUSED 10.0.0.5:5432 senha=segredo
 ❯ test/unit/identidade/http-auth.spec.ts (8 tests | 1 failed) 260ms
     × should answer 401 with the same body for a wrong password and an unknown email (RN01) 24ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/http-auth.spec.ts > POST /auth/login (contrato HTTP, sem banco) > should answer 401 with the same body for a wrong password and an unknown email (RN01)
AssertionError: expected 403 to be 401 // Object.is equality

- Expected
+ Received

- 401
+ 403

 ❯ test/unit/identidade/http-auth.spec.ts:63:32
     61|       .send({ email: 'ninguem@example.com', senha: 'senha-errada-2' });
     62|
     63|     expect(senhaErrada.status).toBe(401);
       |                                ^
     64|     expect(desconhecido.status).toBe(401);
     65|     expect(desconhecido.body).toEqual(senhaErrada.body);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 9 passed (10)
   Start at  16:11:42
   Duration  1.14s (transform 129ms, setup 0ms, import 1.02s, tests 270ms, environment 0ms)
```

## Mutação: 503 expõe a causa

- Comando: `pnpm exec vitest run test/unit/identidade/http-auth.spec.ts test/unit/identidade/jwt-emissor-de-credencial.spec.ts`
- Data e hora (UTC): 2026-12-01T19:11:46Z
- Commit de base: 6ee46b2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 24056  - 01/12/2026, 16:11:46   ERROR [Login] Consulta do login indisponível: connect ECONNREFUSED 10.0.0.5:5432 senha=segredo
 ❯ test/unit/identidade/http-auth.spec.ts (8 tests | 1 failed) 259ms
     × should answer 503 without the cause when the lookup fails (RN04) 13ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/http-auth.spec.ts > POST /auth/login (contrato HTTP, sem banco) > should answer 503 without the cause when the lookup fails (RN04)
AssertionError: expected '{"statusCode":503,"message":"connect …' not to match /ECONNREFUSED|segredo|10\.0\.0\.5/

- Expected:
/ECONNREFUSED|segredo|10\.0\.0\.5/

+ Received:
"{\"statusCode\":503,\"message\":\"connect ECONNREFUSED 10.0.0.5:5432 senha=segredo\"}"

 ❯ test/unit/identidade/http-auth.spec.ts:107:47
    105|
    106|     expect(resposta.status).toBe(503);
    107|     expect(JSON.stringify(resposta.body)).not.toMatch(
       |                                               ^
    108|       /ECONNREFUSED|segredo|10\.0\.0\.5/,
    109|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 9 passed (10)
   Start at  16:11:44
   Duration  1.07s (transform 118ms, setup 0ms, import 911ms, tests 269ms, environment 0ms)
```

## Mutação: schema aceita chave extra

- Comando: `pnpm exec vitest run test/unit/identidade/http-auth.spec.ts test/unit/identidade/jwt-emissor-de-credencial.spec.ts`
- Data e hora (UTC): 2026-12-01T19:11:48Z
- Commit de base: 6ee46b2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

[Nest] 5460  - 01/12/2026, 16:11:48   ERROR [Login] Consulta do login indisponível: connect ECONNREFUSED 10.0.0.5:5432 senha=segredo
 ❯ test/unit/identidade/http-auth.spec.ts (8 tests | 1 failed) 245ms
     × should answer 400 for chave extra (RF02) 13ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/http-auth.spec.ts > POST /auth/login (contrato HTTP, sem banco) > should answer 400 for chave extra (RF02)
AssertionError: expected 401 to be 400 // Object.is equality

- Expected
+ Received

- 400
+ 401

 ❯ test/unit/identidade/http-auth.spec.ts:90:29
     88|     const resposta = await http.post('/auth/login').send(corpo);
     89|
     90|     expect(resposta.status).toBe(400);
       |                             ^
     91|     expect(cenario.buscas).toEqual([]);
     92|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 9 passed (10)
   Start at  16:11:47
   Duration  1.05s (transform 110ms, setup 0ms, import 901ms, tests 257ms, environment 0ms)
```

## Mutação: busca por e-mail sempre vazia

- Comando: `pnpm exec vitest run --config ./vitest.config.e2e.ts test/e2e/login.e2e-spec.ts test/integracao/usuarios.typeorm.spec.ts`
- Data e hora (UTC): 2026-12-01T19:11:53Z
- Commit de base: 6ee46b2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/e2e/login.e2e-spec.ts (3 tests | 1 failed) 1420ms
     × should log in with the registered credentials and return a verifiable token (CA01) 487ms
 ❯ test/integracao/usuarios.typeorm.spec.ts (3 tests | 1 failed) 127ms
     × should find the user by email, with the password hash, and return null when unknown (UC25) 21ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/e2e/login.e2e-spec.ts > UC25 — Entrar com e-mail e senha (E2E, PostgreSQL) > should log in with the registered credentials and return a verifiable token (CA01)
AssertionError: expected 401 to be 200 // Object.is equality

- Expected
+ Received

- 200
+ 401

 ❯ test/e2e/login.e2e-spec.ts:47:29
     45|     const resposta = await login({ email: `  ${email.toUpperCase()}  `…
     46|
     47|     expect(resposta.status).toBe(200);
       |                             ^
     48|     expect(resposta.body.usuario).toEqual({ id, nome: 'Ana', email });
     49|     const verificador = new JwtService({ secret: process.env.JWT_SECRE…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  test/integracao/usuarios.typeorm.spec.ts > Usuários (C1) — buscarPorEmail no PostgreSQL > should find the user by email, with the password hash, and return null when unknown (UC25)
AssertionError: expected undefined to be '93f2efff-a9ae-4205-a547-f2f140a59114' // Object.is equality

- Expected:
"93f2efff-a9ae-4205-a547-f2f140a59114"

+ Received:
undefined

 ❯ test/integracao/usuarios.typeorm.spec.ts:99:24
     97|     );
     98|
     99|     expect(achado?.id).toBe(usuario.id);
       |                        ^
    100|     expect(achado?.senhaHash).toBe('scrypt$16384$8$5$c2Fs$Y2hhdmU=');
    101|     expect(ausente).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  2 failed (2)
      Tests  2 failed | 4 passed (6)
   Start at  16:11:49
   Duration  3.56s (transform 272ms, setup 157ms, import 1.13s, tests 1.55s, environment 0ms)
```


# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: CORS desligado

- Comando: `pnpm exec vitest run test/unit/identidade/cors.spec.ts`
- Data e hora (UTC): 2026-12-01T19:33:45Z
- Commit de base: 77e55f1
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 ❯ test/unit/identidade/cors.spec.ts (4 tests | 3 failed) 206ms
     × should answer the preflight for the default frontend origin (ADP-2) 164ms
     × should send the CORS header on the login itself (ADP-2) 19ms
     × should read the allowed origins from CORS_ORIGINS (ADP-2) 12ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/cors.spec.ts > CORS da API (ADP-2) > should answer the preflight for the default frontend origin (ADP-2)
AssertionError: expected 404 to be 204 // Object.is equality

- Expected
+ Received

- 204
+ 404

 ❯ test/unit/identidade/cors.spec.ts:50:29
     48|     const resposta = await preVoo(http, 'http://localhost:5173');
     49|
     50|     expect(resposta.status).toBe(204);
       |                             ^
     51|     expect(resposta.headers['access-control-allow-origin']).toBe(
     52|       'http://localhost:5173',

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  test/unit/identidade/cors.spec.ts > CORS da API (ADP-2) > should send the CORS header on the login itself (ADP-2)
AssertionError: expected undefined to be 'http://localhost:5173' // Object.is equality

- Expected:
"http://localhost:5173"

+ Received:
undefined

 ❯ test/unit/identidade/cors.spec.ts:69:61
     67|
     68|     expect(resposta.status).toBe(200);
     69|     expect(resposta.headers['access-control-allow-origin']).toBe(
       |                                                             ^
     70|       'http://localhost:5173',
     71|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  test/unit/identidade/cors.spec.ts > CORS da API (ADP-2) > should read the allowed origins from CORS_ORIGINS (ADP-2)
AssertionError: expected undefined to be 'http://outro.exemplo.test' // Object.is equality

- Expected:
"http://outro.exemplo.test"

+ Received:
undefined

 ❯ test/unit/identidade/cors.spec.ts:92:62
     90|     const padraoSubstituido = await preVoo(http, 'http://localhost:517…
     91|
     92|     expect(permitida.headers['access-control-allow-origin']).toBe(
       |                                                              ^
     93|       'http://outro.exemplo.test',
     94|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 1 passed (4)
   Start at  16:33:44
   Duration  991ms (transform 103ms, setup 0ms, import 613ms, tests 206ms, environment 0ms)
```

## Mutação: qualquer origem permitida

- Comando: `pnpm exec vitest run test/unit/identidade/cors.spec.ts`
- Data e hora (UTC): 2026-12-01T19:33:47Z
- Commit de base: 77e55f1
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/cors.spec.ts (4 tests | 2 failed) 200ms
     × should not allow an origin that is not configured (ADP-2) 14ms
     × should read the allowed origins from CORS_ORIGINS (ADP-2) 13ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/cors.spec.ts > CORS da API (ADP-2) > should not allow an origin that is not configured (ADP-2)
AssertionError: expected 'http://site-de-terceiros.example' to be undefined

- Expected:
undefined

+ Received:
"http://site-de-terceiros.example"

 ❯ test/unit/identidade/cors.spec.ts:79:61
     77|     const resposta = await preVoo(http, 'http://site-de-terceiros.exam…
     78|
     79|     expect(resposta.headers['access-control-allow-origin']).toBeUndefi…
       |                                                             ^
     80|   });
     81|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  test/unit/identidade/cors.spec.ts > CORS da API (ADP-2) > should read the allowed origins from CORS_ORIGINS (ADP-2)
AssertionError: expected 'http://localhost:5173' to be undefined

- Expected:
undefined

+ Received:
"http://localhost:5173"

 ❯ test/unit/identidade/cors.spec.ts:97:7
     95|     expect(
     96|       padraoSubstituido.headers['access-control-allow-origin'],
     97|     ).toBeUndefined();
       |       ^
     98|   });
     99| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 2 passed (4)
   Start at  16:33:46
   Duration  1.02s (transform 84ms, setup 0ms, import 639ms, tests 200ms, environment 0ms)
```

## Mutação: origem fixa ignorando a variável

- Comando: `pnpm exec vitest run test/unit/identidade/cors.spec.ts`
- Data e hora (UTC): 2026-12-01T19:33:49Z
- Commit de base: 77e55f1
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/cors.spec.ts (4 tests | 1 failed) 192ms
     × should read the allowed origins from CORS_ORIGINS (ADP-2) 15ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/cors.spec.ts > CORS da API (ADP-2) > should read the allowed origins from CORS_ORIGINS (ADP-2)
AssertionError: expected undefined to be 'http://outro.exemplo.test' // Object.is equality

- Expected:
"http://outro.exemplo.test"

+ Received:
undefined

 ❯ test/unit/identidade/cors.spec.ts:92:62
     90|     const padraoSubstituido = await preVoo(http, 'http://localhost:517…
     91|
     92|     expect(permitida.headers['access-control-allow-origin']).toBe(
       |                                                              ^
     93|       'http://outro.exemplo.test',
     94|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  16:33:48
   Duration  924ms (transform 91ms, setup 0ms, import 563ms, tests 192ms, environment 0ms)
```

## Mutação: método POST não permitido

- Comando: `pnpm exec vitest run test/unit/identidade/cors.spec.ts`
- Data e hora (UTC): 2026-12-01T19:33:51Z
- Commit de base: 77e55f1
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/cors.spec.ts (4 tests | 1 failed) 226ms
     × should answer the preflight for the default frontend origin (ADP-2) 183ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/cors.spec.ts > CORS da API (ADP-2) > should answer the preflight for the default frontend origin (ADP-2)
AssertionError: expected 'GET,PATCH' to match /POST/

- Expected:
/POST/

+ Received:
"GET,PATCH"

 ❯ test/unit/identidade/cors.spec.ts:54:62
     52|       'http://localhost:5173',
     53|     );
     54|     expect(resposta.headers['access-control-allow-methods']).toMatch(/…
       |                                                              ^
     55|     expect(resposta.headers['access-control-allow-headers']).toMatch(
     56|       /content-type/i,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  16:33:50
   Duration  964ms (transform 96ms, setup 0ms, import 569ms, tests 226ms, environment 0ms)
```

## Mutação: cabeçalho Content-Type não permitido

- Comando: `pnpm exec vitest run test/unit/identidade/cors.spec.ts`
- Data e hora (UTC): 2026-12-01T19:33:53Z
- Commit de base: 77e55f1
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/cors.spec.ts (4 tests | 1 failed) 205ms
     × should answer the preflight for the default frontend origin (ADP-2) 154ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/cors.spec.ts > CORS da API (ADP-2) > should answer the preflight for the default frontend origin (ADP-2)
AssertionError: expected 'Authorization' to match /content-type/i

- Expected:
/content-type/i

+ Received:
"Authorization"

 ❯ test/unit/identidade/cors.spec.ts:55:62
     53|     );
     54|     expect(resposta.headers['access-control-allow-methods']).toMatch(/…
     55|     expect(resposta.headers['access-control-allow-headers']).toMatch(
       |                                                              ^
     56|       /content-type/i,
     57|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  16:33:52
   Duration  1.06s (transform 94ms, setup 0ms, import 687ms, tests 205ms, environment 0ms)
```


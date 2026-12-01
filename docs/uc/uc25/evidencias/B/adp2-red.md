# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED do ADP-2

- Comando: `pnpm exec vitest run test/unit/identidade/cors.spec.ts`
- Data e hora (UTC): 2026-12-01T19:32:52Z
- Commit de base: 03176dc
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 ❯ test/unit/identidade/cors.spec.ts (4 tests | 3 failed) 211ms
     × should answer the preflight for the default frontend origin (ADP-2) 163ms
     × should send the CORS header on the login itself (ADP-2) 26ms
     × should read the allowed origins from CORS_ORIGINS (ADP-2) 11ms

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
   Start at  16:32:51
   Duration  1.13s (transform 102ms, setup 0ms, import 652ms, tests 211ms, environment 0ms)
```


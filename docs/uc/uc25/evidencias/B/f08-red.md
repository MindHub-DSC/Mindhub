# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F08 (frontend)

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:14:12Z
- Commit de base: 4c8479e
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (4 tests | 1 failed) 588ms
   ❯ LoginPage (4)
     × should send the form data without reloading the page (CA08) 508ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should send the form data without reloading the page (CA08)
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/pages/LoginPage.test.tsx:69:26
     67|     const naoCancelado = fireEvent.submit(formulario);
     68|
     69|     expect(naoCancelado).toBe(false);
       |                          ^
     70|     expect(fetchMock).toHaveBeenCalledTimes(1);
     71|     const [url, opcoes] = fetchMock.mock.calls[0] as [string, RequestI…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 8 passed (9)
   Start at  16:14:10
   Duration  1.83s (environment 54%, tests 19%, setup 15%, import 7%, transform 4%, worker 1%)

[ELIFECYCLE] Test failed. See above for more details.
```


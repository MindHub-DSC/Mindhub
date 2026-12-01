# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F14 (frontend)

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:30:15Z
- Commit de base: c13f5e9
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (17 tests | 2 failed) 5667ms
   ❯ LoginPage (17)
     ❯ prazo de espera de 10 segundos (2)
       × should end the wait and warn when there is no response in time (CA14) 13ms
       × should not cancel a request that answered in time (CA14, characterization) 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > prazo de espera de 10 segundos > should end the wait and warn when there is no response in time (CA14)
Error: expect(element).toBeDisabled()

Received element is not disabled:
  <button
  type="submit"
/>
 ❯ src/pages/LoginPage.test.tsx:303:21
    301|       });
    302|       // Ainda dentro do prazo: espera em andamento, sem aviso.
    303|       expect(botao).toBeDisabled();
       |                     ^
    304|       expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    305|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > prazo de espera de 10 segundos > should not cancel a request that answered in time (CA14, characterization)
AssertionError: expected undefined to be false // Object.is equality

- Expected:
false

+ Received:
undefined

 ❯ src/pages/LoginPage.test.tsx:323:34
    321|       });
    322|
    323|       expect(sinais[0]?.aborted).toBe(false);
       |                                  ^
    324|       expect(screen.getByRole('alert')).toHaveTextContent(
    325|         'E-mail ou senha inválidos.',

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  2 failed | 20 passed (22)
   Start at  16:30:08
   Duration  7.18s (tests 61%, environment 29%, setup 7%, import 2%, transform 1%)

[ELIFECYCLE] Test failed. See above for more details.
```


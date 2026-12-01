# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F09 (frontend)

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:19:07Z
- Commit de base: 7e3edd1
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
    126|       );
    127|
    128|       expect(await screen.findByRole('alert')).toHaveTextContent(
       |                           ^
    129|         'Informe e-mail e senha.',
    130|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯

⎯⎯⎯⎯⎯⎯ Unhandled Errors ⎯⎯⎯⎯⎯⎯

Vitest caught 3 unhandled errors during the test run.
This might cause false positive tests. Resolve unhandled errors to make sure your tests are not affected.

⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
TypeError: Cannot read properties of undefined (reading 'ok')
 ❯ aoEnviar src/pages/LoginPage.tsx:21:18
     19|     });
     20|     // P4: o sucesso leva ao dashboard; a credencial não é guardada.
     21|     if (resposta.ok) navegar('/dashboard');
       |                  ^
     22|   }
     23|
 ❯ runNextTicks node:internal/process/task_queues:65:5
 ❯ process.processTimers node:internal/timers:568:9

This error originated in "src/pages/LoginPage.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The last test to run before this error was "should warn and send nothing when a field is empty (CA09): e-mail vazio". This means either:
- the error was thrown while Vitest was running this test, or
- the error was thrown after the test completed, and this was the most recent test at that point.

⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
TypeError: Cannot read properties of undefined (reading 'ok')
 ❯ aoEnviar src/pages/LoginPage.tsx:21:18
     19|     });
     20|     // P4: o sucesso leva ao dashboard; a credencial não é guardada.
     21|     if (resposta.ok) navegar('/dashboard');
       |                  ^
     22|   }
     23|

This error originated in "src/pages/LoginPage.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The last test to run before this error was "should warn and send nothing when a field is empty (CA09): e-mail só com espaços". This means either:
- the error was thrown while Vitest was running this test, or
- the error was thrown after the test completed, and this was the most recent test at that point.

⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
TypeError: Cannot read properties of undefined (reading 'ok')
 ❯ aoEnviar src/pages/LoginPage.tsx:21:18
     19|     });
     20|     // P4: o sucesso leva ao dashboard; a credencial não é guardada.
     21|     if (resposta.ok) navegar('/dashboard');
       |                  ^
     22|   }
     23|

This error originated in "src/pages/LoginPage.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The last test to run before this error was "should warn and send nothing when a field is empty (CA09): senha vazia". This means either:
- the error was thrown while Vitest was running this test, or
- the error was thrown after the test completed, and this was the most recent test at that point.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯


 Test Files  1 failed | 2 passed (3)
      Tests  3 failed | 10 passed (13)
     Errors  3 errors
   Start at  16:19:01
   Duration  6.52s (tests 59%, environment 28%, setup 7%, import 4%, transform 2%)

[ELIFECYCLE] Test failed. See above for more details.
```


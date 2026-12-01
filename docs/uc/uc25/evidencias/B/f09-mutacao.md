# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: senha vazia aceita

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:20:26Z
- Commit de base: 7d7d760
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
          Informe suas credenciais para acessar o dashboard.
        </p>
        <form
          class="form"
        >
          <label>
            E-mail
            <input
              name="email"
              placeholder="seu@email.com"
              type="email"
            />
          </label>
          <label>
            Senha
            <input
              name="senha"
              placeholder="Sua senha"
              type="password"
            />
          </label>
          <button
            type="submit"
          >
            Entrar
          </button>
        </form>
      </section>
    </main>
  </div>
</body>
 ❯ waitForWrapper node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/wait-for.js:163:27
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:86:33
 ❯ src/pages/LoginPage.test.tsx:128:27
    126|       );
    127|
    128|       expect(await screen.findByRole('alert')).toHaveTextContent(
       |                           ^
    129|         'Informe e-mail e senha.',
    130|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

⎯⎯⎯⎯⎯⎯ Unhandled Errors ⎯⎯⎯⎯⎯⎯

Vitest caught 1 unhandled error during the test run.
This might cause false positive tests. Resolve unhandled errors to make sure your tests are not affected.

⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
TypeError: Cannot read properties of undefined (reading 'ok')
 ❯ aoEnviar src/pages/LoginPage.tsx:26:18
     24|     });
     25|     // P4: o sucesso leva ao dashboard; a credencial não é guardada.
     26|     if (resposta.ok) navegar('/dashboard');
       |                  ^
     27|   }
     28|

This error originated in "src/pages/LoginPage.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The last test to run before this error was "should warn and send nothing when a field is empty (CA09): senha vazia". This means either:
- the error was thrown while Vitest was running this test, or
- the error was thrown after the test completed, and this was the most recent test at that point.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯


 Test Files  1 failed (1)
      Tests  1 failed | 7 passed (8)
     Errors  1 error
   Start at  16:20:21
   Duration  4.33s (tests 75%, environment 17%, setup 4%, import 3%, transform 1%)
```

## Mutação: e-mail vazio aceito

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:20:32Z
- Commit de base: 7d7d760
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
            <input
              name="senha"
              placeholder="Sua senha"
              type="password"
            />
          </label>
          <button
            type="submit"
          >
            Entrar
          </button>
        </form>
      </section>
    </main>
  </div>
</body>
 ❯ waitForWrapper node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/wait-for.js:163:27
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:86:33
 ❯ src/pages/LoginPage.test.tsx:128:27
    126|       );
    127|
    128|       expect(await screen.findByRole('alert')).toHaveTextContent(
       |                           ^
    129|         'Informe e-mail e senha.',
    130|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

⎯⎯⎯⎯⎯⎯ Unhandled Errors ⎯⎯⎯⎯⎯⎯

Vitest caught 2 unhandled errors during the test run.
This might cause false positive tests. Resolve unhandled errors to make sure your tests are not affected.

⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
TypeError: Cannot read properties of undefined (reading 'ok')
 ❯ aoEnviar src/pages/LoginPage.tsx:26:18
     24|     });
     25|     // P4: o sucesso leva ao dashboard; a credencial não é guardada.
     26|     if (resposta.ok) navegar('/dashboard');
       |                  ^
     27|   }
     28|

This error originated in "src/pages/LoginPage.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The last test to run before this error was "should warn and send nothing when a field is empty (CA09): e-mail vazio". This means either:
- the error was thrown while Vitest was running this test, or
- the error was thrown after the test completed, and this was the most recent test at that point.

⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
TypeError: Cannot read properties of undefined (reading 'ok')
 ❯ aoEnviar src/pages/LoginPage.tsx:26:18
     24|     });
     25|     // P4: o sucesso leva ao dashboard; a credencial não é guardada.
     26|     if (resposta.ok) navegar('/dashboard');
       |                  ^
     27|   }
     28|

This error originated in "src/pages/LoginPage.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The last test to run before this error was "should warn and send nothing when a field is empty (CA09): e-mail só com espaços". This means either:
- the error was thrown while Vitest was running this test, or
- the error was thrown after the test completed, and this was the most recent test at that point.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯


 Test Files  1 failed (1)
      Tests  2 failed | 6 passed (8)
     Errors  2 errors
   Start at  16:20:27
   Duration  5.30s (tests 80%, environment 15%, setup 3%, import 2%, transform 1%)
```

## Mutação: aviso com outro texto

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:20:37Z
- Commit de base: 7d7d760
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (8 tests | 3 failed) 2056ms
   ❯ LoginPage (8)
     × should warn and send nothing when a field is empty (CA09): e-mail vazio 242ms
     × should warn and send nothing when a field is empty (CA09): e-mail só com espaços 394ms
     × should warn and send nothing when a field is empty (CA09): senha vazia 271ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should warn and send nothing when a field is empty (CA09): e-mail vazio
 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should warn and send nothing when a field is empty (CA09): e-mail só com espaços
 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should warn and send nothing when a field is empty (CA09): senha vazia
Error: expect(element).toHaveTextContent()

Expected element to have text content:
  Informe e-mail e senha.
Received:
  erro
 ❯ src/pages/LoginPage.test.tsx:128:48
    126|       );
    127|
    128|       expect(await screen.findByRole('alert')).toHaveTextContent(
       |                                                ^
    129|         'Informe e-mail e senha.',
    130|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 5 passed (8)
   Start at  16:20:33
   Duration  3.27s (tests 66%, environment 24%, setup 5%, import 4%, transform 1%)
```

## Mutação: envia mesmo com campo vazio

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:20:41Z
- Commit de base: 7d7d760
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 ❯ src/pages/LoginPage.test.tsx:131:29
    129|         'Informe e-mail e senha.',
    130|       );
    131|       expect(fetchMock).not.toHaveBeenCalled();
       |                             ^
    132|     },
    133|   );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯

⎯⎯⎯⎯⎯⎯ Unhandled Errors ⎯⎯⎯⎯⎯⎯

Vitest caught 3 unhandled errors during the test run.
This might cause false positive tests. Resolve unhandled errors to make sure your tests are not affected.

⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
TypeError: Cannot read properties of undefined (reading 'ok')
 ❯ aoEnviar src/pages/LoginPage.tsx:26:18
     24|     });
     25|     // P4: o sucesso leva ao dashboard; a credencial não é guardada.
     26|     if (resposta.ok) navegar('/dashboard');
       |                  ^
     27|   }
     28|
 ❯ runNextTicks node:internal/process/task_queues:65:5
 ❯ process.processTimers node:internal/timers:568:9

This error originated in "src/pages/LoginPage.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The last test to run before this error was "should warn and send nothing when a field is empty (CA09): e-mail vazio". This means either:
- the error was thrown while Vitest was running this test, or
- the error was thrown after the test completed, and this was the most recent test at that point.

⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
TypeError: Cannot read properties of undefined (reading 'ok')
 ❯ aoEnviar src/pages/LoginPage.tsx:26:18
     24|     });
     25|     // P4: o sucesso leva ao dashboard; a credencial não é guardada.
     26|     if (resposta.ok) navegar('/dashboard');
       |                  ^
     27|   }
     28|

This error originated in "src/pages/LoginPage.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The last test to run before this error was "should warn and send nothing when a field is empty (CA09): e-mail só com espaços". This means either:
- the error was thrown while Vitest was running this test, or
- the error was thrown after the test completed, and this was the most recent test at that point.

⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
TypeError: Cannot read properties of undefined (reading 'ok')
 ❯ aoEnviar src/pages/LoginPage.tsx:26:18
     24|     });
     25|     // P4: o sucesso leva ao dashboard; a credencial não é guardada.
     26|     if (resposta.ok) navegar('/dashboard');
       |                  ^
     27|   }
     28|

This error originated in "src/pages/LoginPage.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The last test to run before this error was "should warn and send nothing when a field is empty (CA09): senha vazia". This means either:
- the error was thrown while Vitest was running this test, or
- the error was thrown after the test completed, and this was the most recent test at that point.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯


 Test Files  1 failed (1)
      Tests  3 failed | 5 passed (8)
     Errors  3 errors
   Start at  16:20:38
   Duration  3.29s (tests 67%, environment 23%, setup 6%, import 4%, transform 1%)
```


# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F13 (frontend)

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:28:03Z
- Commit de base: 49ade3c
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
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
 ❯ src/pages/LoginPage.test.tsx:245:27
    243|       await userEvent.click(screen.getByRole('button', { name: 'Entrar…
    244|
    245|       expect(await screen.findByRole('alert')).toHaveTextContent(
       |                           ^
    246|         'Serviço indisponível. Tente novamente em instantes.',
    247|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

⎯⎯⎯⎯⎯⎯ Unhandled Errors ⎯⎯⎯⎯⎯⎯

Vitest caught 1 unhandled error during the test run.
This might cause false positive tests. Resolve unhandled errors to make sure your tests are not affected.

⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
TypeError: Failed to fetch
 ❯ src/pages/LoginPage.test.tsx:232:65
    230|   // UC25, F13
    231|   it.each([
    232|     ['a API não responde (falha de rede)', () => Promise.reject(new Ty…
       |                                                                 ^
    233|     ['a API responde 503', () => Promise.resolve(respostaJson(503))],
    234|     ['a API responde 500', () => Promise.resolve(respostaJson(500))],
 ❯ Mock node_modules/.pnpm/vitest@5.1.2_@types+node@26_273da695a7af24bd0ffa1591f89c6856/node_modules/vitest/dist/chunks/spy.BO0hTE3G.js:377:25
 ❯ aoEnviar src/pages/LoginPage.tsx:26:30
 ❯ executeDispatch node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/cjs/react-dom-client.development.js:20804:9
 ❯ runWithFiberInDEV node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/cjs/react-dom-client.development.js:1048:13
 ❯ processDispatchQueue node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/cjs/react-dom-client.development.js:20854:19
 ❯ node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/cjs/react-dom-client.development.js:21423:9
 ❯ batchedUpdates$1 node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/cjs/react-dom-client.development.js:3437:40
 ❯ dispatchEventForPluginEventSystem node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/cjs/react-dom-client.development.js:21008:7
 ❯ dispatchEvent node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/cjs/react-dom-client.development.js:26142:11

This error originated in "src/pages/LoginPage.test.tsx" test file. It doesn't mean the error was thrown inside the file itself, but while it was running.
The last test to run before this error was "should show the unavailable warning when the request fails (CA13): a API não responde (falha de rede)". This means either:
- the error was thrown while Vitest was running this test, or
- the error was thrown after the test completed, and this was the most recent test at that point.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯


 Test Files  1 failed | 2 passed (3)
      Tests  3 failed | 17 passed (20)
     Errors  1 error
   Start at  16:27:52
   Duration  10.29s (tests 68%, environment 24%, setup 5%, import 2%, transform 1%)

[ELIFECYCLE] Test failed. See above for more details.
```


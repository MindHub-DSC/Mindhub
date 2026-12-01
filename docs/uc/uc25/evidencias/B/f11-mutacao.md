# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: botão nunca bloqueado

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:24:29Z
- Commit de base: ce2b872
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
Received element is not disabled:
  <button
  type="submit"
/>

Ignored nodes: comments, script, style
<html>
  <head />
  <body>
    <div>
      <main
        class="page"
      >
        <section
          class="card"
        >
          <h1>
            Login
          </h1>
          <p>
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
</html>
 ❯ src/pages/LoginPage.test.tsx:181:39
    179|     fireEvent.submit(formulario);
    180|
    181|     await waitFor(() => expect(botao).toBeDisabled());
       |                                       ^
    182|     // Um segundo envio durante a espera não chama a API de novo.
    183|     fireEvent.submit(formulario);
 ❯ runWithExpensiveErrorDiagnosticsDisabled node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/config.js:47:12
 ❯ checkCallback node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/wait-for.js:124:77
 ❯ Timeout.checkRealTimersCallback node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/wait-for.js:118:16

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  16:24:24
   Duration  5.38s (tests 79%, environment 15%, setup 3%, import 2%, transform 1%)
```

## Mutação: segundo envio durante a espera passa

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:24:35Z
- Commit de base: ce2b872
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (11 tests | 1 failed) 3176ms
   ❯ LoginPage (11)
     × should disable the button while the request is in progress (CA11) 590ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should disable the button while the request is in progress (CA11)
AssertionError: expected "vi.fn()" to be called 1 times, but got 2 times
 ❯ src/pages/LoginPage.test.tsx:184:23
    182|     // Um segundo envio durante a espera não chama a API de novo.
    183|     fireEvent.submit(formulario);
    184|     expect(fetchMock).toHaveBeenCalledTimes(1);
       |                       ^
    185|
    186|     responder(respostaJson(401));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  16:24:30
   Duration  4.33s (tests 77%, environment 15%, setup 4%, import 3%, transform 1%)
```

## Mutação: botão nunca é liberado

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:24:42Z
- Commit de base: ce2b872
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
<html>
  <head />
  <body>
    <div>
      <main
        class="page"
      >
        <section
          class="card"
        >
          <h1>
            Login
          </h1>
          <p>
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
            <p
              role="alert"
            >
              E-mail ou senha inválidos.
            </p>
            <button
              disabled=""
              type="submit"
            >
              Entrar
            </button>
          </form>
        </section>
      </main>
    </div>
  </body>
</html>
 ❯ src/pages/LoginPage.test.tsx:188:39
    186|     responder(respostaJson(401));
    187|
    188|     await waitFor(() => expect(botao).toBeEnabled());
       |                                       ^
    189|   });
    190|
 ❯ runWithExpensiveErrorDiagnosticsDisabled node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/config.js:47:12
 ❯ checkCallback node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/wait-for.js:124:77
 ❯ Timeout.checkRealTimersCallback node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/wait-for.js:118:16

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  16:24:36
   Duration  5.37s (tests 82%, environment 12%, setup 3%, import 2%, transform 1%)
```

## Mutação: botão bloqueado antes da validação

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:24:48Z
- Commit de base: ce2b872
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (11 tests | 1 failed) 3218ms
   ❯ LoginPage (11)
     × should keep the button enabled when the form is refused before sending (CA11, characterization) 15ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should keep the button enabled when the form is refused before sending (CA11, characterization)
Error: expect(element).toBeEnabled()

Received element is not enabled:
  <button
  disabled=""
  type="submit"
/>
 ❯ src/pages/LoginPage.test.tsx:201:19
    199|
    200|     expect(await screen.findByRole('alert')).toBeInTheDocument();
    201|     expect(botao).toBeEnabled();
       |                   ^
    202|   });
    203| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 10 passed (11)
   Start at  16:24:43
   Duration  4.42s (tests 75%, environment 15%, import 4%, setup 4%, transform 1%)
```


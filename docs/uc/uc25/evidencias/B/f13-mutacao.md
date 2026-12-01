# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: resposta 5xx sem aviso

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:28:40Z
- Commit de base: 687d6e0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
          >
            Entrar
          </button>
        </form>
      </section>
    </main>
  </div>
</body>

Ignored nodes: comments, script, style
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


 Test Files  1 failed (1)
      Tests  2 failed | 13 passed (15)
   Start at  16:28:31
   Duration  8.74s (tests 88%, environment 8%, setup 2%, import 1%, transform 1%)
```

## Mutação: falha de rede sem aviso

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:28:49Z
- Commit de base: 687d6e0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
          >
            Entrar
          </button>
        </form>
      </section>
    </main>
  </div>
</body>

Ignored nodes: comments, script, style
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


 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
   Start at  16:28:41
   Duration  8.22s (tests 82%, environment 12%, import 3%, setup 3%, transform 1%)
```

## Mutação: texto do aviso trocado

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:28:58Z
- Commit de base: 687d6e0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (15 tests | 3 failed) 5443ms
   ❯ LoginPage (15)
     × should show the unavailable warning when the request fails (CA13): a API não responde (falha de rede) 660ms
     × should show the unavailable warning when the request fails (CA13): a API responde 503 432ms
     × should show the unavailable warning when the request fails (CA13): a API responde 500 622ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should show the unavailable warning when the request fails (CA13): a API não responde (falha de rede)
 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should show the unavailable warning when the request fails (CA13): a API responde 503
 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should show the unavailable warning when the request fails (CA13): a API responde 500
Error: expect(element).toHaveTextContent()

Expected element to have text content:
  Serviço indisponível. Tente novamente em instantes.
Received:
  Serviço indisponível. Tente depois.
 ❯ src/pages/LoginPage.test.tsx:245:48
    243|       await userEvent.click(screen.getByRole('button', { name: 'Entrar…
    244|
    245|       expect(await screen.findByRole('alert')).toHaveTextContent(
       |                                                ^
    246|         'Serviço indisponível. Tente novamente em instantes.',
    247|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 12 passed (15)
   Start at  16:28:51
   Duration  7.07s (tests 80%, environment 13%, setup 3%, import 3%, transform 1%)
```

## Mutação: a recusa 401 vira indisponibilidade

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:29:06Z
- Commit de base: 687d6e0
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (15 tests | 2 failed) 5609ms
   ❯ LoginPage (15)
     × should show the invalid credentials warning when the login is refused (CA10) 610ms
     × should clear the previous warning on a new submit (CA12) 580ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should show the invalid credentials warning when the login is refused (CA10)
Error: expect(element).toHaveTextContent()

Expected element to have text content:
  E-mail ou senha inválidos.
Received:
  Serviço indisponível. Tente novamente em instantes.
 ❯ src/pages/LoginPage.test.tsx:159:46
    157|     await userEvent.click(screen.getByRole('button', { name: 'Entrar' …
    158|
    159|     expect(await screen.findByRole('alert')).toHaveTextContent(
       |                                              ^
    160|       'E-mail ou senha inválidos.',
    161|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should clear the previous warning on a new submit (CA12)
Error: expect(element).toHaveTextContent()

Expected element to have text content:
  E-mail ou senha inválidos.
Received:
  Serviço indisponível. Tente novamente em instantes.
 ❯ src/pages/LoginPage.test.tsx:218:46
    216|       .closest('form') as HTMLFormElement;
    217|     fireEvent.submit(formulario);
    218|     expect(await screen.findByRole('alert')).toHaveTextContent(
       |                                              ^
    219|       'E-mail ou senha inválidos.',
    220|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 13 passed (15)
   Start at  16:28:59
   Duration  6.90s (tests 84%, environment 10%, setup 3%, import 2%, transform 1%)
```


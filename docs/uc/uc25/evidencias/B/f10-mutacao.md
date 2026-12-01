# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: recusa sem aviso

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:22:02Z
- Commit de base: a2f2b22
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
 ❯ src/pages/LoginPage.test.tsx:159:25
    157|     await userEvent.click(screen.getByRole('button', { name: 'Entrar' …
    158|
    159|     expect(await screen.findByRole('alert')).toHaveTextContent(
       |                         ^
    160|       'E-mail ou senha inválidos.',
    161|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  16:21:57
   Duration  4.83s (tests 78%, environment 15%, setup 3%, import 2%, transform 1%)
```

## Mutação: aviso com outro texto

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:22:07Z
- Commit de base: a2f2b22
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (9 tests | 1 failed) 2616ms
   ❯ LoginPage (9)
     × should show the invalid credentials warning when the login is refused (CA10) 435ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should show the invalid credentials warning when the login is refused (CA10)
Error: expect(element).toHaveTextContent()

Expected element to have text content:
  E-mail ou senha inválidos.
Received:
  Algo deu errado.
 ❯ src/pages/LoginPage.test.tsx:159:46
    157|     await userEvent.click(screen.getByRole('button', { name: 'Entrar' …
    158|
    159|     expect(await screen.findByRole('alert')).toHaveTextContent(
       |                                              ^
    160|       'E-mail ou senha inválidos.',
    161|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  16:22:03
   Duration  3.90s (tests 70%, environment 20%, setup 5%, import 3%, transform 2%)
```

## Mutação: navega mesmo com recusa (lacuna da F15)

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:22:14Z
- Commit de base: a2f2b22
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (9 tests | 1 failed) 3648ms
   ❯ LoginPage (9)
     × should show the invalid credentials warning when the login is refused (CA10) 1539ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should show the invalid credentials warning when the login is refused (CA10)
TestingLibraryElementError: Unable to find role="alert"

Ignored nodes: comments, script, style
<body>
  <div>
    <p>
      Área do dashboard
    </p>
  </div>
</body>

Ignored nodes: comments, script, style
<body>
  <div>
    <p>
      Área do dashboard
    </p>
  </div>
</body>
 ❯ waitForWrapper node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/wait-for.js:163:27
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:86:33
 ❯ src/pages/LoginPage.test.tsx:159:25
    157|     await userEvent.click(screen.getByRole('button', { name: 'Entrar' …
    158|
    159|     expect(await screen.findByRole('alert')).toHaveTextContent(
       |                         ^
    160|       'E-mail ou senha inválidos.',
    161|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  16:22:09
   Duration  4.86s (tests 77%, environment 14%, setup 4%, import 3%, transform 1%)
```

## Mutação: recusa só em 403

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:22:19Z
- Commit de base: a2f2b22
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
 ❯ src/pages/LoginPage.test.tsx:159:25
    157|     await userEvent.click(screen.getByRole('button', { name: 'Entrar' …
    158|
    159|     expect(await screen.findByRole('alert')).toHaveTextContent(
       |                         ^
    160|       'E-mail ou senha inválidos.',
    161|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 8 passed (9)
   Start at  16:22:15
   Duration  4.69s (tests 79%, environment 14%, setup 3%, import 3%, transform 1%)
```


# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: nunca navega

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:18:10Z
- Commit de base: 3c7b7c4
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
 ❯ src/pages/LoginPage.test.tsx:104:25
    102|     await userEvent.click(screen.getByRole('button', { name: 'Entrar' …
    103|
    104|     expect(await screen.findByText('Área do dashboard')).toBeInTheDocu…
       |                         ^
    105|     // A credencial não é guardada no navegador (fora do escopo, P4).
    106|     expect(window.localStorage.length).toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  16:18:06
   Duration  3.64s (tests 62%, environment 26%, setup 7%, import 4%, transform 1%)
```

## Mutação: navega para a rota errada

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:18:15Z
- Commit de base: 3c7b7c4
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

stderr | src/pages/LoginPage.test.tsx > LoginPage > should go to the dashboard when the login is accepted (CA15)
No routes matched location "/unauthorized" 

 ❯ src/pages/LoginPage.test.tsx (5 tests | 1 failed) 2047ms
   ❯ LoginPage (5)
     × should go to the dashboard when the login is accepted (CA15) 1543ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should go to the dashboard when the login is accepted (CA15)
TestingLibraryElementError: Unable to find an element with the text: Área do dashboard. This could be because the text is broken up by multiple elements. In this case, you can provide a function for your text matcher to make your matcher more flexible.

Ignored nodes: comments, script, style
<body>
  <div />
</body>

Ignored nodes: comments, script, style
<body>
  <div />
</body>
 ❯ waitForWrapper node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/wait-for.js:163:27
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:86:33
 ❯ src/pages/LoginPage.test.tsx:104:25
    102|     await userEvent.click(screen.getByRole('button', { name: 'Entrar' …
    103|
    104|     expect(await screen.findByText('Área do dashboard')).toBeInTheDocu…
       |                         ^
    105|     // A credencial não é guardada no navegador (fora do escopo, P4).
    106|     expect(window.localStorage.length).toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  16:18:11
   Duration  3.50s (tests 61%, environment 29%, setup 5%, import 4%, transform 1%)
```

## Mutação: guarda a credencial no navegador

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:18:19Z
- Commit de base: 3c7b7c4
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (5 tests | 1 failed) 1229ms
   ❯ LoginPage (5)
     × should go to the dashboard when the login is accepted (CA15) 637ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > should go to the dashboard when the login is accepted (CA15)
AssertionError: expected 1 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 1

 ❯ src/pages/LoginPage.test.tsx:106:40
    104|     expect(await screen.findByText('Área do dashboard')).toBeInTheDocu…
    105|     // A credencial não é guardada no navegador (fora do escopo, P4).
    106|     expect(window.localStorage.length).toBe(0);
       |                                        ^
    107|     expect(window.sessionStorage.length).toBe(0);
    108|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  16:18:16
   Duration  2.33s (tests 57%, environment 30%, setup 7%, import 5%, transform 1%)
```


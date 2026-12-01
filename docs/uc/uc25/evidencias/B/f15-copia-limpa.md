# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Cópia limpa (frontend, sem .env): pnpm build

- Comando: `pnpm build`
- Data e hora (UTC): 2026-12-01T19:16:13Z
- Commit de base: f3f0645
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
$ tsc -b && vite build
src/pages/LoginPage.tsx(2,10): error TS6133: 'useNavigate' is declared but its value is never read.
src/pages/LoginPage.tsx(10,11): error TS6133: 'resposta' is declared but its value is never read.
[ELIFECYCLE] Command failed with exit code 1.
```

## Cópia limpa (frontend, sem .env): pnpm lint

- Comando: `pnpm lint`
- Data e hora (UTC): 2026-12-01T19:16:14Z
- Commit de base: f3f0645
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
$ oxlint
src/pages/LoginPage.tsx:2:10: warning eslint(no-unused-vars): Identifier 'useNavigate' is imported but never used. help: Consider removing this import.
src/pages/LoginPage.tsx:10:11: warning eslint(no-unused-vars): Variable 'resposta' is declared but never used. Unused variables should start with a '_'. help: Consider removing this declaration.
```

## Cópia limpa (frontend, sem .env): pnpm test

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:16:19Z
- Commit de base: f3f0645
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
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


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 9 passed (10)
   Start at  16:16:15
   Duration  3.51s (tests 41%, environment 40%, setup 11%, import 4%, transform 3%, worker 1%)

[ELIFECYCLE] Test failed. See above for more details.
```


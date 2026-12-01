# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F10 (frontend)

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:21:31Z
- Commit de base: 8c629fd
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
 ❯ src/pages/LoginPage.test.tsx:159:25
    157|     await userEvent.click(screen.getByRole('button', { name: 'Entrar' …
    158|
    159|     expect(await screen.findByRole('alert')).toHaveTextContent(
       |                         ^
    160|       'E-mail ou senha inválidos.',
    161|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 13 passed (14)
   Start at  16:21:26
   Duration  5.03s (tests 53%, environment 33%, setup 8%, import 3%, transform 2%)

[ELIFECYCLE] Test failed. See above for more details.
```


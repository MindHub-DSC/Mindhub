# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F12 (frontend)

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:25:42Z
- Commit de base: f03cfb2
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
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
 ❯ src/pages/LoginPage.test.tsx:225:47
    223|
    224|     await waitFor(() =>
    225|       expect(screen.queryByRole('alert')).not.toBeInTheDocument(),
       |                                               ^
    226|     );
    227|     expect(fetchMock).toHaveBeenCalledTimes(2);
 ❯ runWithExpensiveErrorDiagnosticsDisabled node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/config.js:47:12
 ❯ checkCallback node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/wait-for.js:124:77
 ❯ Timeout.checkRealTimersCallback node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/wait-for.js:118:16

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 16 passed (17)
   Start at  16:25:36
   Duration  6.25s (tests 58%, environment 29%, setup 8%, import 3%, transform 2%)

[ELIFECYCLE] Test failed. See above for more details.
```


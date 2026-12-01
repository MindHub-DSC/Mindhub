# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: aviso não é limpo

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:26:40Z
- Commit de base: 271a61f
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


 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  16:26:33
   Duration  7.49s (tests 66%, environment 24%, setup 5%, import 3%, transform 1%)
```

## Mutação: aviso trocado por outro valor em vez de limpo

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:26:48Z
- Commit de base: 271a61f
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
              antigo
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


 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  16:26:41
   Duration  6.08s (tests 81%, environment 11%, setup 5%, import 2%, transform 1%)
```


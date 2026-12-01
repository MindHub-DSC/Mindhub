# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F11 (frontend)

- Comando: `pnpm test`
- Data e hora (UTC): 2026-12-01T19:23:12Z
- Commit de base: d84fcb4
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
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


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 14 passed (15)
   Start at  16:23:06
   Duration  5.60s (tests 55%, environment 32%, setup 8%, import 3%, transform 1%)

[ELIFECYCLE] Test failed. See above for more details.
```


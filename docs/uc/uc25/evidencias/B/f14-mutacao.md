# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: prazo de 20 segundos

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:30:50Z
- Commit de base: a47cb96
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
    disabled=""
    type="submit"
  />

  --------------------------------------------------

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
 ❯ Object.getElementError node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/pages/LoginPage.test.tsx:310:21
    308|       });
    309|
    310|       expect(screen.getByRole('alert')).toHaveTextContent(
       |                     ^
    311|         'Serviço indisponível. Tente novamente em instantes.',
    312|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
   Start at  16:30:43
   Duration  6.68s (tests 83%, environment 11%, setup 3%, import 2%, transform 1%)
```

## Mutação: prazo de 9 segundos

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:30:58Z
- Commit de base: a47cb96
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (17 tests | 1 failed) 5611ms
   ❯ LoginPage (17)
     ❯ prazo de espera de 10 segundos (2)
       × should end the wait and warn when there is no response in time (CA14) 12ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > prazo de espera de 10 segundos > should end the wait and warn when there is no response in time (CA14)
Error: expect(element).toBeDisabled()

Received element is not disabled:
  <button
  type="submit"
/>
 ❯ src/pages/LoginPage.test.tsx:303:21
    301|       });
    302|       // Ainda dentro do prazo: espera em andamento, sem aviso.
    303|       expect(botao).toBeDisabled();
       |                     ^
    304|       expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    305|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
   Start at  16:30:51
   Duration  6.87s (tests 84%, environment 11%, setup 2%, import 2%, transform 1%)
```

## Mutação: prazo não cancela a requisição

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:31:06Z
- Commit de base: a47cb96
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
    disabled=""
    type="submit"
  />

  --------------------------------------------------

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
 ❯ Object.getElementError node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/pages/LoginPage.test.tsx:310:21
    308|       });
    309|
    310|       expect(screen.getByRole('alert')).toHaveTextContent(
       |                     ^
    311|         'Serviço indisponível. Tente novamente em instantes.',
    312|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
   Start at  16:30:59
   Duration  6.71s (tests 85%, environment 9%, setup 3%, import 2%, transform 1%)
```

## Mutação: sinal de cancelamento não enviado

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:31:14Z
- Commit de base: a47cb96
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (17 tests | 2 failed) 5565ms
   ❯ LoginPage (17)
     ❯ prazo de espera de 10 segundos (2)
       × should end the wait and warn when there is no response in time (CA14) 11ms
       × should not cancel a request that answered in time (CA14, characterization) 8ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > prazo de espera de 10 segundos > should end the wait and warn when there is no response in time (CA14)
Error: expect(element).toBeDisabled()

Received element is not disabled:
  <button
  type="submit"
/>
 ❯ src/pages/LoginPage.test.tsx:303:21
    301|       });
    302|       // Ainda dentro do prazo: espera em andamento, sem aviso.
    303|       expect(botao).toBeDisabled();
       |                     ^
    304|       expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    305|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > prazo de espera de 10 segundos > should not cancel a request that answered in time (CA14, characterization)
AssertionError: expected undefined to be false // Object.is equality

- Expected:
false

+ Received:
undefined

 ❯ src/pages/LoginPage.test.tsx:323:34
    321|       });
    322|
    323|       expect(sinais[0]?.aborted).toBe(false);
       |                                  ^
    324|       expect(screen.getByRole('alert')).toHaveTextContent(
    325|         'E-mail ou senha inválidos.',

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
   Start at  16:31:07
   Duration  6.77s (tests 84%, environment 11%, setup 2%, import 2%, transform 1%)
```

## Mutação: prazo não é desfeito após a resposta

- Comando: `pnpm exec vitest run src/pages/LoginPage.test.tsx`
- Data e hora (UTC): 2026-12-01T19:31:22Z
- Commit de base: a47cb96
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (17 tests | 1 failed) 5842ms
   ❯ LoginPage (17)
     ❯ prazo de espera de 10 segundos (2)
       × should not cancel a request that answered in time (CA14, characterization) 9ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage > prazo de espera de 10 segundos > should not cancel a request that answered in time (CA14, characterization)
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/pages/LoginPage.test.tsx:323:34
    321|       });
    322|
    323|       expect(sinais[0]?.aborted).toBe(false);
       |                                  ^
    324|       expect(screen.getByRole('alert')).toHaveTextContent(
    325|         'E-mail ou senha inválidos.',

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
   Start at  16:31:15
   Duration  7.04s (tests 85%, environment 10%, setup 2%, import 2%, transform 1%)
```


# Evidência 07-mutacao-negado

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:29:19 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 1

## Saída real

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/routes/AppRoutes.test.tsx (4 tests | 1 failed) 176ms
   ❯ AppRoutes (rotas públicas do Material 15) (4)
     × CA04: a rota /unauthorized mostra "Acesso negado" 19ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/routes/AppRoutes.test.tsx > AppRoutes (rotas públicas do Material 15) > CA04: a rota /unauthorized mostra "Acesso negado"
TestingLibraryElementError: Unable to find an accessible element with the role "heading" and name "Acesso negado"

Here are the accessible roles:

  main:

  Name "":
  <main
    class="page"
  />

  --------------------------------------------------
  heading:

  Name "Bem-vindo":
  <h1 />

  --------------------------------------------------
  paragraph:

  Name "":
  <p />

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
          Bem-vindo
        </h1>
        <p>
          Você não possui permissão para acessar esta página.
        </p>
      </section>
    </main>
  </div>
</body>
 ❯ Object.getElementError node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/routes/AppRoutes.test.tsx:42:14
     40|
     41|     expect(
     42|       screen.getByRole('heading', { name: 'Acesso negado' }),
       |              ^
     43|     ).toBeInTheDocument();
     44|     expect(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 8 passed (9)
   Start at  14:29:20
   Duration  2.41s (environment 70%, setup 18%, tests 6%, import 4%, transform 2%, worker 1%)

[ELIFECYCLE] Test failed. See above for more details.
```

## Leitura do resultado

Mutação em `src/pages/UnauthorizedPage.tsx` (expressão sed: `s#Acesso negado#Bem-vindo#`). **Esperado: o teste CA04 falha.** Código de saída diferente de 0 e a linha FAIL na saída provam que o teste acusa o defeito. O arquivo foi restaurado em seguida (ver evidência 11).


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.

# Evidência 09-mutacao-dashboard

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:29:35 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 1

## Saída real

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/routes/AppRoutes.test.tsx (4 tests | 1 failed) 119ms
   ❯ AppRoutes (rotas públicas do Material 15) (4)
     × CA03: a rota /dashboard mostra a área autenticada (ainda sem proteção) 15ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/routes/AppRoutes.test.tsx > AppRoutes (rotas públicas do Material 15) > CA03: a rota /dashboard mostra a área autenticada (ainda sem proteção)
TestingLibraryElementError: Unable to find an accessible element with the role "heading" and name "Dashboard"

Here are the accessible roles:

  main:

  Name "":
  <main
    class="page"
  />

  --------------------------------------------------
  heading:

  Name "Painel":
  <h1 />

  --------------------------------------------------
  paragraph:

  Name "":
  <p />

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
          Painel
        </h1>
        <p>
          Esta página representará uma área autenticada.
        </p>
        <p>
          Nos próximos materiais, o acesso será permitido apenas para usuários autenticados.
        </p>
      </section>
    </main>
  </div>
</body>
 ❯ Object.getElementError node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/routes/AppRoutes.test.tsx:31:14
     29|
     30|     expect(
     31|       screen.getByRole('heading', { name: 'Dashboard' }),
       |              ^
     32|     ).toBeInTheDocument();
     33|     expect(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 8 passed (9)
   Start at  14:29:35
   Duration  1.50s (environment 68%, setup 19%, tests 7%, import 4%, transform 2%, worker 1%)

[ELIFECYCLE] Test failed. See above for more details.
```

## Leitura do resultado

Mutação em `src/pages/DashboardPage.tsx` (sed: `s#<h1>Dashboard</h1>#<h1>Painel</h1>#`). **Esperado: o teste CA03 falha.** Arquivo restaurado em seguida.


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.

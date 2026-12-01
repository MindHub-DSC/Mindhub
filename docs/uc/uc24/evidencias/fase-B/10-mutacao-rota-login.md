# Evidência 10-mutacao-rota-login

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:29:37 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 1

## Saída real

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend

stderr | src/routes/AppRoutes.test.tsx > AppRoutes (rotas públicas do Material 15) > CA01: a rota / redireciona para /login e mostra a página de login
No routes matched location "/login" 

stderr | src/routes/AppRoutes.test.tsx > AppRoutes (rotas públicas do Material 15) > CA02: a rota /login mostra o formulário de login
No routes matched location "/login" 

 ❯ src/routes/AppRoutes.test.tsx (4 tests | 2 failed) 118ms
   ❯ AppRoutes (rotas públicas do Material 15) (4)
     × CA01: a rota / redireciona para /login e mostra a página de login 87ms
     × CA02: a rota /login mostra o formulário de login 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/routes/AppRoutes.test.tsx > AppRoutes (rotas públicas do Material 15) > CA01: a rota / redireciona para /login e mostra a página de login
TestingLibraryElementError: Unable to find an accessible element with the role "heading" and name "Login"

There are no accessible roles. But there might be some inaccessible roles. If you wish to access them, then set the `hidden` option to `true`. Learn more about this here: https://testing-library.com/docs/dom-testing-library/api-queries#byrole

Ignored nodes: comments, script, style
<body>
  <div />
</body>
 ❯ Object.getElementError node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/routes/AppRoutes.test.tsx:15:14
     13|     expect(window.location.pathname).toBe('/login');
     14|     expect(
     15|       screen.getByRole('heading', { name: 'Login' }),
       |              ^
     16|     ).toBeInTheDocument();
     17|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  src/routes/AppRoutes.test.tsx > AppRoutes (rotas públicas do Material 15) > CA02: a rota /login mostra o formulário de login
TestingLibraryElementError: Unable to find an accessible element with the role "heading" and name "Login"

There are no accessible roles. But there might be some inaccessible roles. If you wish to access them, then set the `hidden` option to `true`. Learn more about this here: https://testing-library.com/docs/dom-testing-library/api-queries#byrole

Ignored nodes: comments, script, style
<body>
  <div />
</body>
 ❯ Object.getElementError node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/config.js:37:19
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ❯ node_modules/.pnpm/@testing-library+dom@10.4.2/node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ❯ src/routes/AppRoutes.test.tsx:23:14
     21|
     22|     expect(
     23|       screen.getByRole('heading', { name: 'Login' }),
       |              ^
     24|     ).toBeInTheDocument();
     25|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  2 failed | 7 passed (9)
   Start at  14:29:38
   Duration  1.48s (environment 69%, setup 17%, tests 7%, import 4%, transform 2%, worker 1%)

[ELIFECYCLE] Test failed. See above for more details.
```

## Leitura do resultado

Mutação em `src/routes/AppRoutes.tsx` (sed: `s#path="/login"#path="/entrar"#`). **Esperado: o teste CA02 falha.** Arquivo restaurado em seguida.


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.

# Evidência 02-mutacao-redirect

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:29:02 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 1

## Saída real

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/routes/AppRoutes.test.tsx (4 tests | 1 failed) 122ms
   ❯ AppRoutes (rotas públicas do Material 15) (4)
     × CA01: a rota / redireciona para /login e mostra a página de login 43ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/routes/AppRoutes.test.tsx > AppRoutes (rotas públicas do Material 15) > CA01: a rota / redireciona para /login e mostra a página de login
AssertionError: expected '/dashboard' to be '/login' // Object.is equality

Expected: "/login"
Received: "/dashboard"

 ❯ src/routes/AppRoutes.test.tsx:13:38
     11|     abrir('/');
     12|
     13|     expect(window.location.pathname).toBe('/login');
       |                                      ^
     14|     expect(
     15|       screen.getByRole('heading', { name: 'Login' }),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 8 passed (9)
   Start at  14:29:03
   Duration  2.02s (environment 71%, setup 18%, tests 5%, import 4%, transform 2%, worker 1%)

[ELIFECYCLE] Test failed. See above for more details.
```

## Leitura do resultado

Mutação em `src/routes/AppRoutes.tsx` (expressão sed: `s#Navigate to="/login"#Navigate to="/dashboard"#`). **Esperado: o teste CA01 falha.** Código de saída diferente de 0 e a linha FAIL na saída provam que o teste acusa o defeito. O arquivo foi restaurado em seguida (ver evidência 11).


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.

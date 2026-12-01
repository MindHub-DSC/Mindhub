# Evidência 06-mutacao-chamada-api

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:29:16 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 1

## Saída real

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (4 tests | 1 failed) 144ms
   ❯ LoginPage (interface preparada, sem login real) (4)
     × CA08 (caracterização): enviar o formulário ainda não chama a API 19ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage (interface preparada, sem login real) > CA08 (caracterização): enviar o formulário ainda não chama a API
AssertionError: expected "vi.fn()" to not be called at all, but actually been called 1 times

Received:

  1st vi.fn() call:

    Array [
      "/login",
    ]


Number of calls: 1

 ❯ src/pages/LoginPage.test.tsx:47:29
     45|     fireEvent.submit(formulario);
     46|
     47|     expect(fetchEspiao).not.toHaveBeenCalled();
       |                             ^
     48|   });
     49| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 8 passed (9)
   Start at  14:29:17
   Duration  1.85s (environment 70%, setup 16%, tests 6%, import 4%, transform 2%, worker 1%)

[ELIFECYCLE] Test failed. See above for more details.
```

## Leitura do resultado

Mutação em `src/pages/LoginPage.tsx` (expressão sed: `s#<form className="form">#<form className="form" onSubmit={() => fetch("/login")}>#`). **Esperado: o teste CA08 falha.** Código de saída diferente de 0 e a linha FAIL na saída provam que o teste acusa o defeito. O arquivo foi restaurado em seguida (ver evidência 11).


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.

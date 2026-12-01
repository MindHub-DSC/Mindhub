# Evidência 04-mutacao-senha

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:29:09 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 1

## Saída real

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (4 tests | 1 failed) 158ms
   ❯ LoginPage (interface preparada, sem login real) (4)
     × CA06: mostra o campo de senha do tipo password, que não exibe o texto digitado 16ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage (interface preparada, sem login real) > CA06: mostra o campo de senha do tipo password, que não exibe o texto digitado
Error: expect(element).toHaveAttribute("type", "password") // element.getAttribute("type") === "password"

Expected the element to have attribute:
  type="password"
Received:
  type="text"
 ❯ src/pages/LoginPage.test.tsx:22:19
     20|
     21|     const senha = screen.getByLabelText('Senha');
     22|     expect(senha).toHaveAttribute('type', 'password');
       |                   ^
     23|     expect(senha).toHaveAttribute('placeholder', 'Sua senha');
     24|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 8 passed (9)
   Start at  14:29:10
   Duration  2.07s (environment 66%, setup 19%, tests 7%, import 5%, transform 2%, worker 1%)

[ELIFECYCLE] Test failed. See above for more details.
```

## Leitura do resultado

Mutação em `src/pages/LoginPage.tsx` (expressão sed: `s#type="password"#type="text"#`). **Esperado: o teste CA06 falha.** Código de saída diferente de 0 e a linha FAIL na saída provam que o teste acusa o defeito. O arquivo foi restaurado em seguida (ver evidência 11).


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.

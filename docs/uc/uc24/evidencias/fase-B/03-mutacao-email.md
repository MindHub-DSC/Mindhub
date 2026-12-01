# Evidência 03-mutacao-email

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:29:06 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 1

## Saída real

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (4 tests | 1 failed) 151ms
   ❯ LoginPage (interface preparada, sem login real) (4)
     × CA05: mostra o campo de e-mail do tipo email com o placeholder do material 46ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage (interface preparada, sem login real) > CA05: mostra o campo de e-mail do tipo email com o placeholder do material
Error: expect(element).toHaveAttribute("type", "email") // element.getAttribute("type") === "email"

Expected the element to have attribute:
  type="email"
Received:
  type="text"
 ❯ src/pages/LoginPage.test.tsx:14:19
     12|
     13|     const email = screen.getByLabelText('E-mail');
     14|     expect(email).toHaveAttribute('type', 'email');
       |                   ^
     15|     expect(email).toHaveAttribute('placeholder', 'seu@email.com');
     16|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 8 passed (9)
   Start at  14:29:07
   Duration  2.16s (environment 69%, setup 18%, tests 6%, import 4%, transform 2%, worker 1%)

[ELIFECYCLE] Test failed. See above for more details.
```

## Leitura do resultado

Mutação em `src/pages/LoginPage.tsx` (expressão sed: `s#type="email"#type="text"#`). **Esperado: o teste CA05 falha.** Código de saída diferente de 0 e a linha FAIL na saída provam que o teste acusa o defeito. O arquivo foi restaurado em seguida (ver evidência 11).


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.

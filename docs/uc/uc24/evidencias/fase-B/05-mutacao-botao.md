# Evidência 05-mutacao-botao

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:29:13 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 1

## Saída real

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/pages/LoginPage.test.tsx (4 tests | 1 failed) 159ms
   ❯ LoginPage (interface preparada, sem login real) (4)
     × CA07: tem o botão "Entrar" que envia o formulário 86ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/pages/LoginPage.test.tsx > LoginPage (interface preparada, sem login real) > CA07: tem o botão "Entrar" que envia o formulário
Error: expect(element).toHaveAttribute("type", "submit") // element.getAttribute("type") === "submit"

Expected the element to have attribute:
  type="submit"
Received:
  type="button"
 ❯ src/pages/LoginPage.test.tsx:29:60
     27|     render(<LoginPage />);
     28|
     29|     expect(screen.getByRole('button', { name: 'Entrar' })).toHaveAttri…
       |                                                            ^
     30|       'type',
     31|       'submit',

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 8 passed (9)
   Start at  14:29:13
   Duration  1.85s (environment 67%, setup 18%, tests 8%, import 5%, transform 2%, worker 1%)

[ELIFECYCLE] Test failed. See above for more details.
```

## Leitura do resultado

Mutação em `src/pages/LoginPage.tsx` (expressão sed: `s#<button type="submit">Entrar#<button type="button">Entrar#`). **Esperado: o teste CA07 falha.** Código de saída diferente de 0 e a linha FAIL na saída provam que o teste acusa o defeito. O arquivo foi restaurado em seguida (ver evidência 11).


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.

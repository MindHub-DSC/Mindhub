# Evidência 08-mutacao-apiurl

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:29:23 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 1

## Saída real

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend

 ❯ src/api/apiClient.test.ts (1 test | 1 failed) 70ms
   ❯ apiClient (1)
     × CA09: API_BASE_URL vem de VITE_API_BASE_URL 68ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/api/apiClient.test.ts > apiClient > CA09: API_BASE_URL vem de VITE_API_BASE_URL
AssertionError: expected 'http://fixo' to be 'http://api.exemplo.test:4000' // Object.is equality

Expected: "http://api.exemplo.test:4000"
Received: "http://fixo"

 ❯ src/api/apiClient.test.ts:15:26
     13|     const { API_BASE_URL } = await import('./apiClient');
     14|
     15|     expect(API_BASE_URL).toBe('http://api.exemplo.test:4000');
       |                          ^
     16|   });
     17| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 8 passed (9)
   Start at  14:29:24
   Duration  1.95s (environment 70%, setup 16%, tests 8%, import 4%, transform 2%, worker 1%)

[ELIFECYCLE] Test failed. See above for more details.
```

## Leitura do resultado

Mutação em `src/api/apiClient.ts` (expressão sed: `s#import.meta.env.VITE_API_BASE_URL#"http://fixo"#`). **Esperado: o teste CA09 falha.** Código de saída diferente de 0 e a linha FAIL na saída provam que o teste acusa o defeito. O arquivo foi restaurado em seguida (ver evidência 11).


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.

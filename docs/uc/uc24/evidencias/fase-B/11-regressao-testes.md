# Evidência 11-regressao-testes

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:29:40 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend


 Test Files  3 passed (3)
      Tests  9 passed (9)
   Start at  14:29:41
   Duration  1.75s (environment 67%, setup 18%, tests 6%, import 4%, worker 3%, transform 1%)
```

## Leitura do resultado

Após restaurar o código (git diff --exit-code -- frontend/src = 0), a suíte volta a passar: 9 testes.


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.

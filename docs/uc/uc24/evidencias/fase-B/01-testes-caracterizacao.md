# Evidência 01-testes-caracterizacao

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:28:45 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text
$ vitest run

 RUN  v5.1.2 <REPO>/frontend


 Test Files  3 passed (3)
      Tests  9 passed (9)
   Start at  14:28:45
   Duration  1.40s (environment 66%, setup 17%, tests 7%, transform 5%, import 4%, worker 1%)
```

## Leitura do resultado

Os 9 testes passam de PRIMEIRA, porque o código da base já existia. Por isso são de **caracterização**, não RED (regra 5.2.5 do prompt). A prova de que podem falhar vem da mutação (evidências 02 a 05).


**Declaração de remoção:** o caminho da pasta pessoal do estudante foi substituído por `<REPO>` na saída. Nada mais foi alterado.

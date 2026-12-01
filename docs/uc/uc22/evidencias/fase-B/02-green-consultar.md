# Evidência 02-green-consultar

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:13:43 UTC
- **Commit de base:** `8bcee70cce337377afc6a58f9845f12e89217183` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `mindhub-backend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text
$ vitest run

 RUN  v4.1.11 C:/Users/leonardo/Desktop/dsc/Mindhub/mindhub-backend

[Nest] 19360  - 01/12/2026, 14:13:45   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT

 Test Files  7 passed (7)
      Tests  54 passed (54)
   Start at  14:13:44
   Duration  1.28s (transform 545ms, setup 0ms, import 1.55s, tests 357ms, environment 1ms)
```

## Leitura do resultado

GREEN: a suíte unitária passa com a implementação mínima do UC22 (repositório buscarPorId, caso de uso, PerfilNaoEncontrado, rota GET e 404 no filtro).

# Evidência 02-green-alterar

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:15:26 UTC
- **Commit de base:** `8bcee70cce337377afc6a58f9845f12e89217183` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `mindhub-backend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text
$ vitest run

 RUN  v4.1.11 C:/Users/leonardo/Desktop/dsc/Mindhub/mindhub-backend

[Nest] 25000  - 01/12/2026, 14:15:28   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
[Nest] 25000  - 01/12/2026, 14:15:28   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET

 Test Files  9 passed (9)
      Tests  104 passed (104)
   Start at  14:15:26
   Duration  1.68s (transform 711ms, setup 0ms, import 2.08s, tests 544ms, environment 2ms)
```

## Leitura do resultado

GREEN: a suíte unitária passa com a implementação mínima do UC23 (PerfilEspecialista.alterar, Repositorio.atualizar, AlterarPerfilEspecialista, PATCH com schema estrito).

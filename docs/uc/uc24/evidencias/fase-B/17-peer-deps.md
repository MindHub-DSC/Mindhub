# Evidência 17-peer-deps

- **Comando:** `bash -c pnpm install --frozen-lockfile 2>&1 | grep -i -c peer || true`
- **Data e hora:** 2026-12-01 17:30:04 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text
0
```

## Leitura do resultado

Número de linhas com "peer" na saída da instalação (0 = nenhum aviso de dependência entre pares ausente ou incompatível). Limite: só observa o que o pnpm imprime.

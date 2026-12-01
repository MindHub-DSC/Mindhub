# Evidência 14-instalacao-lockfile

- **Comando:** `pnpm install --frozen-lockfile`
- **Data e hora:** 2026-12-01 17:29:55 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text
? Verifying lockfile against supply-chain policies (169 entries)...
✓ Lockfile passes supply-chain policies (169 entries in 2.3s)
Lockfile is up to date, resolution step is skipped
Done in 2.4s using pnpm v12.9.1
```

## Leitura do resultado

Instalação reprodutível a partir de pnpm-lock.yaml (sem alterar o lockfile).

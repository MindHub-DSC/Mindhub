# Evidência 16-env-ignorado-pelo-git

- **Comando:** `bash -c git check-ignore -v .env; echo "--- ls-files:"; git ls-files .env.example; echo "--- conteudo:"; cat .env.example`
- **Data e hora:** 2026-12-01 17:29:59 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text
.gitignore:10:.env	.env
--- ls-files:
.env.example
--- conteudo:
VITE_API_BASE_URL=http://localhost:3000
```

## Leitura do resultado

O Git ignora frontend/.env (regra .gitignore:10) e versiona frontend/.env.example. Conteúdo do .env.example: apenas VITE_API_BASE_URL=http://localhost:3000, sem segredo; variável VITE_ é exposta ao navegador e nunca guarda segredo.

# Evidência 12-regressao-build

- **Comando:** `pnpm build`
- **Data e hora:** 2026-12-01 17:29:43 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text
$ tsc -b && vite build
vite v8.4.0 building client environment for production...
transforming...
✓ 27 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.45 kB │ gzip:  0.29 kB
dist/assets/index-D5o-LcyO.css    0.63 kB │ gzip:  0.36 kB
dist/assets/index-DmZvibl3.js   259.44 kB │ gzip: 82.48 kB

✓ built in 236ms
```

## Leitura do resultado

Build (tsc -b + vite build), inclui os arquivos de teste na checagem de tipos.

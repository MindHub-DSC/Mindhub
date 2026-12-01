# Evidência 18-estrutura-de-pastas

- **Comando:** `bash -c find src public -type f | sort`
- **Data e hora:** 2026-12-01 17:30:35 UTC
- **Commit de base:** `7bed1ed24f3b8194436e321aa8e32b4dec7b1a3e` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `frontend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text
public/favicon.svg
src/App.tsx
src/api/apiClient.test.ts
src/api/apiClient.ts
src/main.tsx
src/pages/DashboardPage.tsx
src/pages/LoginPage.test.tsx
src/pages/LoginPage.tsx
src/pages/UnauthorizedPage.tsx
src/routes/AppRoutes.test.tsx
src/routes/AppRoutes.tsx
src/styles/global.css
src/test/setup.ts
```

## Leitura do resultado

Estrutura real de src/ e public/: confere com a do material (api, pages, routes, styles, App.tsx, main.tsx) e mostra que App.css, index.css, assets/ e public/icons.svg foram removidos. public/vite.svg não existia no modelo gerado; public/favicon.svg permanece porque o index.html o referencia. Acrescentamos, fora do material, os arquivos de teste (*.test.*) e src/test/setup.ts.

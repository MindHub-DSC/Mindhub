# Mindhub — frontend

React + Vite + TypeScript, base do Material 15 (`docs/prompts/15/`). **Ainda sem autenticação**: o login só prepara a interface.

## Rodar

```bash
cp .env.example .env     # VITE_API_BASE_URL=http://localhost:3000 (o .env não é versionado)
pnpm install
pnpm dev                 # http://localhost:5173
pnpm build && pnpm lint
pnpm test                # Vitest + Testing Library (9 testes)
```

## Rotas (todas públicas por enquanto)

| Rota | Página |
| --- | --- |
| `/` | redireciona para `/login` |
| `/login` | formulário de e-mail e senha (sem ação) |
| `/dashboard` | área que será autenticada |
| `/unauthorized` | acesso negado |

## Estrutura

`src/api/apiClient.ts` (URL base da API) · `src/pages/` · `src/routes/AppRoutes.tsx` · `src/styles/global.css`.

O backend está em [`../mindhub-backend`](../mindhub-backend). Autenticação e rotas protegidas vêm nos próximos materiais.

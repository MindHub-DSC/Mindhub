# UC24 — Autenticar Usuário (interface base): relatório da fase A (tabela de cobertura)

> **Regras:** uma linha por item; o teste foi conferido no código e **executado** (`01-testes-caracterizacao.md`: 9 passando). Evidências em `docs/uc/uc24/evidencias/fase-B/`.
> **Natureza dos testes:** o código já existia (base criada antes dos testes). Por isso os testes **passaram de primeira** e são **caracterização**, não RED. A prova de que cada um **pode falhar** é a **mutação** (estragar o código, ver o teste falhar, restaurar), evidências 02 a 10, e `git diff --exit-code -- frontend/src` = 0 depois de restaurar (evidência 11).
> **Arquivos:** `rotas` = `frontend/src/routes/AppRoutes.test.tsx`; `login` = `frontend/src/pages/LoginPage.test.tsx`; `api` = `frontend/src/api/apiClient.test.ts`.

| Item | Teste que prova | Prova de que pode falhar | Situação |
|---|---|---|---|
| RF01 / CA01 (`/` → `/login`) | `rotas > AppRoutes (rotas públicas do Material 15) > CA01: a rota / redireciona para /login e mostra a página de login` | Mutação 02 (redireciona para `/dashboard`) e 10 | Coberto |
| RF02 / CA02 (`/login` mostra o formulário) | `rotas > … > CA02: a rota /login mostra o formulário de login` | Mutação 10 (rota renomeada) | Coberto |
| RF03 / CA03 (`/dashboard`) | `rotas > … > CA03: a rota /dashboard mostra a área autenticada (ainda sem proteção)` | Mutação 09 | Coberto |
| RF04 / CA04 (`/unauthorized`) | `rotas > … > CA04: a rota /unauthorized mostra "Acesso negado"` | Mutação 07 | Coberto |
| RF02 / CA05 (e-mail) | `login > LoginPage (interface preparada, sem login real) > CA05: mostra o campo de e-mail do tipo email com o placeholder do material` | Mutação 03 | Coberto |
| RF02 / CA06 / RN-UC24-04 (senha oculta) | `login > … > CA06: mostra o campo de senha do tipo password, que não exibe o texto digitado` | Mutação 04 | Coberto |
| RF02 / CA07 (botão "Entrar") | `login > … > CA07: tem o botão "Entrar" que envia o formulário` | Mutação 05 | Coberto |
| RF08 / CA08 / FA01 (envio não chama a API) | `login > … > CA08 (caracterização): enviar o formulário ainda não chama a API` | Mutação 06 (`onSubmit` com `fetch`) | Coberto — **limite:** só observa `fetch`; não observa `XMLHttpRequest` nem navegação nativa (o teste a impede de propósito) |
| RF05 / CA09 (`API_BASE_URL`) | `api > apiClient > CA09: API_BASE_URL vem de VITE_API_BASE_URL` | Mutação 08 (URL fixa) | Coberto |
| RF06 / CA10 (`.env` ignorado, `.env.example` versionado) | nenhum teste automatizado | Evidência `16-env-ignorado-pelo-git.md` (`git check-ignore -v` e `git ls-files`) | Coberto por evidência de comando |
| RF07 / CA11 (estrutura e limpeza) | nenhum teste automatizado | Evidência `18-estrutura-de-pastas.md` | Coberto por evidência de comando |
| RF09 / CA12 (`build` e `lint`) | nenhum teste automatizado | Evidências `12-regressao-build.md` e `13-regressao-lint.md` (exit 0) | Coberto por evidência de comando |
| Rotas abertas no **navegador real** e CSS aplicado visualmente | nenhum | — | **Aguardando evidência** (a extensão do navegador não estava disponível; os testes usam jsdom, que não renderiza CSS) |
| Login real, token JWT, rotas protegidas, perfil | nenhum | — | **Não implementado** (ADR-0003) |
| Rota desconhecida, falta de `VITE_API_BASE_URL`, botão desabilitado | nenhum | — | **Aguardando decisão** (P2, P3, P4) |

**Contagem (15 linhas):** Coberto 12 · Aguardando evidência 1 · Não implementado 1 · Aguardando decisão 1 (agrupa 3 pendências).

## Conferência do checklist do material, item por item ("material não é prova")

| Item do checklist (página 11–12) | Resultado conferido |
|---|---|
| Projeto criado com Vite e React TypeScript | Sim: `package.json`, `tsconfig.app.json`, `vite.config.ts` |
| Dependências instaladas com `npm install` | **Diferente:** instaladas com **pnpm** (ADR-0004); evidência `14` |
| React Router DOM instalado | Sim: 7.18.7 (evidência `15`) |
| Estrutura de pastas organizada | Sim (evidência `18`) |
| Arquivos desnecessários removidos | Sim: `App.css`, `index.css`, `assets/`, `public/icons.svg`; `public/vite.svg` **não existia** no modelo gerado |
| Variável `VITE_API_BASE_URL` configurada | Sim (`.env` local e `.env.example`) |
| `.env.example` criado / `.env` no `.gitignore` | Sim (evidência `16`) |
| Páginas de Login, Dashboard e Acesso Negado | Sim (testes CA02–CA07) |
| `AppRoutes.tsx` funcionando | Sim em jsdom (testes CA01–CA04); **navegador real: Aguardando evidência** |
| `apiClient.ts` criado | Sim (CA09) |
| CSS global aplicado | Importado em `main.tsx`; **efeito visual: Aguardando evidência** |
| Rotas testadas no navegador | **Não executado pelo assistente** |

## Divergências entre o material e o que foi feito

1. `pnpm` em vez de `npm` (ADR-0004). 2. Versões atuais do gerador (React 19, Vite 8, TypeScript 7), não as do material. 3. `LoginPage`, `DashboardPage` e `UnauthorizedPage` foram **reformatadas** (mesmo conteúdo e textos; quebras de linha do JSX diferem do PDF; o PDF omite estilos de `.form label/input`, acrescentados em `global.css`). 4. `apiClient.ts` ganhou a anotação `: string`. 5. Acrescentados testes e `src/test/setup.ts`.

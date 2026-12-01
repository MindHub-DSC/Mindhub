# Resumo da execução — UC24 (Autenticar Usuário, interface base do frontend)

> Só fatos desta execução. O que não foi feito está dito. Siglas: **UC** (caso de uso), **ADR** (registro de decisão arquitetural), **JWT** (token de acesso), **RED/GREEN** (teste falhando / código mínimo que o faz passar), **PR** (*Pull Request*).

## 1. Ponto de partida

O prompt `uc-autenticar.md` pede, para um projeto de frontend novo, especificação, base do projeto, ferramentas de teste e fatias em TDD, a partir do material em PDF. O estudante mandou ainda: verificar se o backend é o repositório ou uma pasta dentro dele, e criar o frontend no mesmo repositório. A execução foi em **modo rápido**, com padrões recomendados, após o "sim" ao plano. O prompt manda uma etapa por vez com validação; isso **não foi seguido**.

## 2. Decisões (por delegação; precisam de revisão)

| Item | Valor |
|---|---|
| Repositório | a raiz é `Mindhub/`; o backend **já era** subpasta (`mindhub-backend/`); **nada foi movido ou renomeado** (ADR-0004) |
| `UC` | UC24 — Autenticar Usuário (**código proposto**, fora do catálogo) |
| `PASTA` / `BACKEND` | `frontend/` / `mindhub-backend/` |
| Gerenciador | pnpm (o material cita npm) |
| Escopo | só a base de interface; login real, JWT e rotas protegidas **fora** (ADR-0003) |

## 3. Etapa 1

Busca no repositório e no GitHub. **Divergência central:** o material diz que a API tem Login e JWT; a busca por `jwt|bcrypt|senha|login` no backend **não achou nada**, e não há Issue sobre autenticar. Criados: `docs/planejamento/uc24-autenticar-usuario/` (`00-referencia-e-busca.md`, `uc-24.md`, `03-planejamento-github.md`), `docs/adr/0003` e `0004` (propostas), `docs/uc/uc24/relatorios/A.md`. **Não existem** `method/`, `state.yaml`, `project-profile.md` nem validadores; nada disso foi inventado.

## 4. Planejamento no GitHub

Apenas **proposta** (Epic e 5 fatias). **Nenhuma Issue criada**, nenhum Project; sem número de Issue real, os commits não citam `refs #N`.

## 5. Etapa 2 (base) e Etapa 3 (testes)

- **Base:** `frontend/` (React 19, Vite 8, TypeScript 7, `react-router-dom` 7.18.7) com as páginas e rotas do PDF; já estava no PR #157.
- **Testes:** Vitest 5.1.2, jsdom e Testing Library. **9 testes** (4 de rotas, 4 do login, 1 de `apiClient`).
- **Não é TDD:** o código existia antes. Os testes passaram **de primeira** e são **caracterização** (não há RED). A prova de que podem falhar é a **mutação**: 9 mutações (a `10` quebra CA01 e CA02), cada uma acusada pelo teste esperado, e `git diff --exit-code -- frontend/src` = 0 depois de restaurar.
- **Ferramentas:** `pnpm install --frozen-lockfile`, build, lint e `git check-ignore` do `.env` com saída real.

## 6. Cobertura

`docs/uc/uc24/relatorios/A.md`: 12 Coberto (9 por teste + 3 por evidência de comando) · 1 Aguardando evidência · 1 Não implementado · 1 Aguardando decisão. Inclui a conferência do checklist do material item por item.

## 7. O que ficou diferente do prompt

- Sem validação do estudante entre as etapas; sem as perguntas iniciais.
- Sem `method/`, `state.yaml` e validadores (não existem).
- Base criada **antes** da Etapa 1 e dos testes; por isso não há RED.
- Versões instaladas as mais recentes do registro, não consultadas em outra fonte.
- Textos das páginas iguais ao PDF, mas com JSX reformatado; `global.css` ganhou estilos de `.form` que o PDF omitia.

## 8. Autorizações que afetaram o ambiente

O ambiente **bloqueou** duas vezes a limpeza de arquivos e a criação do `.env`, e depois o commit/PR do frontend; eu não contornei. O **estudante** executou: remoção dos arquivos do template, criação do `frontend/.env`, commit e push do PR #157, e subiu `pnpm dev`. Instalei dependências do frontend e iniciei/encerrei um servidor de desenvolvimento temporário na porta 5173 (processo meu).

## 9. Resultados verificados (`docs/uc/uc24/evidencias/fase-B/`)

| Evidência | Resultado |
|---|---|
| `01` testes | 9 passando (caracterização) |
| `02`–`10` mutações | 9 de 9 acusadas; arquivos restaurados |
| `11` regressão | 9 passando; `git diff --exit-code -- frontend/src` = 0 |
| `12` build / `13` lint | exit 0 / exit 0 |
| `14`–`17` instalação, versões, `.env` ignorado, peer deps | exit 0; `.env` ignorado; 0 avisos de peer |
| `18` estrutura | confere com o material |

Caminhos pessoais da máquina foram trocados por `<REPO>` nas saídas, com declaração em cada arquivo.

## 10. O que ainda não tem prova

- As três rotas e o CSS **no navegador real**: a extensão do navegador estava desconectada. (O estudante rodou `pnpm dev`; falta ele confirmar o que viu.)
- Pendências P1 a P5 da especificação.

## 11. Além do prompt

Verificação da estrutura do repositório e criação do `frontend/` por instrução do estudante; ADR-0004.

## 12. Onde está tudo

Branch `feature/uc24-autenticar-frontend` (empilhada sobre `feature/frontend-base-react`, PR #157). Pasta local: `Mindhub/`. Número de Issue/PR do UC24: ver o PR criado ao final da sessão; Issues: nenhuma.

## 13. Pendente

Responder P1–P5; confirmar as rotas no navegador; **decidir se o backend terá login/JWT** (bloqueia o próximo material); criar a Epic e as sub-issues, se desejado.

**Próximo passo:** revisar a especificação e o PR. **Perguntas em aberto:** P1 (código UC24), P2 (rota desconhecida), P3 (sem `VITE_API_BASE_URL`), P4 (botão "Entrar" desabilitado?), P5 (autenticação no backend).

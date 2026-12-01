# ADR-0005 — UC25: trabalho além do módulo 3, sem CI e estado em Markdown

- **Situação:** **Aceita** pelo estudante em 2026-12-01 (redigida pelo assistente)
- **Data:** 2026-12-01
- **Casos de uso:** UC25 — Entrar com e-mail e senha

## Contexto

O módulo 3 entrega a fatia no núcleo, com repositório em memória. O UC25 precisa de senha guardada, banco, rota e JWT, e de tela ligada à API, que são assuntos de módulos seguintes. O repositório também não tem `method/`, `state.yaml` nem validadores, e não tem CI (`.github/workflows` não existe).

## Decisão

1. O UC25 inclui trabalho **além do módulo 3**, em PRs próprios que **não são fatias**: PRE-1 (senha no UC01 e *migration*), ADP-1 (rota, módulo, repositório TypeORM de busca por e-mail, JWT) e ADP-2 (ligação da tela à API, se necessário). A ordem: fatias da API, adaptadores, fatias da tela.
2. **Não se cria CI.** Antes e depois de cada integração roda-se uma verificação local (backend: `pnpm build`, `pnpm lint`, `pnpm test`; frontend: `pnpm build`, `pnpm lint`, `pnpm test`), em cópia limpa. O item "CI verde" do gate fica **pendente**.
3. O estado das fatias é registrado em Markdown (`docs/uc/uc25/relatorios/`), porque o `state.yaml` e os validadores não existem. Nada foi inventado para substituí-los.

## Consequências

- (+) Entrega de ponta a ponta, que o módulo 3 sozinho não permite.
- (−) O método do curso é desviado em três pontos (adaptadores, ausência de CI, ausência de `state.yaml`).
- (−) PRs de adaptadores podem passar das ~300 linhas.
- (−) O selo do GitHub não prova nada neste repositório; vale a verificação local.

## Alternativas consideradas

- **Só o núcleo, sem rota nem tela:** rejeitada; o UC não seria observável.
- **Criar CI agora:** rejeitada; o prompt a considera fora do escopo (apoio C).

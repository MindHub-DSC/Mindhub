# ADR-0004 — Estrutura do repositório (`mindhub-backend` e `frontend`) e ferramentas do frontend

- **Situação:** **Proposta** (redigida pelo assistente; quem decide é o estudante)
- **Data:** 2026-12-01
- **Casos de uso:** UC24

## Contexto

1. A instrução recebida era: verificar se o backend é o repositório ou uma pasta dentro dele; criar o frontend no mesmo repositório; mover o backend para uma subpasta `backend` e criar `frontend` no mesmo nível.
2. Verificado: a raiz do repositório é `Mindhub/` (com `docs/`, `README.md`); o backend **já está** na subpasta `mindhub-backend/`. Renomeá-la para `backend` tocaria cerca de 77 arquivos e vários PRs abertos que alteram esse caminho.
3. O material usa `npm`, mas o backend usa `pnpm` (`packageManager`). O gerador atual (`create-vite`) trouxe React 19, Vite 8 e TypeScript 7.

## Decisão

- **Não** mover nem renomear o backend: `mindhub-backend/` e `frontend/` ficam lado a lado.
- Usar **pnpm** também no frontend, para manter uma ferramenta só (diferença declarada em relação ao material, que cita `npm`).
- Aceitar as versões atuais do gerador e do registro (listadas em `docs/uc/uc24/evidencias/fase-B/15-versoes-instaladas.md`).

## Condição para retomar

Se o professor exigir o nome `backend`, renomear com `git mv` em um PR próprio, depois que os PRs abertos que tocam `mindhub-backend/` forem integrados, atualizando as referências.

## Consequências

- (+) Nenhum PR aberto é quebrado; histórico preservado.
- (−) O nome da pasta difere do pedido literal.
- (−) Quem seguir o material à letra (`npm install`) usará outra ferramenta.

## Alternativas consideradas

- **Renomear já:** rejeitada pelo impacto nos PRs abertos.
- **Usar npm no frontend:** rejeitada; dois gerenciadores no mesmo repositório.

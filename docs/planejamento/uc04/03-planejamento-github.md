# 03 — Planejamento no GitHub (apenas proposta)

**Data:** 01/12/2026 · **Nada foi criado, alterado ou movido no GitHub** por este documento. Segue o recorte de `02-parecer-uc04.md` §5 e depende da confirmação das perguntas P1 a P9.

## Reaproveitar a Epic #42

Não criar Epic nem Issue de UC duplicada: o UC04 já tem Epic **#42** e Sub-Issues **#43 a #47**, todas em `Backlog`. O que muda é o escopo da primeira entrega.

| Sub-Issue | Hoje | Ajuste proposto para o recorte "listar Serviços" |
| --- | --- | --- |
| #43 — modelo de leitura público | `OfertaPublica` agrupada por especialista | Definir o item público do **Serviço** (campos de `02-parecer` §4); `OfertaPublica` fica para a busca por critério |
| #44 — seleção | `BuscarOferta` com critério opcional | `ListarServicos` sem critério, com RN01, paginação e ordem estável |
| #45 — consulta no armazenamento | consulta da oferta | Operação **aditiva** no `ServicosRepositorio` (em memória e TypeORM) que une o perfil `ATIVO`; sem tipos ORM no contrato |
| #46 — endpoint | endpoint de busca | `GET /servicos` com validação de `page` e `limit` (400), DTO de resposta próprio e 503 para falha de armazenamento |
| #47 — documentação | documentar | inclui os cenários `.http` e as checagens do `run-checks.sh` (coleção do Material 13) |

## Pendências a registrar antes de qualquer `Ready`

- Decisões D-UC04-01 a D-UC04-05 (viraram P2, P3, P4, P5 e P7).
- Dependência do UC03: a listagem só entrega valor depois que o `POST /servicos` (PRs #135, #139, #142, #145) estiver na `main`.
- Responsável: @leohsm (como nas demais Issues do UC04). Estado inicial: `Backlog`.
- Se as Sub-Issues forem reescritas, usar comentário nas Issues existentes, não novas Issues.

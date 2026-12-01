# 01 — O caso de uso de listagem existe?

**Data:** 01/12/2026 · Busca real, somente leitura.

| O que procurei | Onde | O que encontrei |
| --- | --- | --- |
| Especificação de listagem de Serviços | `docs/casos-de-uso.md` | **UC04 — Buscar Especialistas e Serviços** (Cliente; leitura da oferta vigente; *Derivado — a validar*). O FA-02 prevê "busca sem critério = listagem simples da oferta vigente" |
| Planejamento | `docs/planejamento/uc04/` | 21 artefatos (`01-01` a `02-08`), com Epic, 5 Sub-Issues e matriz de rastreabilidade; `01-13` (evidências de GitHub) existe |
| Epic e Sub-Issues no GitHub | `gh issue list --search UC04` | Epic **#42** e Sub-Issues **#43** (modelo de leitura), **#44** (seleção), **#45** (consulta no armazenamento), **#46** (endpoint), **#47** (documentação). Todas `OPEN`, em `Backlog`; a #42 não tem comentários |
| Listagem no código | `grep @Get / findAll / listar*` em `mindhub-backend/src` | Só `GET /` (template) e `listarPorPerfil(perfilId)` no repositório de Serviços. **Nenhum endpoint de listagem** |
| Outros documentos que citam listagem | `grep` em `docs/` | `uc03/07-*`, `08-*` (menções de passagem) e `trabalho5.md` §9.2 ("uma listagem simples basta no início") |

## Decisão

**Decisão B — o UC existe.** Há especificação documentada, Epic e Sub-Issues. Não se reescreve o UC04 nem se cria Epic duplicada. O documento é avaliado contra a régua em `02-parecer-uc04.md`.

**Desencontro de escopo (Observação):** o UC04 busca *especialistas e Serviços*, com critério; o pedido do estudante é *listar Serviços*. Resolvido na escolha B: propõe-se um **recorte de primeira entrega** dentro do UC04 (ver `02-parecer-uc04.md` §5), sem mudar o UC.

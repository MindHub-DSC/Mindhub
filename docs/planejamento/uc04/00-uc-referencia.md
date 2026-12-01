# 00 — Variáveis do processo e mapa de fontes (prompt `13-uc-listar`)

**Data:** 01/12/2026 · **Responsável:** @leohsm

## Variáveis confirmadas

| Variável | Valor | Origem da confirmação |
| --- | --- | --- |
| `REF` | **UC03 — Publicar Serviço** (`docs/casos-de-uso.md` §UC03, `docs/planejamento/uc03/`, Epic #35). O UC12 do exemplo do prompt é, neste projeto, "Cancelar Reserva" e não tem especificação. | Resposta "sim" do estudante |
| `ENTIDADE` | `Servico` (módulo `oferta`, identificador `id`) | idem |
| `CAMPOS` | Os de `paraResposta` hoje: ver tabela em `02-parecer-uc04.md` §4 (recorte **a confirmar**) | idem; refinamento pendente |
| `ALVO` | **UC04 — Buscar Especialistas e Serviços** (já existe; **Decisão B**, não se cria UC22) | Resposta "B" |
| `ARTEFATOS` | `docs/planejamento/uc04/`, com versionamento | Resposta "sim" |

## Régua (REF)

A régua é a tabela padrão de 17 requisitos mínimos da seção 3.3 do prompt, aplicada ao formato do UC03 em `casos-de-uso.md`. Observação: a especificação do UC03 **não tem RF numerados** (item 11); a régua foi mantida e o item é avaliado nos dois casos.

## Mapa de fontes (seção 2.1)

| Fonte esperada | Encontrada? | Caminho real |
| --- | --- | --- |
| Prompts 01 a 13 | Sim | `docs/prompts/` |
| Modelo de especificação | Parcial | `docs/casos-de-uso.md` (formato compacto, não as 13 seções do UC12) |
| `docs/uc/`, `state.yaml` | Não | — |
| `docs/adr/` | Não | decisões ficam em Issues e nos artefatos `NN-07-decisoes-arquiteturais.md` |
| `method/`, `project-profile.md` | Não | — |
| Código | Sim | `mindhub-backend/` (ponta da cadeia de PRs do UC03, `feature/uc03-13-http-rest-client-verification`) |

**Observação:** ADRs, estado dos UCs e validadores do método não puderam ser verificados. A conferência final (4.6) será manual.

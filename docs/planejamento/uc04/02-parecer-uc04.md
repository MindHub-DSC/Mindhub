# 02 — Parecer do UC04 contra a régua do UC03

**Data:** 01/12/2026 · **Fontes lidas:** `docs/casos-de-uso.md` §UC04 e §UC03, `docs/planejamento/uc04/01-01`, `01-04`, `01-05`, Epic #42, código em `mindhub-backend/src/oferta/`. O UC04 **não foi alterado**.

## 1. Régua (17 requisitos)

| # | Requisito mínimo | Atende? | Evidência | Lacuna / ação |
| --- | --- | --- | --- | --- |
| 1 | Identificação completa | Sim | `casos-de-uso.md` UC04: ID, contexto C2, objetivo, ator, classificação, situação | — |
| 2 | Objetivo claro e verificável | Parcial | "encontrar orientação adequada" | Verificável só via POS-01; reescrever em termos observáveis |
| 3 | Atores e permissões, com pendências | Parcial | Cliente; "A busca exige Usuário cadastrado?" nas Dúvidas e D-UC04-04 | Decisão pendente |
| 4 | Pré-condições | Parcial | "Nenhuma confirmada" | Aceitável; depende de D-UC04-04 |
| 5 | Pós-condições de sucesso e de falha | Parcial | POS-01 e POS-02; **sem pós de falha** | Acrescentar (FE-01 e falha de armazenamento: nada é alterado) |
| 6 | Fluxo principal numerado | Sim | 4 passos | O passo 4 é do ator, fora do sistema |
| 7 | ≥ 1 fluxo alternativo | Sim | FA-01 (lista vazia), FA-02 (sem critério) | — |
| 8 | ≥ 1 fluxo de exceção de persistência/infra | **Não** | só FE-01 (critério fora do formato) | Acrescentar FE de falha de armazenamento; o código já traduz para 503 (`ArmazenamentoIndisponivelFilter`) |
| 9 | RN numeradas, confirmada × candidata | Sim | RN01 `[PROP]`, RN13 documentada | — |
| 10 | Validações e restrições, com indefinidos | Sim | `01-01` §6 e Dúvidas | — |
| 11 | Requisitos funcionais numerados | **Não** | Não há RF nem em UC04 nem no UC03 | Lacuna **herdada da régua/UC03**; os CA das Sub-Issues cumprem o papel |
| 12 | Considerações arquiteturais / unidades | Sim | `01-01` §7–8, `01-02` | Revisar à luz do código (§3) |
| 13 | CA verificáveis ligados a RF/RN | Sim, com ressalva | Epic e Sub-Issues; `01-05` liga CA a POS/FA/FE/RN | Ligação a RF não existe (item 11) |
| 14 | Escopo, incluindo o que está fora | Sim | Epic #42 | — |
| 15 | Rastreabilidade | Sim | `01-05-matriz-rastreabilidade.md` | — |
| 16 | Não inventa regras | Sim | marcações `[PROP]` e "Proposta técnica" | — |
| 17 | **Entidade e dados retornados explícitos** | **Parcial** | "especialista, especialidades, Serviços (título e Modelo), identificadores" (SUB-01); D-UC04-05 aberta | **Lista de campos não definida**; ver §4 |

**Classificação: Completo com ressalvas.** Como especificação, as lacunas estão sinalizadas; para **implementar**, os itens 8 e 17 e as decisões do §6 bloqueiam.

## 2. Conflitos com o código e o estado atual

| # | Achado | Tipo |
| --- | --- | --- |
| C1 | O UC04 depende do UC03 ("bloqueia a consulta de Serviços"). O código do UC03 existe, mas está em Draft PRs (#135, #139, #142, #145, #150), fora da `main`. | Observação |
| C2 | O repositório de Serviços só tem `listarPorPerfil`; não há listagem geral nem paginação. A mudança é **aditiva** (nova operação), sem alterar `adicionar`, `buscarPorId` e `listarPorPerfil`. | Observação |
| C3 | RN01 como filtro (só perfis `ATIVO`) exige conhecer a situação do **perfil**, que fica em outra tabela (`oferta.perfis_especialista`). O `Servico` guarda só `perfilId`; a listagem precisa de uma consulta que una as duas, sem expor TypeORM no contrato. | Observação de projeto |
| C4 | O UC04 diz que ordenação está **fora** do escopo, mas listar com paginação exige uma ordem estável. Já existe `ordem` (identity) usada por `listarPorPerfil`. Proposta: ordem de registro, tratada como detalhe técnico e não como "ranking". | Proposta |
| C5 | A visão pública do UC04 agrupa Serviços por especialista (`OfertaPublica`). O recorte de Serviços (§5) devolve uma **lista plana** de Serviços. É compatível com FA-02, mas muda o modelo de leitura da SUB-01 (#43). | Conflito de escopo a decidir |
| C6 | A Sub-Issue de documentação (#47) e as demais citam rota e DTOs ainda não definidos; a rota `GET /servicos` convive com `POST /servicos` no mesmo controller. | Proposta |

## 3. Reaproveitamento do que existe

`paraResposta` e o DTO de resposta de `POST /servicos` (UC03, #144) podem servir de base; `traduzirFalhaDeConexao` e o filtro 503 já cobrem a falha de armazenamento; os filtros de erro e o `z.strictObject` seguem o padrão. Nada disso foi alterado.

## 4. Dados retornados (`CAMPOS`) — proposta, a confirmar

Atributos reais de `Servico` hoje (`servico.ts`, `paraResposta`):

| Campo | Tipo | Origem | Aparece hoje em resposta HTTP? | Retornar na listagem? | Justificativa |
| --- | --- | --- | --- | --- | --- |
| `id` | uuid | domínio | sim (`POST /servicos`) | **Sim** | necessário para seguir ao UC05/UC08 |
| `perfilId` | uuid | domínio | sim | **Sim** | identifica o especialista (UC05/UC08); não expõe dados do Usuário |
| `titulo` | texto ≤ 120 | domínio | sim | **Sim** | visão pública |
| `descricao` | texto ≤ 2000 | domínio | sim | **Sim (a confirmar)** | pode tornar a lista pesada; decidir se vai na listagem ou só no detalhe |
| `modeloContratacao` | enum | domínio | sim | **Sim** | RN13 |
| `condicoes` (`preco`, `moeda`, `duracaoMinutos`, `modalidade`) | objeto ou null | domínio | sim | **Sim (a confirmar)** | oferta padronizada da Reserva Direta é pública no UC03 POS-04; precisa de confirmação |
| `situacao` | `PUBLICADO` | domínio | sim | **A confirmar** | sempre `PUBLICADO` hoje; só agrega se surgirem outras situações |
| `publicadoEm` | data | domínio | **não** | **Não, sem decisão** | não aprovado em nenhuma resposta; só entra se decidido |
| `ordem` | bigint | ORM | não | **Não** | detalhe interno de persistência |

Nada de dados do Usuário (`nome`, `email`) nem do perfil (`descricao`, `situacao` do perfil) entra na resposta de Serviços.

## 5. Recorte proposto para a primeira entrega (a confirmar)

Dentro do UC04, **listar Serviços publicados sem critério** (FA-02), somente leitura, mantendo RN01 como filtro (Serviços de perfis `ATIVO`). Fora do recorte, mantidos no UC04 para depois: critério de busca (especialidade/área), agrupamento por especialista e `OfertaPublica`. Efeito nas Sub-Issues: ver `03-planejamento-github.md`.

## 6. Perguntas em aberto

| # | Pergunta | Proposta |
| --- | --- | --- |
| P1 | **Recorte:** a primeira entrega é só "listar Serviços sem critério" (§5)? | Sim |
| P2 | **Ator** (D-UC04-04): a listagem é pública ou exige Usuário cadastrado? | Pública, sem autenticação (não há autenticação hoje) |
| P3 | **Perfis `SUSPENSO`** (D-UC04-01): seus Serviços aparecem? | Não aparecem (RN01 como filtro) |
| P4 | **Paginação** (D-UC04-03): padrão e teto? | `page=1`, `limit=20`, teto 100 |
| P5 | **Lista vazia** (FA-01): sucesso? | `200` com lista vazia |
| P6 | **Ordenação** (C4): qual? | Ordem de registro (`ordem`), sem ranking |
| P7 | **Campos** (§4): confirmar `descricao`, `condicoes` e `situacao` na listagem | `descricao` e `condicoes` sim; `situacao` não |
| P8 | **Rota:** `GET /servicos`? | Sim |
| P9 | **Soft delete:** não existe conceito de Serviço removido; entra? | Fora de escopo |

## 7. Ajuste proposto ao texto do UC04 (diff, **não aplicado**)

Em `docs/casos-de-uso.md` §UC04:

```diff
 ### Pós-condições (sucesso)
 - **POS-01:** o Cliente recebe especialistas e serviços compatíveis com o critério informado [T5 §3].
 - **POS-02:** nenhum estado do sistema é alterado [T5 §4.1].
+
+### Pós-condições (falha) [PROP]
+- **POS-03:** em qualquer recusa ou falha, nenhum estado do sistema é alterado e o Cliente não recebe resultado parcial.

 ### Fluxos alternativos e de exceção
 | FE-01 | Critério fora do formato | Recusado na fronteira |
+| FE-02 | Falha ao consultar o armazenamento [PROP] | Resposta genérica de indisponibilidade, sem detalhes internos |
```

## 8. Decisões confirmadas pelo estudante (01/12/2026)

Resposta "ok" às propostas de P1 a P9 e autorização do ajuste do §7 (aplicado em `docs/casos-de-uso.md`: POS-03 e FE-02, ambos marcados `[PROP]`), do versionamento e do push/PR.

| # | Decisão |
| --- | --- |
| P1 | Primeira entrega: listar Serviços sem critério (FA-02) |
| P2 | Listagem pública, sem autenticação |
| P3 | Serviços de perfis `SUSPENSO` não aparecem (RN01 como filtro) |
| P4 | `page` padrão 1, `limit` padrão 20, teto 100 |
| P5 | Lista vazia: `200` com lista vazia |
| P6 | Ordem de registro (`ordem`), sem ranking |
| P7 | Campos: `id`, `perfilId`, `titulo`, `descricao`, `modeloContratacao`, `condicoes`; sem `situacao`, `publicadoEm` nem `ordem` |
| P8 | Rota `GET /servicos` |
| P9 | Remoção de Serviço fora de escopo |

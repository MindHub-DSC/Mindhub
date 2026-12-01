# UC23 — Alterar Perfil de Especialista: referência da execução

> **Origem:** execução do prompt `docs/prompts/14-uc-alterar.md` (Material 14), aplicada ao MindHub com as **respostas recomendadas**, sem rodada de perguntas, por instrução do estudante.
> **Situação:** valores **propostos com aprovação delegada**; precisam ser revalidados pelo estudante na revisão do PR. O gate "Aguardo sua validação" da seção 3.6 foi tratado como **aprovado por delegação**: isso é um desvio do prompt, registrado no resumo da execução.

## Valores desta execução (3.0)

| Variável | Valor | Origem |
|---|---|---|
| Descrição prévia (pergunta 0) | Não existe. Registrado como **Observação**: a Etapa 1 partiu sem descrição prévia do estudante | — |
| `REF` | UC02 — Cadastrar Perfil de Especialista (e UC22 para a resposta) | Recomendado |
| `ENTIDADE` | `PerfilEspecialista` | Recomendado |
| `CHAVE` | `id` (UUID) | Padrão |
| `ALTERAVEIS` | `descricao`, `especialidades` | Recomendado: são os atributos de conteúdo editável; `id`, `usuarioId`, `situacao`, `criadoEm` não são |
| `CAMPOS` | `id`, `usuarioId`, `descricao`, `especialidades`, `situacao`, `criadoEm` (os mesmos do UC22 e do UC02) | Recomendado |
| `ALVO` | UC23 — Alterar Perfil de Especialista | Próximo código livre |
| `ARTEFATOS` | `docs/planejamento/uc23/`, `docs/uc/uc23/`, `docs/adr/` | Segue `docs/planejamento/ucNN/` |
| Versionar? | Sim, em branch local; **sem push, sem PR** | Regra do prompt (push e PR exigem confirmação) |

## Tabela de atributos da classe (3.0, regra 4)

Lida de `perfil-especialista.ts`, `perfil-especialista.orm-entity.ts` e `cadastrar-perfil.dto.ts`.

| Atributo | Tipo | Obrigatório | Origem | Identificador? | Regra de validação hoje | Alterável? | Aparece em resposta HTTP? |
|---|---|---|---|---|---|---|---|
| `id` | UUID | sim | domínio (`randomUUID`) | **sim** | referência não vazia | **não** | sim |
| `usuarioId` | UUID | sim | domínio | não | referência não vazia (UUID na fronteira) | **não** (RN-UC02-01: um perfil por usuário) | sim |
| `descricao` | string | sim | domínio | não | `trim`, 1 a 2000 caracteres | **sim** | sim |
| `especialidades` | string[] | sim | domínio (`Especialidades`) | não | 1 a 20 itens, 1 a 120 caracteres, sem repetição (sem diferenciar caixa) | **sim** | sim |
| `situacao` | `ATIVO`/`SUSPENSO` | sim | domínio / RN01 | não | valor conhecido | **não** (UC18/UC19) | sim |
| `criadoEm` | data/hora | sim | domínio | não | data válida | **não** | sim |

### Decisão atributo → alterável → retornado

| Atributo | Alterável? | Retornado? | Justificativa |
|---|---|---|---|
| `id` | não | sim | Identificador; imutável |
| `usuarioId` | não | sim | Vínculo de dono; mudar contornaria RN-UC02-01 |
| `descricao` | **sim** | sim | Conteúdo editável; mesma regra do UC02 (regra 12) |
| `especialidades` | **sim** | sim | Idem; a lista enviada **substitui** a anterior |
| `situacao` | não | sim | Muda só por UC18/UC19 |
| `criadoEm` | não | sim | Dado de controle |

## Fontes localizadas (2.1) e estrutura (2.2)

Idêntico ao registrado em `docs/planejamento/uc22/00-uc-referencia.md`. Faltam: `method/`, `project-profile.md`, `http-rest-client/` e `run-checks.sh` (observações, não bloqueiam). Criados nesta execução: `docs/planejamento/uc23/`, `docs/uc/uc23/`, `docs/adr/`.

## Escopo

Uma entidade e uma operação. Fora: alterar `situacao` (UC18/UC19), alterar vários perfis, remover/restaurar perfil, controle de concorrência (ADR-0001), autenticação (ADR-0002).

# UC23 — Alterar Perfil de Especialista

> **Situação:** especificação **proposta** (Decisão A), moldada em UC02 (`docs/casos-de-uso.md`) e no prompt `14-uc-alterar.md`. **[recomendado]** = padrão sugerido pelo prompt, adotado por delegação do estudante; **[candidata]** = regra sem fonte documental. Itens não confirmados "precisam ser confirmados na especificação original".

## 1. Identificação

- **ID:** UC23 · **Contexto:** C2 — Oferta Profissional · **Sistema:** MindHub · **Tipo:** atualizar.

## 2. Objetivo

Permitir alterar a **descrição** e/ou as **especialidades** de um Perfil de Especialista existente, identificado pelo `id`.

## 3. Atores

**Ator principal:** cliente HTTP que conhece o `id`. **[recomendado]** Pública por enquanto (D1: não há autenticação). **Risco declarado:** qualquer pessoa que conheça o `id` altera o perfil; mitigação adiada para o UC de autenticação (ADR-0002).

## 4. Pré-condições

1. O perfil existe (`id`), em qualquer situação **[candidata, Q1]**.
2. O armazenamento está disponível.

## 5. Pós-condições

- **Sucesso:** o perfil tem os novos valores dos atributos enviados; os atributos **não enviados** e os não alteráveis (`id`, `usuarioId`, `situacao`, `criadoEm`) continuam **iguais**; o sistema devolve o perfil atualizado.
- **Falha:** **nada foi alterado** (nenhum atributo, nem parcialmente).

## 6. Fluxo principal

1. O ator solicita `PATCH /especialistas/:id` com corpo `{ descricao?, especialidades? }`.
2. A fronteira confere: `:id` é UUID; o corpo é um objeto **estrito** (só `descricao` e `especialidades`, com os tipos corretos).
3. O Controller delega a `AlterarPerfilEspecialista`.
4. O caso de uso busca o perfil pelo `id` (`buscarPorId`, do UC22).
5. O domínio aplica `perfil.alterar(...)`: exige ao menos um atributo e aplica **as mesmas regras do cadastro** (RN-UC23-02), devolvendo o perfil alterado.
6. O caso de uso grava com `atualizar(perfil)` (uma única instrução que atualiza só `descricao` e `especialidades`).
7. O sistema responde `200 OK` com o perfil atualizado.

## 7. Fluxos alternativos e de exceção

| Código | Tipo | Condição | Comportamento |
|---|---|---|---|
| FA01 | Recusa de domínio | UUID válido, sem perfil | `404` `{ statusCode, message: "Perfil de especialista não encontrado." }` |
| FA02 | Entrada inválida | `:id` não é UUID | `400` na fronteira; caso de uso não chamado |
| FA03 | Recusa de domínio | Valor inválido (descrição vazia/só espaços/> 2000; especialidades vazias, > 20, item vazio/> 120, repetidas) | `400` `{ statusCode, message }` com a mensagem do domínio; **nada gravado** |
| FA04 | Entrada inválida | Corpo traz atributo **não alterável** ou desconhecido (`id`, `usuarioId`, `situacao`, `criadoEm`…) ou tipo errado | `400` na fronteira (**rejeitado**, não ignorado, como no `POST`); nada gravado |
| FA05 | Recusa de domínio | Corpo vazio `{}` | `400` `"Informe ao menos um atributo a alterar."` **[recomendado]**; nada gravado |
| FA06 | Variação | Valor igual ao atual | `200` com o perfil (sucesso idempotente) **[recomendado]** |
| FE01 | Falha técnica | A gravação não pode ser concluída | `503` genérico; **nada alterado pela metade** (a gravação é uma única instrução atômica) |

Ordem de verificação: formato (FA02, FA04) → existência (FA01) → conteúdo (FA05, FA03) → gravação (FE01). Logo, `404` tem precedência sobre `400` de domínio.

## 8. Regras de negócio

| ID | Regra | Estado |
|---|---|---|
| RN-UC23-01 | Só `descricao` e `especialidades` são alteráveis | Confirmada (decisão desta especificação) |
| RN-UC23-02 | As regras de validação são **as do cadastro** (`validarDescricao`, `Especialidades.criar`), reaproveitadas, sem duplicar | Confirmada (regra 12 do prompt) |
| RN-UC23-03 | Ao menos um atributo alterável deve ser enviado | Candidata |
| RN-UC23-04 | Atributo não enviado permanece com o valor anterior; `especialidades` enviada **substitui** a lista inteira | Confirmada |
| RN-UC23-05 | Uma alteração recusada ou que falha não grava nada | Confirmada |
| RN-UC23-06 | `id`, `usuarioId`, `situacao` e `criadoEm` não mudam por este UC | Confirmada |
| RN-UC23-07 | Perfil `SUSPENSO` pode ter descrição e especialidades alteradas | **Candidata (Q1)** — RN01 limita publicar e receber solicitações, não a edição |
| RN-UC23-08 | Em alterações simultâneas vale a última gravação (*last write wins*) | **Candidata**; **não implementada** (ADR-0001) |
| RN-UC23-09 | Alterar para o valor atual é sucesso | Candidata |

## 9. Validações e restrições

`descricao`: `trim`, 1 a 2000 caracteres. `especialidades`: 1 a 20 itens, 1 a 120 caracteres cada após `trim`, sem repetição ignorando caixa. Corpo: objeto estrito. **Não definido:** autenticação/autorização; controle de concorrência; edição de perfil suspenso (Q1).

## 10. Requisitos

- **RF01** — Alterar o perfil localizado por `id` (`CHAVE`).
- **RF02** — `ALTERAVEIS` = `descricao` e `especialidades`; demais atributos do corpo são recusados.
- **RF03** — Reaproveitar as regras de validação do cadastro.
- **RF04** — Responder `200` com o perfil atualizado, com exatamente os `CAMPOS` do UC22.
- **RF05** — `404` para perfil inexistente; `400` para `id` inválido, valor inválido, atributo não alterável e corpo vazio.
- **RF06** — Falha de gravação: `503` genérico sem alteração parcial.
- **RF07** — Aditividade: UC02 e UC22 não mudam de contrato.

## 11. Considerações arquiteturais (unidades de trabalho)

| # | Unidade | Camada |
|---|---|---|
| 1 | `PerfilEspecialista.alterar` (comportamento nomeado, devolve novo perfil) | Domínio |
| 2 | `PerfisEspecialistaRepositorio.atualizar(perfil)`: **operação nova**, sem alterar `adicionar`/`buscarPorUsuario`/`buscarPorId`; grava só `descricao` e `especialidades` e falha com `PerfilNaoEncontrado` se nenhuma linha foi afetada | Domínio (porta) |
| 3 | `AlterarPerfilEspecialista` (caso de uso) | Aplicação |
| 4 | Implementação em memória e TypeORM (`update` por `id`, sem migration) | Infra |
| 5 | `PATCH /especialistas/:id`, `alterarPerfilSchema` (`strictObject` com dois campos opcionais), reaproveitando `paraResposta` | HTTP |
| 6 | Testes: domínio, aplicação, contrato do repositório, HTTP sem banco, integração e e2e; três testes específicos (recusada não grava; não alterados permanecem; duas alterações em sequência valem a última) | Testes |
| 7 | Cenários em `mindhub-backend/requests.http` | Verificação |
| 8 | ADR-0001 (concorrência) e ADR-0002 (acesso sem autenticação) | Documentação |

**Escolha de método:** `PATCH`, porque há **dois** atributos alteráveis (recomendação do prompt para mais de um). Condição para reavaliar: se `PUT` for exigido por cliente que sempre envia o perfil completo.

## 12. Critérios de aceite

- **CA01 (RF01, RF04):** `PATCH` válido → `200`, corpo com os seis `CAMPOS` e os novos valores.
- **CA02 (RF01):** o valor novo foi **gravado** (relido por busca).
- **CA03 (RN-UC23-04, RN-UC23-06):** atributos não alterados continuam iguais.
- **CA04 (RN-UC23-05):** uma alteração recusada não grava nada.
- **CA05 (RF05, FA01):** perfil inexistente → `404`.
- **CA06 (RF05, FA02):** `id` inválido → `400`, caso de uso não chamado.
- **CA07 (RF03, FA03):** valor inválido → `400` com a mensagem do cadastro.
- **CA08 (RF02, FA04):** atributo não alterável/desconhecido no corpo → `400`.
- **CA09 (RN-UC23-03, FA05):** corpo vazio → `400`.
- **CA10 (RN-UC23-09, FA06):** mesmo valor → `200`.
- **CA11 (RF06, FE01):** falha de armazenamento → `503` genérico, nada alterado pela metade.
- **CA12 (RN-UC23-07):** perfil `SUSPENSO` é alterado e continua `SUSPENSO`.
- **CA13 (RN-UC23-08):** duas alterações em sequência deixam o valor da última (documenta *last write wins*; não é teste de concorrência real).
- **CA14 (RF07):** os testes de UC02 e UC22 continuam passando.
- **CA15:** cada CA tem teste e cenário `.http`.

### Rastreabilidade

| Item | CA |
|---|---|
| Fluxo principal / RF01 / RF04 | CA01, CA02 |
| RN-UC23-04 / RN-UC23-06 | CA03 |
| RN-UC23-05 | CA04 |
| FA01 / RF05 | CA05 |
| FA02 | CA06 |
| FA03 / RF03 / RN-UC23-02 | CA07 |
| FA04 / RF02 / RN-UC23-01 | CA08 |
| FA05 / RN-UC23-03 | CA09 |
| FA06 / RN-UC23-09 | CA10 |
| FE01 / RF06 | CA11 |
| RN-UC23-07 | CA12 |
| RN-UC23-08 | CA13 (+ ADR-0001) |
| RF07 | CA14 |
| Todos | CA15 |

## 13. Escopo

**Dentro:** alterar `descricao` e `especialidades` de **um** perfil. **Fora:** alterar `situacao` (UC18/UC19), `usuarioId`, remover/restaurar, alterar em lote, **controle de concorrência** (regra candidata *last write wins*, ADR-0001), autenticação (ADR-0002), outras entidades (ex.: `Servico`, UC03).

## Perguntas em aberto

- **Q1.** Perfil `SUSPENSO` pode ser editado? (adotado: sim.)
- **Q2.** `PATCH` está confirmado? A lista de `especialidades` substitui a anterior, sem "adicionar/remover item"?
- **Q3.** Quem poderá alterar quando houver autenticação (só o dono, `usuarioId`)? (ADR-0002.)
- **Q4.** `404` deve ter precedência sobre `400` de corpo vazio (como adotado)?

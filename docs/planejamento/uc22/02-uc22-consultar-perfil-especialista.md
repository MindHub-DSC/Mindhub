# UC22 — Consultar Perfil de Especialista

> **Situação:** especificação **proposta** (Decisão A), moldada em UC02 (`docs/casos-de-uso.md`) e no padrão de consulta do prompt 14. Decisões marcadas **[recomendado]** foram adotadas por instrução do estudante ("use os recomendados") e **precisam ser revalidadas**; **[candidata]** = regra proposta sem fonte documental.
> **Legenda:** **[existente]** = já consta no código ou no UC02.

## 1. Identificação

- **ID:** UC22 · **Contexto:** C2 — Oferta Profissional · **Sistema:** MindHub
- **Tipo:** consulta (não altera dados).

## 2. Objetivo

Permitir a consulta de **um** Perfil de Especialista a partir do seu `id`, devolvendo os dados definidos na seção 10.

## 3. Atores

**Ator principal:** cliente HTTP que conhece o `id` do perfil. **[recomendado]** A consulta é **pública por enquanto**, como o cadastro (D1: autenticação não existe). Ver ADR-0002.

## 4. Pré-condições

1. O sistema está operacional e o armazenamento está disponível.
2. O ator informa um `id` na rota. (Existência do perfil **não** é pré-condição: é o FA01.)

## 5. Pós-condições

- **Sucesso:** o sistema devolveu os dados do perfil; nada foi criado, alterado ou removido.
- **Falha:** nenhum perfil foi devolvido; nada foi criado, alterado ou removido.

## 6. Fluxo principal

1. O ator solicita `GET /especialistas/:id`.
2. A fronteira HTTP confere que `:id` é um UUID.
3. O Controller delega ao caso de uso `ConsultarPerfilEspecialista`.
4. O caso de uso pede ao repositório o perfil pelo `id` (`buscarPorId`, operação nova).
5. O repositório devolve o perfil.
6. O sistema representa o perfil (mesmo mapeamento do UC02) e responde `200 OK`.

## 7. Fluxos alternativos e de exceção

| Código | Tipo | Condição | Comportamento |
|---|---|---|---|
| FA01 | Recusa de domínio | UUID válido, sem perfil com esse `id` | `404` `{ statusCode: 404, message: "Perfil de especialista não encontrado." }` |
| FA02 | Entrada inválida | `:id` não é UUID (ex.: `GET /especialistas/abc`) | `400` na fronteira, no formato do `StandardSchemaValidationPipe` [existente]; o caso de uso **não** é chamado |
| FE01 | Falha técnica | O armazenamento não responde | `503` genérico (`ArmazenamentoIndisponivelFilter` [existente]), sem expor a causa; nada é alterado |

*Nota de adaptação:* o modelo do CeliLac usava `500` na falha de consulta. No MindHub a semântica **já adotada** é `503` para banco indisponível; ela é reaproveitada.

## 8. Regras de negócio

| ID | Regra | Estado |
|---|---|---|
| RN-UC22-01 | A consulta não tem efeitos colaterais | Confirmada (definição do UC) |
| RN-UC22-02 | Um perfil é consultável em **qualquer situação** (`ATIVO` ou `SUSPENSO`); a resposta informa a `situacao` | **Candidata** — RN01 restringe publicar e receber solicitações, não a leitura. Ver pergunta Q1 |
| RN-UC22-03 | A resposta contém **exatamente** os seis `CAMPOS` da seção 10 | Confirmada (coerente com o UC02) |
| RN-UC22-04 | Identificador fora do formato UUID é recusado antes de qualquer consulta | Confirmada |

## 9. Validações e restrições

- `:id` deve ser UUID (qualquer versão aceita por `z.uuid()`).
- **Não definido:** autenticação e permissões; visibilidade de perfil suspenso para terceiros (Q1).

## 10. Requisitos e relacionamentos

### Atributos de `PerfilEspecialista` e decisão de retorno

| Atributo | Tipo | Obrigatório | Origem | Identificador? | Retornado? |
|---|---|---|---|---|---|
| `id` | UUID | sim | domínio | **sim (CHAVE)** | sim |
| `usuarioId` | UUID | sim | domínio | não | sim [existente no UC02] |
| `descricao` | string (1–2000) | sim | domínio | não | sim |
| `especialidades` | string[] (1–20 itens) | sim | domínio | não | sim |
| `situacao` | `ATIVO`/`SUSPENSO` | sim | domínio/ADR (RN01) | não | sim |
| `criadoEm` | data/hora (ISO 8601 na resposta) | sim | domínio | não | sim |

Resposta: o mesmo `PerfilEspecialistaResponse` e `paraResposta` já usados no UC02. Nenhum atributo novo.

### Requisitos

- **RF01** — Operação que devolve um perfil a partir do `id`.
- **RF02** — Recusar `id` que não seja UUID com `400`, sem chamar o caso de uso.
- **RF03** — Responder `404` quando não há perfil com o `id`.
- **RF04** — Devolver exatamente os seis `CAMPOS`.
- **RF05** — Responder `503` genérico quando o armazenamento falhar.
- **RF06** — Aditividade: `POST /especialistas` (UC02) não muda de contrato nem de comportamento.

## 11. Considerações arquiteturais (unidades de trabalho)

1. `PerfisEspecialistaRepositorio.buscarPorId(id)` — **aditivo**; `adicionar` e `buscarPorUsuario` intactos.
2. Exceção de domínio `PerfilNaoEncontrado` (`oferta/dominio/erros.ts`), traduzida para `404` no `ErrosDeOfertaFilter`.
3. Caso de uso `ConsultarPerfilEspecialista` (aplicação, sem HTTP/ORM).
4. Implementação em memória (`test/support`) e TypeORM, mesma suíte de contrato.
5. Endpoint `GET /especialistas/:id` com `@Param('id', { schema: z.uuid() })`, reaproveitando `paraResposta`.
6. Testes: unitário (caso de uso), contrato do repositório, HTTP sem banco, integração e e2e com PostgreSQL.
7. Cenários em `mindhub-backend/requests.http`.
8. Sem migration (`id` já é chave primária).

Regras herdadas respeitadas: domínio sem TypeORM/HTTP; dois mappers separados; nomes existentes preservados (`id`, `usuarioId`).

## 12. Critérios de aceite

- **CA01 (RF01, RN-UC22-01):** `GET /especialistas/:id` de perfil existente → `200` e o perfil.
- **CA02 (RF04, RN-UC22-03):** o corpo tem exatamente `id`, `usuarioId`, `descricao`, `especialidades`, `situacao`, `criadoEm`.
- **CA03 (RF03, FA01):** UUID válido sem perfil → `404` com a mensagem de FA01.
- **CA04 (RF02, RN-UC22-04, FA02):** id não UUID → `400`; o caso de uso não é chamado.
- **CA05 (RF05, FE01):** armazenamento indisponível → `503` genérico, sem SQL nem causa.
- **CA06 (RN-UC22-02):** perfil `SUSPENSO` é devolvido com `situacao: "SUSPENSO"`.
- **CA07 (RF06):** os testes de `POST /especialistas` continuam passando sem alteração.
- **CA08 (RN-UC22-01):** a consulta não altera dados (relido no banco).
- **CA09:** cada CA tem teste automatizado e cenário em `requests.http`.

### Rastreabilidade

| Item | Cobertura |
|---|---|
| RF01 / RN-UC22-01 / fluxo principal | CA01, CA08 |
| RF02 / RN-UC22-04 / FA02 | CA04 |
| RF03 / FA01 | CA03 |
| RF04 / RN-UC22-03 | CA02 |
| RF05 / FE01 | CA05 |
| RN-UC22-02 | CA06 |
| RF06 | CA07 |
| Todos | CA09 |

## 13. Escopo

**Dentro:** consultar **um** perfil por `id`. **Fora (novas execuções):** consultar por `usuarioId`, listar/buscar especialistas (UC04), Serviços do perfil, filtros, paginação, autenticação e permissões, novos atributos.

## Perguntas em aberto

- **Q1.** Terceiros devem enxergar perfil `SUSPENSO`? (adotado: sim, com `situacao` visível.) Impacta o UC04, que propõe ocultar suspensos na busca.
- **Q2.** Os códigos UC22/UC23 são aceitos para o catálogo?
- **Q3.** Quando houver autenticação, a consulta continua pública? (ADR-0002.)

## Decisões delegadas

| # | Decisão | Adotado |
|---|---|---|
| P1 | `id` como `CHAVE` | Recomendado |
| P2 | Retornar os seis campos do UC02 | Recomendado |
| P3 | Consulta pública | Recomendado (ADR-0002) |
| P4 | `400` no formato do pipe de schema | Recomendado |
| P5 | Falha de armazenamento = `503` (padrão do projeto) | Recomendado |
| P6 | Exceção `PerfilNaoEncontrado` | Recomendado |

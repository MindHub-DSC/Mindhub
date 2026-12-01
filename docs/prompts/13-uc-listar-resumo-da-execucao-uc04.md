# Resumo da execução do prompt `13-uc-listar.md` no UC04 (Listar Serviços)

Este texto conta, em linguagem corrida, o que foi feito em 01/12/2026: o que o prompt pediu, o que foi entregue, o que deu errado e onde está cada coisa. Os números de Issues, PRs e commits foram obtidos por comando durante a execução.

## 1. Ponto de partida

O prompt pede que um caso de uso de **listagem** seja levado da especificação à implementação verificada, reaproveitando o processo dos Materiais 01 a 13. Ele trabalha em duas etapas: primeiro especificar e parar para validação; só depois implementar. Antes de fazer a execução do prompt, rodei também os guias pós-atividade dos Materiais 11 e 12 e o próprio Material 13 (coleção REST Client e `run-checks.sh`), que o `uc-listar` toma como base.

## 2. Decisões do estudante

- **Referência:** UC03 — Publicar Serviço (o UC12 do exemplo do prompt é "Cancelar Reserva" neste projeto e não tem especificação).
- **Entidade:** `Servico`. **Pasta dos artefatos:** `docs/planejamento/uc04/`, com versionamento.
- **Alvo:** o **UC04** já existia; o estudante escolheu a **Decisão B** (avaliar, não criar um UC22).
- **Recorte (P1 a P9, aceitos com "ok"):** só listar Serviços sem critério; pública; perfis suspensos ocultos; `page` 1, `limit` 20, teto 100; lista vazia é 200; ordem de registro; campos `id`, `perfilId`, `titulo`, `descricao`, `modeloContratacao`, `condicoes`; rota `GET /servicos`; remoção fora de escopo.
- Autorizou editar o texto do UC04, fazer push e abrir PRs, reconstruir a API e rodar o `run-checks.sh`.

## 3. Etapa 1

Procurei no repositório e no GitHub. Achei o UC04 (`casos-de-uso.md`), 21 artefatos de planejamento e a Epic **#42** com as Sub-Issues **#43 a #47**. Não existem `docs/uc/`, `docs/adr/`, `method/` nem `project-profile.md`, o que registrei como Observação. Avaliei o UC04 contra a régua de 17 requisitos tirada do UC03: **Completo com ressalvas** (faltavam fluxo de exceção de armazenamento, pós-condição de falha e a lista de campos). Artefatos em `docs/planejamento/uc04/`: `00` a `03`.

## 4. Planejamento no GitHub

Não criei Epic nem Issue de UC. Reaproveitei a **#42** e as **#43 a #47**, e registrei o recorte em um comentário na #42. Antes, para o Material 13, criei a **#149** (vinculada ao Épico #35 e ao Project, hoje em `In Review`).

## 5. Etapa 2

A consulta ficou em **porta própria** (`ConsultaServicos`) e em **controller próprio**, em vez de ampliar `ServicosRepositorio`: assim não toquei no contrato nem nos testes do UC03, e a regra de perfis ativos pôde unir as duas tabelas no adaptador TypeORM. Fiz quatro commits de código (`6d0f92f`, `d43a7db`, `eddba62`, `dfdc504`):

- **Aplicação:** `ListarServicos` valida `page` e `limit`.
- **HTTP:** `GET /servicos` com DTO público e query estrita; 400 para parâmetros inválidos; 503 genérico (filtro já existente).
- **Persistência:** `ConsultaServicosTypeOrm`, com `INNER JOIN` no perfil `ATIVO`, ordem por `ordem` e paginação. Sem migration.
- **Coleção:** `servicos/uc04-listar-servicos/`, `containerizado/03-servicos-listar-servicos.http` e 8 checagens novas no `run-checks.sh`.

## 6. O que deu errado ou ficou diferente do planejado

- **O E2E nasceu passando.** A ligação no módulo já tinha sido feita junto com o adaptador; registrei como teste de caracterização.
- **Falha de ligação do módulo.** O provider `ListarServicos` não entrou na primeira edição (minha substituição por regex não casou, porque o arquivo tem outro fim de linha). O E2E acusou o erro e corrigi.
- **Meu teste HTTP estava errado em dois detalhes:** o erro do projeto é `{statusCode, message}` (sem `error`) e `ArmazenamentoIndisponivel` recebe `{ cause }`. Ajustei o teste ao código real.
- **Desvio do prompt:** não ampliei o repositório de Serviços (ver §5). **Não movi** os arquivos do UC03 para subpasta; isso exige autorização.
- **Material 13:** o script falhou na 1ª execução por causa de um acento que o `psql` devolveu corrompido no terminal Windows; troquei por ASCII. Os commits falharam por falta de identidade no Git e usei o autor dos commits anteriores só nos comandos.
- **Edição do UC04:** meus dois `Edit` falharam (arquivo não lido), o PR #152 chegou a descrever um ajuste que não estava no commit; corrigi num segundo commit.
- **Ambiente:** Node v26 contra `engines` 24.x; `pnpm` via `npx pnpm@12`; Docker Desktop foi aberto pelo estudante.

## 7. Autorizações que afetaram o ambiente do estudante

Instalação das dependências do worktree `mindhub-verify`; reconstrução da imagem `mindhub-api:dev` (duas vezes); **12 linhas de teste** (4 usuários, 4 perfis, 4 serviços) gravadas no banco de **desenvolvimento** pelo `run-checks.sh`, não removidas; uso do banco `mindhub_test` pelas suítes de integração e E2E; criação de Issue, PRs, comentário e linha no Project. Nenhum merge, nenhum fechamento de Issue, nenhuma migration aplicada ou revertida.

## 8. Resultados verificados

`pnpm build` e `pnpm lint` saída 0; `pnpm test` **137** (eram 112); `pnpm test:e2e` **50** (eram 35); `run-checks.sh --durability` **25 ok, 0 falha**; contra a porta 9, 4 ok e 19 falhas, saída 1. Na API real, `GET /servicos` deu 200 e os quatro formatos inválidos deram 400.

## 9. O que ainda não tem prova

O **503** na API real (não derrubei o banco; só há teste automatizado); um teste dedicado de que a consulta **não grava**; os cenários `.http` não foram disparados pela extensão REST Client; o 403 de perfil suspenso do UC03; `shellcheck` não instalado.

## 10. O que aconteceu além do prompt

Rodei os guias 11 e 12 (registrados em `11-09` e `12-09`), executei o Material 13 inteiro e criei a Issue #149, a coleção `http-rest-client/` e o `run-checks.sh`, e apliquei POS-03 e FE-02 no `casos-de-uso.md`.

## 11. Onde está tudo

| O quê | Onde |
| --- | --- |
| Código do UC04 | branch `feature/42-uc04-listar-servicos`, Draft PR **#153** |
| Coleção e script (Material 13) | Draft PR **#150**; Issue **#149** |
| Documentação do UC04 | PR **#152** (`docs/planejamento/uc04/`, inclui `10-relatorio-final.md` e `roteiro-conclusao-uc04.md`) |
| Documentação do Material 13 e guias | PR **#151** |
| Este resumo | `docs/prompts/` da pasta principal, **só local e não versionado** (os prompts 10 a 13 estão fora do Git) |

## 12. O que ficou pendente

Revisão humana de todos os PRs; integração da cadeia do UC03; destino das Sub-Issues #43 a #47 e do Épico #42; o `git mv` dos arquivos do UC03 para subpasta; busca por critério e agrupamento por especialista; as provas listadas na seção 9. O passo a passo está em `roteiro-conclusao-uc04.md`.

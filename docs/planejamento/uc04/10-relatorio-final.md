# 10 — Relatório final da Etapa 2 (UC04, recorte "listar Serviços")

**Data:** 01/12/2026 · **Código:** branch `feature/42-uc04-listar-servicos`, Draft PR #153 (base `feature/uc03-13-http-rest-client-verification`). Só fatos obtidos nesta execução. Não há `method/` nem `state.yaml`: a conferência de consistência foi **manual** (ver §4).

## 1. Cobertura dos critérios de aceite

| CA | Critério (decisão) | Prova | Situação |
| --- | --- | --- | --- |
| CA1 | Sem parâmetros: 200 e `{ items, page, limit, total }`, padrão 1/20 (FA-02, P4) | `listar-servicos.spec.ts` "sem parâmetros usa page 1 e limit 20"; `servicos-listagem.http.spec.ts` "sem parâmetros: 200"; E2E "aparece na listagem"; `run-checks.sh` "listagem padrão" | Atendido |
| CA2 | Item só com `id, perfilId, titulo, descricao, modeloContratacao, condicoes` (P7) | `servicos-listagem.http.spec.ts` "item público: só os campos aprovados" (`toEqual`, com extras simulados); E2E; `run-checks.sh` "itens sem campos internos" | Atendido |
| CA3 | Serviços de perfis `SUSPENSO` não aparecem (RN01, P3) | em memória "só lista Serviços de perfis ATIVO"; integração "oculta os de perfis SUSPENSO"; E2E "perfil SUSPENSO não aparece" | Atendido |
| CA4 | Lista vazia é 200 (FA-01, P5) | em memória "sem Serviços devolve lista vazia" e "página além do fim"; E2E "página além do fim: 200"; `run-checks.sh` "página além do fim" | Atendido |
| CA5 | Limite padrão 20 e teto 100 (P4) | `listar-servicos.spec.ts` ("aceita o teto de 100", 7 casos inválidos); integração "pagina: limit limita" | Atendido |
| CA6 | Parâmetro inválido: 400 (FE-01) | `listar-servicos.spec.ts` (7 casos); `servicos-listagem.http.spec.ts` (4 formatos + "fora da regra"); E2E (6 casos); `run-checks.sh` (4 casos) | Atendido |
| CA7 | Falha de armazenamento: 503 genérico (FE-02) | `servicos-listagem.http.spec.ts` "falha de armazenamento: 503" (sem `ECONNREFUSED` nem IP na resposta) | **Aguardando evidência** na API real (banco não foi derrubado) |
| CA8 | Ordem de registro (P6) | em memória "mantém a ordem de registro e pagina"; integração "mantém a ordem de registro (P6)" | Atendido |
| CA9 | Não altera estado (POS-02) | Inspeção: `ConsultaServicosTypeOrm` só usa `createQueryBuilder(...).getMany()/getCount()`. **Sem teste dedicado** | Parcial |
| CA10 | UC03 e anteriores sem regressão | `pnpm test` 137 (eram 112) e `pnpm test:e2e` 50 (eram 35), 0 falhas; nenhum arquivo do UC03 alterado além de `oferta.module.ts` | Atendido |
| CA11 | Pureza arquitetural (Material 12) | `grep typeorm` e `grep infra/` em `listar-servicos.ts`, controller, DTO e filtro: sem linhas | Atendido |

## 2. Resultados reais

| Comando | Resultado |
| --- | --- |
| `pnpm build` | saída 0 |
| `pnpm lint` | saída 0 |
| `pnpm test` | 14 arquivos, **137 passam** |
| `pnpm test:e2e` (banco `*_test`) | 8 arquivos, **50 passam** |
| `docker compose up -d --build api` | API com `Mapped {/servicos, GET} route` |
| `GET /servicos` na API real | 200 com `total: 10`; `?page=0`, `?limit=101`, `?page=abc`, `?foo=1` → 400; `?page=100000` → 200 com `items: []` |
| `run-checks.sh --durability` | **25 ok, 0 falha**, saída 0 |
| `BASE_URL=http://localhost:9` | 4 ok, 19 falhas, **saída 1** |

## 3. Decisões e desvios

- **Decisão B** (UC04 já existia); recorte "listar Serviços sem critério" (P1 a P9).
- Consulta em **porta própria** (`ConsultaServicos`) e **controller próprio** (`ServicosConsultaController`), em vez de ampliar `ServicosRepositorio`, para não alterar contrato nem testes do UC03 e porque RN01 exige unir o perfil. O prompt sugeria ampliar o contrato do repositório; foi um desvio justificado.
- Regras de `page` e `limit` ficam no serviço; o schema HTTP só confere o formato.
- Sem migration: `ordem` já existe e o volume atual não pede índice novo.
- **RED:** o 1º e o 3º ciclos falharam por módulo inexistente; o do HTTP falhou por módulo inexistente e foi ajustado ao formato real de erro (`{statusCode, message}`) e ao construtor de `ArmazenamentoIndisponivel`. O E2E **nasceu passando** (caracterização). Houve uma falha de ligação do módulo (`ListarServicos` sem provider), corrigida antes do commit.
- Subpasta por caso de uso (prompt 4.2.1): criada só para o UC04; os arquivos do UC03 **não foram movidos** (exige autorização).

## 4. Conferência manual de consistência

| Item | Resultado |
| --- | --- |
| Caminhos citados | existem (`ls`/leitura) |
| Issues citadas (#35, #42 a #47, #149) | existem, todas `OPEN` |
| PRs citados (#145, #148, #150 a #153) | existem, `OPEN` |
| CA com teste correspondente | tabela §1; nomes conferidos por `grep` nos 4 arquivos de teste |
| Validadores do método | **não disponíveis** (sem `method/`) |

## 5. Riscos e pendências

- CA7 sem prova na API real; CA9 sem teste dedicado.
- O `run-checks.sh` grava 3 registros por execução no banco de desenvolvimento (4 execuções completas até aqui, 12 linhas).
- A listagem é global e cresce a cada execução do `run-checks.sh`; o script procura o serviço recém-criado na **última página** (ordem de registro), o que continua válido, mas a conferência assume que ninguém publica outro Serviço entre o `POST` e o `GET`.
- Node v26 local contra `engines` 24.x.
- Revisão humana pendente; nenhum merge feito.

# UC22 — Consultar Perfil de Especialista: referência da execução

> **Origem:** execução do prompt de consulta ("buscar por identificador", Material 14), aplicada ao MindHub com as **respostas recomendadas**, sem rodada de perguntas, por instrução do estudante.
> **Situação:** todos os valores abaixo são **Propostos pelo assistente com o padrão recomendado** e estão marcados como *aprovação delegada* (o estudante pediu "sem me perguntar, use os recomendados"). Eles precisam ser **revalidados** pelo estudante na revisão do PR.
> **Observação:** o arquivo `uc-buscar.md` (prompt de execução da busca) **não existe** no repositório (nem em nenhuma branch remota). A execução usou como molde a especificação `docs/prompts/uc-14-buscar-produto.md` (resultado da Etapa 1 do CeliLac) e o padrão do `14-uc-alterar.md`.

## Valores desta execução

| Variável | Valor | Origem |
|---|---|---|
| `REF` | UC02 — Cadastrar Perfil de Especialista (`docs/casos-de-uso.md`, seção "UC02") | Recomendado: é o UC implementado da mesma entidade |
| `ENTIDADE` | `PerfilEspecialista` (`mindhub-backend/src/oferta/dominio/perfil-especialista.ts`) | Recomendado: única entidade com persistência real na `main` além de `Usuario` |
| `CHAVE` | `id` (UUID, gerado pelo domínio) | Padrão: o identificador |
| `CAMPOS` | `id`, `usuarioId`, `descricao`, `especialidades`, `situacao`, `criadoEm` | Recomendado: o mesmo conjunto que o UC02 já devolve |
| `ALVO` | UC22 — Consultar Perfil de Especialista | Próximo código livre (catálogo vai até UC21) |
| `ARTEFATOS` | `docs/planejamento/uc22/`, `docs/uc/uc22/`, `docs/adr/` | Segue `docs/planejamento/ucNN/` já existente |

## Fontes localizadas (prompt 14, seção 2.1)

| Fonte esperada | Encontrada? | Caminho real |
|---|---|---|
| Modelo de especificação (`REF`) | Sim | `docs/casos-de-uso.md` (UC02, linhas ~276–343) |
| Prompts 01–13 | Sim | `docs/prompts/01-…` a `13-…` |
| Padrão de consulta/listagem | Sim | `docs/prompts/13-uc-listar.md` e `docs/planejamento/uc04/` |
| Prompt de busca (`uc-buscar.md`) | **Não** | — (usado `docs/prompts/uc-14-buscar-produto.md` como exemplo de forma) |
| Texto de apoio "por que um método" | Sim | `docs/prompts/14-uc-buscar-por-que-este-metodo.md` |
| Texto de apoio "cobertura real" | Sim | `docs/prompts/14-uc-alterar-cobertura-real.md` |
| `method/` e `method/templates/` | **Não** | — (validadores do método indisponíveis; conferência manual) |
| `project-profile.md` | **Não** | — |
| `docs/adr/` | **Não** | criada nesta execução |
| `docs/uc/<uc>/relatorios/A.md` | **Não** | criada nesta execução |
| Coleção `http-rest-client/` e `run-checks.sh` | **Não** | o projeto usa `mindhub-backend/requests.http` (sem script de verificação) |

## Estrutura de documentação criada (2.2)

`docs/planejamento/uc22/`, `docs/uc/uc22/relatorios/A.md`, `docs/uc/uc22/evidencias/`, `docs/adr/`. Nenhum arquivo existente foi sobrescrito.

## Escopo

Uma entidade (`PerfilEspecialista`) e uma operação (consultar por `id`). Listar/buscar vários (UC04), consultar por `usuarioId`, Serviços do perfil e autenticação ficam **fora** (novas execuções).

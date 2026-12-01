# UC23 — Etapa 1, 3.1: o caso de uso existe?

| O que procurei | Onde | O que encontrei |
|---|---|---|
| Especificação de alterar/editar perfil | `docs/` | Só menções de "futuro": `docs/casos-de-uso.md:1267`, `docs/trabalhos/trabalho5.md:212,707`, `docs/visao-geral.md:86`. **Nenhuma especificação.** |
| `@Put(`, `@Patch(`, `atualizar`, `alterar*` no código | `mindhub-backend/src`, `test` | **Nenhum.** (A única ocorrência de "atualizar" é um comentário em `usuarios.typeorm-repositorio.ts` sobre `insert` × `save`.) |
| Gravação reaproveitável no Repository | `perfis-especialista.typeorm-repositorio.ts`; `perfis-especialista.em-memoria.ts` | **TypeORM:** `adicionar` usa `insert` (não atualiza; falha com `PerfilJaExistente`). **Memória:** `adicionar` recusa duplicado por `usuarioId`. **Nenhuma serve para alterar** → é preciso **acrescentar** uma operação nova, sem alterar as existentes. |
| Issues no GitHub | `gh issue list --search "perfil especialista"` | UC18/UC19 (#106, #112, #107, #113…); **nenhuma de alterar perfil**. |

**Decisão A — não existe.** Segue para a especificação (`02-uc23-alterar-perfil-especialista.md`).

**Observação:** `PerfilEspecialista` não tem setters ("situação e dono mudam só por comportamentos nomeados"); a alteração entra como comportamento nomeado `alterar`, que devolve um novo perfil.

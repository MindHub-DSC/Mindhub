# UC22 — Etapa 1, 3.1: o caso de uso existe?

| O que procurei | Onde | O que encontrei |
|---|---|---|
| Especificação de "consultar perfil" | `docs/` (grep por consultar/alterar/editar perfil, `GET /especialistas`, `PATCH /especialistas`) | Só menções: `docs/casos-de-uso.md:1267` ("Editar e consultar Perfil … reconhecidos como futuros"), `docs/trabalhos/trabalho5.md:212,707` e `docs/visao-geral.md:86` ("fora do slice"). **Nenhuma especificação.** |
| Código de consulta por `id` | `mindhub-backend/src`, `test` (`@Get(':`, `buscarPorId`) | **Nenhum.** O repositório só tem `adicionar` e `buscarPorUsuario`. |
| Rota `GET /especialistas/:id` | `perfis-especialista.controller.ts` | Só existe `@Post()`. A rota não existe (hoje devolveria `404` do Nest). |
| Issues no GitHub | `gh issue list --search "perfil especialista"` | Existem UC18/UC19 (#106, #112…) e UC03/UC05; **nenhuma Issue de consultar ou alterar perfil**. |
| Implementações do Repository | `perfis-especialista.typeorm-repositorio.ts` e `test/support/perfis-especialista.em-memoria.ts` | Duas implementações (TypeORM e memória); nenhuma tem leitura por `id`. |

**Decisão A — não existe.** Segue para a especificação (`02-uc22-consultar-perfil-especialista.md`).

**Observação:** os números UC22 e UC23 não constam do catálogo oficial (UC01–UC21); são **propostos** como próximos códigos livres e precisam de confirmação.

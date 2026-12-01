# 13-04 — Cenários de apoio

## Grupo A (não depende de dados)

| Recurso | Cenário | Esperado | Obtido | Prova |
| --- | --- | --- | --- | --- |
| `POST /especialistas` | `usuarioId` malformado | 400 | 400 | `run-checks.sh` |
| `POST /especialistas` | `usuarioId` válido e inexistente | 422 | 422 | `run-checks.sh` |
| `POST /especialistas` | usuário já tem perfil | 409 | — | Só `.http` (não executado) |
| `POST /usuarios` | e-mail inválido | 400 | — | Só `.http` (não executado) |

O preparo do ator (`POST /usuarios` e `POST /especialistas` → 201) é exercitado pelo script a cada execução.

## Grupo B (depende de dados)

**Não aplicável.** O projeto não tem script de seed. O único cenário que dependeria de dados existentes é o perfil `SUSPENSO` (403), registrado no 13-03 como **Não foi possível verificar**. Nenhum UUID foi inventado.

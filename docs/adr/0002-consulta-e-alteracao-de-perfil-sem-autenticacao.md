# ADR-0002 — Consulta e alteração de perfil sem autenticação

- **Situação:** **Proposta** (redigida pelo assistente; quem decide é o estudante)
- **Data:** 2026-12-01
- **Casos de uso:** UC22 — Consultar Perfil de Especialista; UC23 — Alterar Perfil de Especialista

## Contexto

A autenticação não existe (D1, `docs/casos-de-uso.md` linha 170; issue futura "Autenticar Usuário" prevista). O cadastro (UC02) já recebe `usuarioId` no corpo como limitação temporária. A rota `GET`/`PATCH /especialistas/:id` não tem como saber **quem** pede.

## Decisão

Até existir autenticação, `GET /especialistas/:id` e `PATCH /especialistas/:id` são **públicos**: quem conhece o `id` do perfil consulta e altera. Isso é uma **limitação temporária declarada**, não uma regra de negócio.

## Condição para retomar

Quando o UC "Autenticar Usuário" for implementado: (1) restringir o `PATCH` ao **dono** do perfil (`usuarioId` do token); (2) decidir se a consulta continua pública; (3) trocar o `422` do cadastro por `401` (D5).

## Consequências

- (+) Permite entregar a consulta e a alteração agora.
- (−) **Risco de segurança:** qualquer pessoa com o `id` (UUID, não adivinhável, mas visível em respostas) altera o perfil. Não colocar em produção sem esta ADR resolvida.

## Alternativas consideradas

- **Aceitar `usuarioId` no corpo como "prova" de dono** (como no cadastro): rejeitada; seria falsa segurança.
- **Adiar UC23 até existir autenticação:** rejeitada; o estudante pediu o UC agora.

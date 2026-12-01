# ADR-0003 — Autenticação real adiada: o backend não tem login nem JWT

- **Situação:** **Proposta** (redigida pelo assistente; quem decide é o estudante)
- **Data:** 2026-12-01
- **Casos de uso:** UC24 — Autenticar Usuário (interface base)

## Contexto

O material do frontend diz que a API já tem Login e JWT (*JSON Web Token*, token de acesso) e rotas protegidas. A busca no repositório mostra que **não tem**: `POST /usuarios` cria só nome e e-mail, sem senha. O próprio prompt `uc-autenticar.md` manda não improvisar login real quando a API não o oferece.

## Decisão

O UC24 entrega **apenas a base de interface**: rotas públicas, formulário de login sem efeito e `API_BASE_URL`. **Não** se implementa login, guarda de token, rotas protegidas nem perfil, e o backend **não** é alterado neste UC.

## Condição para retomar

Quando existir um UC de autenticação no backend (senha, login, emissão de JWT, decisão D1/D5 do cadastro), abrir um novo UC no frontend para: conectar o formulário, guardar o token, proteger `/dashboard` e usar `/unauthorized` para perfil insuficiente.

## Consequências

- (+) Entrega honesta do que o material realmente pode ser cumprido.
- (−) O "próximo material" do curso fica bloqueado até haver autenticação no backend.
- (−) O formulário de login pode sugerir que funciona (P4 na especificação).

## Alternativas consideradas

- **Implementar login/JWT no backend agora:** rejeitada neste UC (fora do escopo; exige decisões de senha, hash e política de token).
- **Simular login no frontend (mock):** rejeitada; seria evidência falsa de autenticação.

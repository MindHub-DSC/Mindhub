# ADR-0007 — UC25: senha obrigatória no cadastro (muda o UC01)

- **Situação:** **Aceita** pelo estudante em 2026-12-01 (redigida pelo assistente)
- **Data:** 2026-12-01
- **Casos de uso:** UC25 (depende), UC01 (alterado)

## Contexto

`Usuario` tem só `id`, `nome` e `email`; `POST /usuarios` não recebe senha e `criarUsuarioSchema` é `strictObject`. Sem senha guardada, o login não pode ser conferido de ponta a ponta. O UC01 já está integrado e coberto por testes.

## Decisão

Em um PR próprio (**PRE-1**, que não é fatia): `POST /usuarios` passa a exigir `senha` (8 a 128 caracteres, padrão proposto); o `Usuario` guarda `senhaHash`; a tabela ganha a coluna `senha_hash` por *migration* (anulável, para os registros já existentes). A resposta do cadastro **não** devolve a senha nem o hash. Os testes do UC01 que enviam só nome e e-mail serão **trocados** só depois desta decisão aceita (regra do prompt: fatia nova que contradiz comportamento antigo pede decisão registrada).

## Consequências

- (+) O login passa a ser demonstrável de ponta a ponta.
- (−) Quebra de contrato do `POST /usuarios` para quem já o usa.
- (−) *Migration* e escrita no banco de desenvolvimento pedem autorização expressa.
- (−) Usuários existentes ficam sem senha e não entram (RN06).

## Alternativas consideradas

- **Só o login, com senha só em teste:** a tela não funcionaria de ponta a ponta.
- **Deixar em aberto:** bloqueia a conferência final.

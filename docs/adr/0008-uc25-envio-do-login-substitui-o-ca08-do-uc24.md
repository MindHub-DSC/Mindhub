# ADR-0008 — UC25: o envio do login passa a chamar a API (substitui o CA08 do UC24)

- **Situação:** **Proposta** (aplicada por delegação: o estudante pediu para concluir o prompt com os padrões aceitos; esta ADR aguarda a aceitação formal)
- **Data:** 2026-12-01
- **Casos de uso:** UC25 (F08), UC24 (CA08 e FA01)

## Contexto

O UC24 deixou o formulário de login **sem efeito** e registrou, como caracterização, o teste `CA08 (caracterização): enviar o formulário ainda não chama a API` (`frontend/src/pages/LoginPage.test.tsx`). A ADR-0003 previa retomar o login quando o backend tivesse autenticação, o que a ADP-1 (#168, PR #187) entregou: `POST /auth/login`.

## Decisão

A fatia F08 do UC25 **contradiz** o CA08 do UC24. Antes de trocar o teste antigo, fica registrado que:

1. O CA08 e o FA01 do UC24 deixam de valer: enviar o formulário agora chama `POST {VITE_API_BASE_URL}/auth/login` (UC25, CA08 do UC25).
2. O teste antigo é **removido** no commit RED da F08, não alterado em silêncio, e o novo teste cobre o contrário.
3. A condição da ADR-0003 ("conectar o formulário") está cumprida; a guarda do token, as rotas protegidas e o perfil seguem **fora** (ver `uc-25.md`, seção 11).

## Consequências

- (+) O formulário passa a funcionar de ponta a ponta com a API real.
- (−) Entre a F08 e a F10/F13, a tela chama a API mas ainda não trata recusa nem falha. Com `fetch`, uma falha de rede aparece no console como `TypeError: Failed to fetch`, **sem** o corpo do pedido nem a senha; foi o critério para manter a ordem das fatias (`uc-25.md`, seção 10).
- (−) Os documentos do UC24 (`uc-24.md`, `A.md`) ficam com o CA08 desatualizado; a correção é parte do encerramento do UC25.

## Alternativas consideradas

- **Manter o teste antigo e acrescentar o novo:** rejeitada; os dois se contradizem.
- **Antecipar F10 e F13:** rejeitada; com `fetch` não há vazamento da senha no console, e a ordem do módulo 3 (caminho feliz primeiro) fica preservada.

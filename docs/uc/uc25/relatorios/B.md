# UC25 — Entrar com e-mail e senha: relatório da fase B (fatias)

> Só fatos. Verificação **local** (não há CI; ADR-0005). Revisão feita por quem escreveu o código **não é independente**. Evidências em `docs/uc/uc25/evidencias/B/`. Contagens do backend na `main` antes do UC25: 104 testes unitários e 48 de integração/E2E, todos passando (build e lint com saída 0).

## PRE-1 — senha com hash no cadastro (issue #160, não é fatia)

| Etapa | Resultado | Prova |
|---|---|---|
| RED (commit `54300e6`) | 9 testes rodaram, 6 falharam pelo comportamento ausente, 3 passaram (hash malformado, e as duas recusas de tamanho, que falhavam só pela chave extra `senha`) | `pre1-red.md` |
| GREEN (commit `a15e63a`) | 113 testes unitários e 50 de integração/E2E passando; build e lint com saída 0 | `pre1-green.md` |
| Mutação | 4 quebras (conferência sempre verdadeira, senha sem hash, mínimo 1, sal fixo), todas acusadas; `git diff --exit-code -- src` = 0 depois de cada restauração | `pre1-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint, 113 unitários e 50 de integração/E2E (banco temporário por variáveis do processo) | `pre1-copia-limpa.md` |
| Refatoração | sem refatoração | |

**Decisão de parâmetros (ADR-0006):** `scrypt` com custo 2^14, bloco 8, paralelismo 5 e chave de 64 bytes (16 MiB), escolhidos entre as combinações equivalentes da OWASP; ficam dentro do hash.
**Testes antigos trocados** (ADR-0007): `usuarios.e2e-spec.ts`, os dois E2E de perfis e o teste de integração de usuários passaram a enviar `senha`.
**Limites:** a *migration* foi aplicada só no banco temporário de testes; nenhuma escrita no banco de desenvolvimento. O hash não é lido por nenhuma rota ainda (login vem na ADP-1).
**O que a `main` ainda não faz:** nenhum login; usuários criados antes ficam sem senha (RN06).

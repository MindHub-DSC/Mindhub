# UC25 — Planejamento no GitHub (**apenas proposta**; nada foi criado)

> Publicar issues, Project ou rótulos exige autorização expressa. Sem números de issues reais, os commits não citam `refs #N` e ficam sem commit.

**Issue principal (Epic) proposta:** `[UC25] Entrar com e-mail e senha`.

| Item | Tipo | Comportamento | Teste / prova | Depende de |
|---|---|---|---|---|
| PRE-1 | pré-fatia (não é fatia) | senha com hash no cadastro (UC01) e *migration* | testes do UC01 e do hash | ADR-0006, ADR-0007 aceitas |
| F01 a F07 | fatias da API | CA01 a CA07 | nomes na seção 9 de `uc-25.md` | PRE-1 |
| ADP-1 | adaptador (não é fatia) | `POST /auth/login`, JWT, repositório TypeORM por e-mail | integração/e2e | F01 a F07 |
| F08 a F14 | fatias da tela | CA08 a CA14 | nomes na seção 9 | ADP-1 |
| ADP-2 | adaptador (se necessário) | ligação da tela à URL da API | a definir | F08 |

**Project proposto:** `Backlog`, `Ready`, `In Progress`, `In Review`, `Done`. Uma fatia vai a `Ready` só depois da revisão de prontidão (DoR) do estudante.

**Sem `state.yaml`:** o estado fica em `docs/uc/uc25/relatorios/`.

## Publicado em 2026-12-01 (autorizado pelo estudante)

| Item | Issue |
|---|---|
| Epic UC25 | #159 |
| PRE-1 | #160 |
| F01 a F07 | #161 a #167 |
| ADP-1 | #168 |
| F08 a F14 | #169 a #175 |
| ADP-2 | #176 |

Rótulo criado: `usecase:uc25`. O Project "Planejamento - Mindhub" já existia; a inclusão das issues nele não foi feita (ver relatório B).

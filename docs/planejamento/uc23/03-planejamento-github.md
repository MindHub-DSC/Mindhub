# UC23 — Planejamento no GitHub (apenas proposta, nada foi criado)

> Prompt 14, seção 3.4: **proponha sem criar**. Nenhuma Issue, branch remota, PR ou Project foi criado. Números reais de Issue/PR: **nenhum**.

**Issue principal (Epic) proposta:** `[UC23] Alterar Perfil de Especialista` — rótulos sugeridos: `epic`, `C2`, `uc:uc23`.

| # | Sub-Issue proposta (comportamento verificável) | Critérios de aceite |
|---|---|---|
| 1 | Alterar descrição e/ou especialidades com sucesso (200) | CA01, CA02, CA03, CA10 |
| 2 | Perfil inexistente (404) e identificador inválido (400) | CA05, CA06 |
| 3 | Valor inválido e corpo vazio (400, nada gravado) | CA04, CA07, CA09 |
| 4 | Atributo não alterável no corpo (400) | CA08 |
| 5 | Falha de persistência (503) sem alteração parcial | CA11 |
| 6 | Perfil suspenso e regra *last write wins* (documentada) | CA12, CA13 |
| 7 | Cenários `.http`, regressão de UC02/UC22 e verificação com PostgreSQL | CA14, CA15 |

**Dependências reais (obrigatórias):** UC01 → UC02 (existem na `main`). **Contexto (não bloqueia):** UC18/UC19 (situação do perfil) e o futuro UC de autenticação (ADR-0002).
**Responsáveis:** A definir. **Estado inicial no Project:** `Backlog` (nenhuma Sub-Issue vai para `Ready` antes da validação da especificação).
**`state.yaml` / `method/`:** não existem no repositório; não foram criados nem inventados. O arquétipo `atualizar` é um **esboço** (limite declarado).

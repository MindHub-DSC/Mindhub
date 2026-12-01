# UC22 — Planejamento no GitHub (apenas proposta, nada foi criado)

> Prompt 14, seção 3.4: **proponha sem criar**. Nenhuma Issue, branch remota, PR ou Project foi criado. Números reais de Issue/PR: **nenhum**.

**Issue principal (Epic) proposta:** `[UC22] Consultar Perfil de Especialista` — rótulos sugeridos: `epic`, `C2`, `uc:uc22`.

| # | Sub-Issue proposta (comportamento verificável) | Critérios de aceite |
|---|---|---|
| 1 | Consultar perfil existente (200, seis campos) | CA01, CA02, CA06 |
| 2 | Perfil inexistente (404) | CA03 |
| 3 | Identificador com formato inválido (400) | CA04 |
| 4 | Falha de armazenamento na consulta (503 genérico) | CA05 |
| 5 | Consulta sem efeitos colaterais e sem regressão no UC02 | CA07, CA08 |
| 6 | Cenários `.http` e verificação com PostgreSQL | CA09 |

**Dependências reais (obrigatórias):** UC01 → UC02 (existem na `main`). **Contexto (não bloqueia):** UC18/UC19 (situação do perfil) e o futuro UC de autenticação (ADR-0002).
**Responsáveis:** A definir. **Estado inicial no Project:** `Backlog` (nenhuma Sub-Issue vai para `Ready` antes da validação da especificação).
**`state.yaml` / `method/`:** não existem no repositório; não foram criados nem inventados. O arquétipo `consultar` é um **esboço** (limite declarado).

# UC24 — Planejamento no GitHub (apenas proposta; nada foi criado)

> Prompt `uc-autenticar.md`, 3.4: publicar **somente com autorização expressa**. Nenhuma Issue, Project ou sub-issue foi criada. Números reais de Issue: **nenhum** (por isso os commits não citam `refs #N`; o prompt pede o número de uma Issue real).

**Issue principal (Epic) proposta:** `[UC24] Autenticar Usuário — base de interface do frontend`.

| Fatia (sub-issue proposta) | Comportamento observável | Testes (nomes) | Dependências |
|---|---|---|---|
| F1 Rotas públicas | `/` → `/login`; `/login`, `/dashboard`, `/unauthorized` abrem | CA01–CA04 | base do projeto |
| F2 Formulário de login | e-mail, senha oculta, botão "Entrar" | CA05–CA07 | F1 |
| F3 Envio sem efeito | enviar não chama a API (**caracterização**) | CA08 | F2 |
| F4 URL base da API | `API_BASE_URL` de `VITE_API_BASE_URL` | CA09 | base |
| F5 Configuração e limpeza | `.env` ignorado; estrutura e limpeza | CA10, CA11 (evidência de comando) | base |

**Project:** estados `Backlog`, `Ready`, `In Progress`, `In Review`, `Done`; nenhuma fatia em `Ready` sem a revisão de prontidão (DoR) do estudante.
**Dependências reais:** nenhuma obrigatória; **contexto:** ADR-0003 (backend sem autenticação) bloqueia o *próximo* material, não este.
**`state.yaml`:** não criado (não existe `method/`); arquétipo `autenticar` é um **esboço** (limite declarado pelo próprio prompt).

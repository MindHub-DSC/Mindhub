# UC24 — Referência, busca e divergências (Etapa 1: 3.0 e 3.1)

> Execução em **modo rápido**: o prompt manda perguntar antes; aqui os valores são **propostas com os padrões recomendados**, por instrução do estudante ("sim", ao plano proposto). Nenhum gate foi aprovado pelo estudante.

## Variáveis do processo

| Variável | Valor adotado | Origem |
|---|---|---|
| `SISTEMA` | MindHub | repositório |
| `UC` | UC24 — Autenticar Usuário (interface base) | proposto |
| `MATERIAL` | `docs/prompts/15/0001-Criacao-do-Projeto-React-e-Estrutura-Inicial-do-Frontend (1).pdf` (12 páginas, lido por completo por extração de texto) | arquivo do estudante |
| `PASTA` | `frontend/` | instrução do estudante (mesmo nível do backend) |
| `BACKEND` | `mindhub-backend/` (já era subpasta do repositório; **não foi movido** — ver ADR-0004) | repositório |
| `REF` | UC22/UC23 (organização de apoio, cobertura, evidências e ADRs) | recomendado |
| `METODO` | não existe `method/` neste repositório | — |
| `ARTEFATOS` | `docs/planejamento/uc24-autenticar-usuario/` | recomendado |

## Fontes localizadas (2.1)

| Fonte | Encontrada? | Caminho |
|---|---|---|
| `MATERIAL` | Sim | `docs/prompts/15/…pdf` |
| `method/` (AGENTS, playbooks, templates, scripts) | **Não** | — |
| `project-profile.md` | **Não** | — |
| Documentos do `REF` | Sim | `docs/planejamento/uc22|uc23`, `docs/uc/uc22|uc23` |
| Material do curso (apoio B) | **Não** (só o `uc-autenticar-testes-e-tdd.md`, em `docs/prompts/15/`) | — |
| `README.md` e `docs/` | Sim | raiz e `docs/` |

Sem `method/`, **não foram criados** `state.yaml`, `check-state.sh` nem `check-links.mjs`; a conferência foi manual (Observação).

## O caso de uso já existe? (3.1)

| O que procurei | Onde | O que encontrei |
|---|---|---|
| UC "Autenticar usuário" | `docs/casos-de-uso.md` | Só menções: linha 170 (D1, "Autenticação não existe") e linha 1269 ("issue futura prevista"). **Sem especificação.** |
| Login, JWT, `@nestjs/jwt`, `/auth`, `bcrypt`, senha | `mindhub-backend/src`, `package.json` | **Nada.** O `Usuario` tem só nome e e-mail (`POST /usuarios`); não há senha, rota de login nem JWT. |
| Issues sobre autenticar | `gh issue list --state all --limit 30 --search "autenticar OR autenticação OR login"` | **Nenhuma Issue sobre autenticar usuário.** A busca textual só trouxe ruído (Issues de UC03, UC10, UC15, UC18, UC19, UC21 que citam "endpoint"). |

**Limite da busca:** não encontrar por texto não prova ausência; porém a busca por `jwt|bcrypt|argon|passport|senha|password|login` em `mindhub-backend/src` e `package.json` (fora variáveis do banco) **não retornou nenhuma ocorrência**, e os decoradores de rota nesta branch mostram só `GET /`, `POST /usuarios` e `POST /especialistas` (`GET|PATCH /especialistas/:id` existem apenas no PR #156, ainda não integrado).

## Divergência entre o material e a API (importante)

| O material afirma (página 1, "Contexto do Projeto") | O repositório mostra |
|---|---|
| "Autenticação: Cadastro de usuários, Login e JWT já implementados" | Só o **cadastro** existe. **Login e JWT não existem.** |
| "Autorização: rotas protegidas e controle de acesso por perfil configurados" | Não existe nenhuma rota protegida nem controle de acesso. |
| "Qualidade: documentação, testes e tratamento de erros prontos" | Existem testes e erros de domínio; sem documentação de autenticação. |

Consequência: o próximo material (ligar o formulário à API e guardar o token) **não pode ser feito** sem antes criar autenticação no backend. Registrado na **ADR-0003**.

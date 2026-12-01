# UC25 — Busca e descrição prévia

> 2026-12-01. Busca somente leitura. **Limite:** busca por texto; não achar uma palavra não prova que o código não exista.

## 1. O caso de uso já existe?

| O que procurei | Onde | O que encontrei |
|---|---|---|
| `jwt`, `bcrypt`, `argon`, `scrypt`, `senha`, `password`, `login`, `autentic` | `mindhub-backend/src` | só `DB_PASSWORD` (banco) em `config/ambiente.ts` e `database/opcoes-typeorm.ts`; 2 acertos de "senha/login" em `oferta/http` sem relação com autenticação |
| Issues sobre login/autenticar | `gh issue list --state all` | nenhuma; a mais recente é a #149 |
| Catálogo | `docs/casos-de-uso.md` | "Autenticar Usuário" é *issue futura* (§26), limitação D1 |
| Frontend | `frontend/src` | formulário de login sem efeito (UC24, CA08) |
| Decisões | `docs/adr/0003` | autenticação real adiada; condição para retomar descrita |
| PRs abertos | `gh pr list` | 9 rascunhos de outros UCs (#131 a #153); não foram lidos para ver se tocam `identidade/` |

Conclusão: o UC25 **não existe**. Conferir o código **UC25**: livre.

## 2. Descrição prévia (**proposta**, aceita como direção em 2026-12-01)

| Item | Texto |
|---|---|
| Quem usa | Pessoa já cadastrada, pela tela `/login` |
| Caso normal | Informa e-mail e senha corretos; a API devolve `accessToken` e a pessoa; a tela segue |
| Regra 1 | Senha errada e e-mail inexistente têm a mesma recusa |
| Regra 2 | E-mail com maiúsculas ou espaços é aceito; campo vazio ou acima do limite é recusado sem consultar o banco |
| Falha | API sem resposta ou com falha na consulta: aviso de indisponibilidade sem a causa; botão bloqueado durante o envio; prazo de espera |
| Como mostrar | Testes por fatia (RED antes do GREEN) e conferência ponta a ponta no navegador contra a API real |

## 3. Divergências

- O UC01 e o `Usuario` não têm senha (ADR-0007).
- O módulo 3 usa repositório em memória; aqui há banco, rota, hash e JWT (ADR-0005).
- `method/`, `state.yaml`, `check-state` e `check-links` não existem; links do prompt para o curso não resolvem.

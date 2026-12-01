# 11-09 — Verificação pelo guia pós-atividade do Material 11

**Data:** 01/12/2026 · **Guia:** `docs/prompts/11-guia-verificacao-pos-atividade.md` · **Base:** `feature/144-uc03-contrato-http` (`472cdac`), worktree `mindhub-verify`, Node v26.13.1 (o projeto pede 24.x), `pnpm` via `npx pnpm@12`.

| Passo do guia | Comando / conferência | Esperado | Obtido |
| --- | --- | --- | --- |
| 1. Contratos internos preservados | `git diff 19cd672 -- src/oferta/dominio src/oferta/aplicacao src/oferta/infra src/database` | vazio | **vazio** (só `publicar-servico.dto.ts` mudou na fronteira HTTP) |
| 1. `.env` não versionado | `git check-ignore .env` | `.env` | `.env` |
| 2. Build | `pnpm build` | saída 0 | saída 0 |
| 2. Lint | `pnpm lint` | 0 erros | saída 0 |
| 3. DTO e mapper de resposta | `paraResposta` em `publicar-servico.dto.ts`, copia campo a campo, inclusive `condicoes` | presente | presente; Controller devolve `paraResposta(servico)` |
| 4. Suíte rápida | `pnpm test` | tudo aprovado | 12 arquivos, **112 passam** |
| 4. Teste de não exposição com `toEqual` | `test/unit/oferta/servicos.http.spec.ts` | `toEqual` fechado | presente (linhas 84, 121, 151) |
| 4. Integração/E2E em banco isolado | `pnpm test:e2e` (só `*_test`) | aprovado | 6 arquivos, **35 passam** |
| 5. API containerizada | `docker compose up -d --build api`, `ps`, `logs` | API Up, postgres healthy, rota mapeada | Up e healthy; `ServicosController {/servicos}` e `Mapped {/servicos, POST}` |
| 6.3 Entradas inválidas | `{}` em `POST /servicos` | 400 com lista de mensagens, sem detalhes internos | 400, `statusCode`, `error` e `message` com os campos do Zod; sem stack nem SQL |
| 7. Registro no banco | consulta SQL do `run-checks.sh` | 1 linha com os dados enviados | confirmado (`titulo`, `modelo_contratacao`, `preco`) |

## Não feito ou parcial

- **6.1 e 6.2 (sucesso e propriedade extra) com `curl -i` manual:** cobertos pelo `run-checks.sh` (201 e 400), mas o **corpo** do 201 não foi inspecionado campo a campo nesta verificação; a prova de "só campos públicos" é o teste `toEqual`.
- **Teste de sanidade (remover o mapper e ver o teste falhar):** não executado.
- **Observação sobre `propriedade extra`:** o guia assume `whitelist` (descarte); este projeto usa `z.strictObject` e **rejeita com 400**. Comportamento conferido no código e na API real.

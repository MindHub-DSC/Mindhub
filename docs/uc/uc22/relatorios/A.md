# UC22 — Consultar Perfil de Especialista: relatório da fase A (tabela de cobertura)

> **Regras de preenchimento (`14-uc-alterar-cobertura-real.md`, 5.1):** uma linha por item; o nome do teste foi conferido no código (`grep`) e **executado** nesta sessão; "Parcial" diz o que falta.
> **Evidências:** `docs/uc/uc22/evidencias/fase-B/` — `01-red-consultar.md`, `02-green-consultar.md`, `03-suite-unitaria-completa.md` (104 unitários, exit 0) e `04-e2e-integracao.md` (48 testes de integração/e2e contra PostgreSQL, exit 0).
> **Legenda de arquivos:** `http` = `mindhub-backend/test/unit/oferta/http-perfis-especialista.spec.ts` (fronteira HTTP real sobre repositório em memória); `app` = `.../consultar-perfil-especialista.spec.ts`; `contrato` = `.../contrato-em-memoria.spec.ts` (suíte de `test/support/contrato-perfis-especialista.ts`); `e2e` = `test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts`; `integ` = `test/integracao/perfis-especialista.typeorm.spec.ts`.

| Item | Teste que prova | Situação |
|---|---|---|
| Fluxo principal / RF01 / CA01 | `http > UC22 — GET /especialistas/:id > 200 com exatamente os seis campos do perfil existente`; `app > devolve o perfil registrado quando o id existe`; `contrato > buscarPorId devolve o mesmo perfil adicionado, com todos os campos` | **Coberto**. Provado também contra PostgreSQL: `07-e2e-integracao.md` (48 testes de integração/e2e, exit 0). (`integ` suíte de contrato `buscarPorId …` e `e2e > UC22 — GET /especialistas/:id > 200 com o mesmo perfil devolvido no cadastro`). |
| RF04 / RN-UC22-03 / CA02 (exatamente os seis campos) | `http > …> 200 com exatamente os seis campos do perfil existente` (compara `toEqual` e a lista de chaves) | Coberto |
| FA01 / RF03 / CA03 (inexistente → 404) | `http > …> 404 com a mensagem de domínio quando o UUID não tem perfil`; `app > sinaliza PerfilNaoEncontrado quando não há perfil com o id`; `contrato > buscarPorId devolve null para um id sem perfil` | **Coberto** (memória e PostgreSQL: `e2e > …> 404 para UUID sem perfil`). |
| FA02 / RF02 / RN-UC22-04 / CA04 (id não UUID → 400, repositório não chamado) | `http > …> 400 na fronteira quando o id não é UUID, sem consultar o repositório` | **Coberto** (também `e2e > …> 400 para id que não é UUID`). |
| FE01 / RF05 / CA05 (falha de armazenamento → 503 sem vazar causa) | `http > …> 503 genérico, sem causa nem SQL, quando o armazenamento falha`; `app > repassa a falha do armazenamento sem convertê-la em "não encontrado"` | **Parcial:** a falha é **simulada** com um dublê que lança `ArmazenamentoIndisponivel`. Falta provar com o banco realmente fora do ar (Aguardando evidência) |
| RN-UC22-02 / CA06 (perfil SUSPENSO é consultável) | `http > …> devolve o perfil SUSPENSO com situacao "SUSPENSO"`; `contrato > buscarPorId devolve também o perfil SUSPENSO, com a situação preservada` | **Coberto** (memória e PostgreSQL: `e2e > …> devolve o perfil SUSPENSO com a situação gravada`). A **regra** (Q1) continua **Aguardando decisão** do estudante. |
| RN-UC22-01 / CA08 (a consulta não altera dados) | `http > …> não altera o armazenamento (a consulta só lê)`; `app > não altera o armazenamento ao consultar` | **Coberto**. Provado também contra PostgreSQL: `07-e2e-integracao.md` (48 testes de integração/e2e, exit 0). (`e2e > UC22 — GET /especialistas/:id > a consulta não altera o registro no banco`). |
| RF06 / CA07 (UC02 inalterado) | `http > UC02 — POST /especialistas (regressão, CA14) > continua respondendo 201 com o perfil ATIVO`; os 41 testes unitários anteriores continuam passando (`03-suite-unitaria-completa.md`) | **Coberto**. O `e2e` existente do UC02 (`perfis-especialista.e2e-spec.ts`) foi reexecutado e passou (`07-e2e-integracao.md`). |
| CA09 (cenário `.http` por CA) | `mindhub-backend/requests.http`, passos 7, 8 e 9 | **Parcial:** cenários criados e **não executados** (exigem API e banco no ar); o projeto não tem `run-checks.sh` |
| Autorização / quem pode consultar | nenhum | **Não implementado** (ADR-0002, proposta) |

**Contagem:** Coberto 8 · Parcial 2 · Não implementado 1 · A implementar 0 · Aguardando decisão 0 (a Q1 está registrada como pergunta aberta). Os 2 Parcial: falha de armazenamento só **simulada** e cenários `.http` não executados.

## Observações (classificação do prompt)

- **Observação:** não existem `method/`, `state.yaml`, `project-profile.md` nem validadores; a conferência de consistência foi manual (ver `docs/prompts/14-uc-buscar-resumo-da-execucao-uc22.md`).
- **Observação (ambiente):** os testes com PostgreSQL foram executados depois que o estudante subiu o container e ajustou a senha do usuário (`ALTER USER`); a primeira tentativa falhou por autenticação (ver o resumo da execução).
- **Observação:** o prompt de busca (`uc-buscar.md`) não existe; usou-se o exemplo `uc-14-buscar-produto.md` como molde.

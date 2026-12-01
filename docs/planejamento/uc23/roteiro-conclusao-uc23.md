# UC23 — Roteiro de conclusão

> Prompt 14, 4.6.3. **Nenhum merge, push, PR, Issue ou fechamento foi executado.** Só é `Feito` o que foi realmente executado nesta sessão.

| Passo | Ação | Situação |
|---|---|---|
| 1 | Especificação, existência do UC, referência e planejamento proposto (`docs/planejamento/uc23/`) | Feito (local, **não commitado**) |
| 2 | Tabela de cobertura (`docs/uc/uc23/relatorios/A.md`) e evidências (`docs/uc/uc23/evidencias/fase-B/`) | Feito (local, **não commitado**) |
| 3 | Implementação por TDD na branch `feature/uc22-uc23-consultar-e-alterar-perfil-especialista` | Feito (local, **não commitado**) |
| 4 | Revisar e confirmar a especificação, as perguntas Q1–Q4 e os códigos UC22/UC23 (inclusive no catálogo `docs/casos-de-uso.md`) | Pendente (estudante) |
| 5 | Subir o PostgreSQL de teste e executar `pnpm test:e2e` (integração + e2e) | Feito: 48 testes, exit 0 (`docs/uc/uc23/evidencias/fase-B/07-e2e-integracao.md`), com o container subido pelo estudante |
| 6 | Executar os cenários de `mindhub-backend/requests.http` (passos 10 a 20) em ambiente local | Pendente (estudante) |
| 7 | Decidir sobre ADR-0001 e ADR-0002 (propostas) | Pendente (estudante) |
| 8 | Commit, push e PR da branch; revisão; merge (ordem: um único PR cobre UC22 e UC23) | Pendente (estudante) |
| 9 | Criar Epic e Sub-Issues (se desejado) conforme `03-planejamento-github.md`; fechar com link do PR e das evidências | Pendente (estudante) |

**Provas disponíveis:** `docs/uc/uc23/relatorios/A.md` e `docs/uc/uc23/evidencias/fase-B/`. **Aguardando evidência:** os cenários de `requests.http` (exigem a API no ar) e a falha real do banco.

**Ressalvas:** (a) desvio do método: o gate da Etapa 1 foi aprovado **por delegação** do estudante ("sem me perguntar, use os recomendados"); (b) nenhuma alteração foi feita no banco de desenvolvimento nem em migrations (não há migration nova); (c) não existem `method/`, `state.yaml` nem validadores; (d) o `.env` e o container foram criados **pelo estudante** (a sessão foi impedida); a senha do usuário do banco de desenvolvimento foi alterada pelo estudante com `ALTER USER`.

**Encerramento:** *(seção a acrescentar, com data, somente quando o estudante confirmar a conclusão do UC.)*

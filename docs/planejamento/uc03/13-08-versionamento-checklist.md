# 13-08 — Versionamento e checklist

## Estado do Git (01/12/2026)

| Item | Situação |
| --- | --- |
| Branch de código | `feature/uc03-13-http-rest-client-verification`, criada a partir de `feature/144-uc03-contrato-http` (`472cdac`), no worktree `mindhub-verify` |
| Arquivos | 10 arquivos em `http-rest-client/`, **adicionados ao índice (staged), sem commit** |
| Modo do script | `100755` (`git ls-files -s`) |
| Alterações fora da pasta | nenhuma (`src/`, `test/`, migrations, `compose.yaml` e `pnpm-lock.yaml` intactos) |
| Segredos | `grep` por password/senha/token/secret/authorization: sem ocorrências; `.env` ignorado |
| Branch de docs | `docs/material-13-uc03`, criada a partir de `docs/material-12-uc03` |
| Commit, push, PR | Feitos em 01/12/2026 após autorização do estudante (ver abaixo) |

## GitHub

- Issues do UC03 consultadas: #35 (Épico) e #36 a #41, #141, #144, #147. Não existia Issue do Material 13; foi criada a **#149** `[UC03-SUB-10] [INFRA] Coleção REST Client e verificação automatizada da API` (01/12/2026, com autorização do estudante), vinculada ao Épico #35 e ao Project.
- Branch-base: `feature/144-uc03-contrato-http`, porque a `main` não tem o UC03. O PR deste trabalho só poderá apontar para a `main` depois que a cadeia #142, #145 for integrada; até lá, apontar para `feature/144` (decisão do estudante).
- Commits `7c7cb59` (código) e `e1dafd1` (docs); Draft PR #150 e PR #151. Revisão humana: **pendente**. Nenhum merge feito.

## Efeitos no ambiente do estudante

- Instaladas as dependências do worktree `mindhub-verify` (`pnpm install --frozen-lockfile`), sem alterar o lockfile.
- A imagem `mindhub-api:dev` foi reconstruída (`docker compose up -d --build api`).
- O banco de **desenvolvimento** recebeu **registros de teste**: 3 por execução bem-sucedida do `run-checks.sh` (3 execuções completas, incluindo a 1ª com falha de comparação). Total confirmado por consulta: **9 linhas** (3 usuários, 3 perfis, 3 serviços); não foram removidas.
- O banco `mindhub_test` foi usado pela suíte E2E (dados limpos pelos próprios testes).

## Checklist

| Item | Situação |
| --- | --- |
| `tests/hello-world.http` | Confirmado |
| `.http` do caso de uso | Confirmado |
| `.http` de apoio | Confirmado |
| `containerizado/` (README, 00, 01, 02) | Confirmado |
| `run-checks.sh` criado e executável | Confirmado |
| `@baseUrl` e porta confirmada | Confirmado |
| Esperado no título de cada requisição | Confirmado |
| Nenhuma rota inexistente | Confirmado |
| `# @name` no arquivo containerizado | Confirmado |
| IDs do Grupo B | Não aplicável (sem seed) |
| Nenhum segredo | Confirmado |
| Requisições executadas e status registrados | **Parcial**: 5 dos 12 cenários executados; REST Client não usado |
| `bash -n` | Confirmado |
| `run-checks.sh` e `--durability` executados | Confirmado |
| Falha detectada (código ≠ 0) | Confirmado (saída 1) |
| `shellcheck` | Não foi possível verificar (não instalado) |
| Suítes executadas, E2E com segurança | Confirmado (112 e 35) |
| Nenhum `down -v`, volume ou `prune`; só a API reiniciada | Confirmado |
| Migrations intactas | Confirmado |
| Issue do Material 13 | Confirmado: #149, vinculada ao Épico #35 e ao Project |
| PR | Confirmado: Draft PR #150 (código, base `feature/144`) e PR #151 (docs, base `docs/material-12-uc03`); #149 em `In Review` |
| Revisão humana | **Pendente** |

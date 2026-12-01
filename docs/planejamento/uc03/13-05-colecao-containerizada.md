# 13-05 — Coleção containerizada

Pasta `mindhub-backend/http-rest-client/containerizado/`.

| Arquivo | Papel |
| --- | --- |
| `README.md` | Pré-requisitos, tabela de arquivos, aviso de que os `.http` não fazem asserção, uso do script, o que ele grava, consulta SQL antes/depois do restart, o que fica fora |
| `00-smoke.http` | `GET /` → 200; rota inexistente → 404 |
| `01-servicos-publicar-servico.http` | Preparo do ator, cenário 1 com `# @name criarServico` e demais erros (400, 422, 404) |
| `02-especialistas-fronteira.http` | Grupo A dos recursos de apoio |
| `run-checks.sh` | Verificação automatizada (ver 13-06) |

## Pontos de atenção

- O README descreve **1 usuário, 1 perfil e 1 serviço por execução** (3 registros). O Material 13 sugere no máximo dois; para publicar um Serviço é preciso um perfil ATIVO, que exige um usuário. Foi uma **adaptação** ao domínio, declarada no README e no cabeçalho do script.
- A consulta SQL manual usa `docker compose exec -T postgres sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'`, sem credenciais escritas.
- Os nomes `api` e `postgres` vêm do `compose.yaml` real; os contêineres se chamam `mindhub-api-1` e `mindhub-postgres-1`.

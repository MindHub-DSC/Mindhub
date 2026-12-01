# Coleção containerizada (REST Client + `run-checks.sh`)

Testes que **assumem** o ambiente Docker Compose (API + PostgreSQL). Funcionam igual para a API local, porque usam a porta publicada (`3000`, ajustável por `BASE_URL` no script e por `@baseUrl` nos `.http`).

## Pré-requisitos

```bash
docker compose up -d --build api
docker compose ps        # API "Up" e postgres "healthy"
```

## Conteúdo

| Arquivo | Uso |
| --- | --- |
| `00-smoke.http` | `GET /` → 200 e rota inexistente → 404 |
| `01-servicos-publicar-servico.http` | UC03 (`POST /servicos`): sucesso, 400, 422 e 404, com `# @name` encadeando o identificador |
| `02-especialistas-fronteira.http` | Fronteira dos recursos de apoio (400 e 422), sem depender de dados |
| `03-servicos-listar-servicos.http` | UC04 (`GET /servicos`), somente leitura: listagem, paginação, página além do fim, 400 e 404 |
| `run-checks.sh` | Verificação automatizada com asserções e código de saída |

Os cenários de desenvolvimento do UC04 ficam em `../servicos/uc04-listar-servicos/` (um por critério de aceite, fluxo alternativo e de exceção).

> Os `.http` exigem a extensão **REST Client** do VS Code e **não fazem asserção**: compare o status com o esperado no título de cada requisição. `# @name` e `{{criarServico.response.body.id}}` são recursos dessa extensão.

## Verificação automatizada

```bash
./http-rest-client/containerizado/run-checks.sh                 # sem reiniciar nada
./http-rest-client/containerizado/run-checks.sh --durability    # reinicia SOMENTE a API
BASE_URL=http://localhost:3000 ./http-rest-client/containerizado/run-checks.sh
```

O script confere, nesta ordem: serviços (API `Up`, banco `healthy`), smoke, migrations pendentes (somente leitura, espera 0), o UC03 (400, 422, 404 e o 201 válido), o UC04 (`GET /servicos`: 200, ausência de campos internos, o serviço recém-publicado na listagem, página além do fim e os 400), os recursos de apoio sem seed, o registro no banco e, com `--durability`, que o mesmo registro sobrevive ao reinício da API. Sai com código `0` se tudo passou e `1` se algo falhou.

## O que o script grava

Por execução: **1 usuário, 1 perfil de especialista e 1 serviço** (via `POST /usuarios`, `/especialistas` e `/servicos`), todos com sufixo único. Ele **não** remove volumes, **não** usa `down -v`, **não** executa `migration:run`/`revert` e reinicia apenas a API (nunca o banco).

## Consulta SQL manual

Use o identificador do cenário 1 (`servicoId`) antes e depois de `docker compose restart api`; o registro deve ser idêntico:

```bash
docker compose exec -T postgres sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"' <<'SQL'
SELECT id, titulo, modelo_contratacao, preco FROM oferta.servicos WHERE id = '<servicoId>';
SQL
```

## Fora desta pasta

- Não há seed no projeto; cenários que dependem de dados semeados (ex.: perfil `SUSPENSO` → 403) ficam **Não foi possível verificar** por `.http` e são cobertos só pelos testes automatizados.
- Os testes automatizados (Vitest/Supertest) são outro nível de evidência e não são substituídos por este script.
- Não rode suítes E2E contra o banco de desenvolvimento sem confirmar o banco de destino.

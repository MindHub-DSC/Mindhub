# 13-06 — Script de verificação automatizada

`mindhub-backend/http-rest-client/containerizado/run-checks.sh` (modo `100755`, fim de linha LF garantido por `.gitattributes`).

## Blocos

1. Serviços: `docker compose ps` com API `Up` e postgres `healthy`.
2. Smoke: `GET /` 200; rota inexistente 404.
3. Migrations, somente leitura: `migration:show:prod` em contêiner temporário (`run --rm --no-deps`), espera 0 linhas `[ ]`.
4. UC03: preparo (201 e 201), corpo vazio 400, extra 400, Reserva Direta sem condições 422, ator sem perfil 404, publicação válida 201.
5. Apoio sem seed: `usuarioId` malformado 400, inexistente 422.
6. Banco: o registro existe com título, modelo e preço enviados; sem identificador registra FALHA.
7. Durabilidade (`--durability`): reinicia só a API, espera até 30 s, `GET /` 200 e o mesmo registro.

## Execuções reais (01/12/2026)

| Execução | Resultado | Código de saída |
| --- | --- | --- |
| 1ª (sem `--durability`) | 14 ok, **1 falha** | 1 |
| 2ª (`--durability`, após correção) | 17 ok, 0 falha | 0 |
| 3ª (sem `--durability`, após correção) | 15 ok, 0 falha | 0 |
| `BASE_URL=http://localhost:9` | 3 ok, 12 falhas | **1** (falha detectada) |

A falha da 1ª execução era do próprio script: o título com acento (`Serviço`) voltou do `psql` com o caractere corrompido no terminal Windows, e a comparação falhou. O dado estava correto. Correção: título em ASCII (`Servico do run-checks`). Foi um defeito do teste, não da API.

## Verificações estáticas

`bash -n`: sem erros. `shellcheck`: **não instalado** (não executado).

## Limitações e riscos

- Grava 3 registros por execução no banco de **desenvolvimento** (3 execuções completas até agora: ver 13-08).
- Depende de `docker compose` no diretório do backend e de `curl`.
- Extrai o `id` com `sed`, sem `jq`; se o formato do JSON mudar, o identificador fica vazio e o script registra FALHA (não consulta com valor vazio).
- Não cobre 403 (perfil suspenso) nem a concorrência do UC03-SUB-04 (#39, não implementada).
- Não substitui os testes automatizados.

#!/usr/bin/env bash
# Verificação automatizada do ambiente containerizado (API + banco em Docker Compose).
# Uso:  ./http-rest-client/containerizado/run-checks.sh [--durability]
#   --durability  reinicia SOMENTE a API e confere o registro no banco.
# Não remove volumes, não usa `down -v` e só grava via POST (usuário, perfil e serviço).
set -u
BASE="${BASE_URL:-http://localhost:3000}"
cd "$(dirname "$0")/../.." || exit 1

DURABILITY=0
[ "${1:-}" = "--durability" ] && DURABILITY=1

pass=0
fail=0

check() { # check <descrição> <esperado> <obtido>
  if [ "$2" = "$3" ]; then
    echo "ok     $1 (esperado=$2)"; pass=$((pass + 1))
  else
    echo "FALHA  $1 (esperado=$2, obtido=$3)"; fail=$((fail + 1))
  fi
}

status() { curl -s -o /dev/null -w '%{http_code}' "$@"; }

# post_json <rota> <json>: imprime o corpo e, na última linha, o status.
post_json() { curl -s -w '\n%{http_code}' -X POST "$BASE$1" -H 'Content-Type: application/json' -d "$2"; }

sql() { docker compose exec -T postgres sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -tA'; }

# extrai o valor de "id" do corpo JSON (sem depender de jq)
campo_id() { sed -n 's/.*"id":"\([^"]*\)".*/\1/p'; }

echo "== 1. Serviços =="
ps_out="$(docker compose ps --format '{{.Service}} {{.Status}}' 2>&1)"
case "$ps_out" in *"api Up"*) api=Up ;; *) api="${ps_out:-indisponível}" ;; esac
case "$ps_out" in *"postgres Up"*"(healthy)"*) db=healthy ;; *) db="não healthy" ;; esac
check "API em Up" "Up" "$api"
check "PostgreSQL healthy" "healthy" "$db"

echo "== 2. Smoke =="
check "GET / " 200 "$(status "$BASE/")"
check "rota inexistente" 404 "$(status "$BASE/nao-existe")"

echo "== 3. Migrations (somente leitura) =="
pend="$(docker compose run --rm --no-deps api pnpm migration:show:prod 2>&1 | grep -c '^\[ \]')"
check "migrations pendentes" 0 "$pend"

echo "== 4. Caso de uso: POST /servicos =="
sufixo="$(date +%s)$RANDOM"
resp="$(post_json /usuarios "{\"nome\":\"Check $sufixo\",\"email\":\"check-$sufixo@exemplo.test\"}")"
usuario_id="$(printf '%s' "$resp" | head -n1 | campo_id)"
check "preparar usuário" 201 "$(printf '%s' "$resp" | tail -n1)"
resp="$(post_json /especialistas "{\"usuarioId\":\"$usuario_id\",\"descricao\":\"Perfil do run-checks\",\"especialidades\":[\"Mentoria\"]}")"
check "preparar perfil ATIVO" 201 "$(printf '%s' "$resp" | tail -n1)"

check "corpo vazio" 400 "$(post_json /servicos '{}' | tail -n1)"
check "propriedade extra rejeitada (strictObject)" 400 \
  "$(post_json /servicos "{\"usuarioId\":\"$usuario_id\",\"titulo\":\"x\",\"descricao\":\"x\",\"modeloContratacao\":\"SOB_PROPOSTA\",\"situacao\":\"PUBLICADO\"}" | tail -n1)"
check "Reserva Direta sem condições" 422 \
  "$(post_json /servicos "{\"usuarioId\":\"$usuario_id\",\"titulo\":\"x\",\"descricao\":\"x\",\"modeloContratacao\":\"RESERVA_DIRETA\"}" | tail -n1)"
check "ator sem perfil" 404 \
  "$(post_json /servicos '{"usuarioId":"00000000-0000-4000-8000-000000000000","titulo":"x","descricao":"x","modeloContratacao":"SOB_PROPOSTA"}' | tail -n1)"

resp="$(post_json /servicos "{\"usuarioId\":\"$usuario_id\",\"titulo\":\"Servico do run-checks\",\"descricao\":\"Criado pelo script\",\"modeloContratacao\":\"RESERVA_DIRETA\",\"condicoes\":{\"preco\":1000,\"moeda\":\"BRL\",\"duracaoMinutos\":30,\"modalidade\":\"ONLINE\"}}")"
check "publicar Reserva Direta válida" 201 "$(printf '%s' "$resp" | tail -n1)"
servico_id="$(printf '%s' "$resp" | head -n1 | campo_id)"

echo "== 5. Recursos de apoio sem seed =="
check "perfil: usuarioId malformado" 400 \
  "$(post_json /especialistas '{"usuarioId":"nao-e-uuid","descricao":"x","especialidades":[]}' | tail -n1)"
check "perfil: usuário inexistente" 422 \
  "$(post_json /especialistas '{"usuarioId":"00000000-0000-4000-8000-000000000000","descricao":"x","especialidades":["Mentoria"]}' | tail -n1)"

echo "== 6. Banco =="
if [ -z "$servico_id" ]; then
  check "serviço persistido (sem identificador)" "1" "sem-id"
else
  linha="$(printf "SELECT titulo, modelo_contratacao, preco FROM oferta.servicos WHERE id = '%s';" "$servico_id" | sql)"
  check "serviço gravado com os dados enviados" "Servico do run-checks|RESERVA_DIRETA|1000" "$linha"
fi

if [ "$DURABILITY" -eq 1 ] && [ -n "$servico_id" ]; then
  echo "== 7. Durabilidade (reinicia SOMENTE a API) =="
  docker compose restart api >/dev/null 2>&1
  up=000
  for _ in $(seq 1 30); do
    up="$(status "$BASE/")"; [ "$up" = "200" ] && break; sleep 1
  done
  check "GET / após reinício" 200 "$up"
  linha="$(printf "SELECT titulo FROM oferta.servicos WHERE id = '%s';" "$servico_id" | sql)"
  check "mesmo serviço após reinício" "Servico do run-checks" "$linha"
fi

echo; echo "Resultado: $pass ok, $fail falha(s)"
[ "$fail" -eq 0 ]

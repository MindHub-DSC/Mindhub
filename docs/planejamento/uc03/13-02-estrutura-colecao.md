# 13-02 — Estrutura da coleção

Criada em `mindhub-backend/http-rest-client/` (branch `feature/uc03-13-http-rest-client-verification`, base `feature/144-uc03-contrato-http`).

```text
http-rest-client/
├── .gitattributes                        *.sh com fim de linha LF (evita CRLF quebrar o bash)
├── tests/hello-world.http                GET / → 200; rota inexistente → 404
├── servicos/                             recurso do UC03
│   ├── servicos-controller.http          ciclo de desenvolvimento (usuário → perfil → serviço)
│   └── test-scenarios.http               12 cenários de POST /servicos (um deles não verificável)
├── especialistas/
│   └── especialistas-controller.http     apoio: /usuarios e /especialistas (Grupo A)
└── containerizado/
    ├── README.md
    ├── 00-smoke.http
    ├── 01-servicos-publicar-servico.http
    ├── 02-especialistas-fronteira.http
    └── run-checks.sh                     executável (100755)
```

## Convenções aplicadas

1. `@baseUrl = http://localhost:3000` no topo de cada arquivo.
2. Requisições separadas por `###`, com título `→ esperado: <status> <nome>` e o mecanismo (Zod, domínio, filtro) quando existe.
3. `Content-Type: application/json` em toda requisição com corpo.
4. Sem segredo, token ou senha; sem UUID fixo (`{{$guid}}` e `# @name`).
5. Os `.http` não fazem asserção; isso consta nos cabeçalhos e no README.

## Decisão de organização

Os arquivos ficam em `servicos/` sem subpasta por caso de uso (o Material 13 não a exige). Se o prompt `13-uc-listar` for executado, ele pedirá uma subpasta por UC e a movimentação com `git mv`, que exige autorização prévia.

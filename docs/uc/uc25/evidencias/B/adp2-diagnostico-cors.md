# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Diagnóstico: pré-voo CORS do navegador contra a API real (antes do ADP-2)

- Comando: `curl -s -i -X OPTIONS http://localhost:3911/auth/login -H Origin: http://localhost:5173 -H Access-Control-Request-Method: POST -H Access-Control-Request-Headers: content-type`
- Data e hora (UTC): 2026-12-01T19:32:22Z
- Commit de base: 03176dc
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 0

```text
HTTP/1.1 404 Not Found
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 77
ETag: W/"4d-5+h6nEeNiDzeJPvLKxhUjumb5lE"
Date: Tue, 01 Dec 2026 19:32:21 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"message":"Cannot OPTIONS /auth/login","error":"Not Found","statusCode":404}
```

**Leitura:** o pré-voo (`OPTIONS`) que o navegador faz antes do `POST` com `Content-Type: application/json` recebeu **404** e nenhum cabeçalho `Access-Control-Allow-*`. Um navegador em `http://localhost:5173` (servidor de desenvolvimento do frontend) bloquearia o login na API em outra porta. O ADP-2 liga a tela à API com CORS (*Cross-Origin Resource Sharing*, permissão de origem cruzada).

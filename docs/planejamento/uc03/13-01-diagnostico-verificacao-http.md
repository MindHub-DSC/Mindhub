# 13-01 — Diagnóstico da verificação HTTP (UC03)

**Data:** 01/12/2026 · **Base de código:** `feature/144-uc03-contrato-http` (`472cdac`), ponta da cadeia de Draft PRs (#142, #145). A `main` ainda não contém o UC03.

## Estado da pasta `http-rest-client/`

Não existia. Os `.http` anteriores eram só o `requests.http` da raiz do backend (UC01 e UC02, sem `/servicos`). Não havia README de coleção nem script de verificação.

## Contrato confirmado no código

| Item | Fonte | Valor |
| --- | --- | --- |
| Porta | `compose.yaml`, `main.ts` | `3000` (`PORT`) |
| Serviços Compose | `compose.yaml` | `api` e `postgres` (healthcheck) |
| Rota do UC | `servicos.controller.ts` | `POST /servicos` (única rota do recurso) |
| Validação de entrada | `publicar-servico.dto.ts` | `z.strictObject` (propriedade extra → **400**, não descarte) |
| Erros | `erros-de-publicacao.filter.ts` | `ServicoInvalido` 400 · `AtorSemPerfil` 404 · `PerfilSuspenso` 403 · `CondicoesVigentesAusentes` 422 |
| Resposta | `paraResposta` | `id, perfilId, titulo, descricao, modeloContratacao, condicoes, situacao` |
| Tabela | migration `ServicosDoUc03` | `oferta.servicos` |
| Apoio | controllers | `POST /usuarios` (400/409), `POST /especialistas` (201/400/409/422) |

Diferença em relação à referência CeliLac: lá o extra é descartado (`whitelist`); aqui é **rejeitado** com 400.

## Ambiente observado

Docker Desktop estava parado e foi aberto pelo estudante. `pnpm` não estava instalado (usado `npx pnpm@12`); Node instalado v26.13.1 contra `engines` 24.x (instalação e testes funcionaram, registrado como **Observação**). Containers `mindhub-api-1` (Up) e `mindhub-postgres-1` (healthy). Migrations: 2 aplicadas, 0 pendentes.

## Lacunas

1. Sem coleção `.http` versionada para `/servicos`.
2. Sem verificação automatizada com código de saída.
3. Sem Issue própria do Material 13 (resolvido: #149, ver 13-08).

## Plano

Criar `http-rest-client/` (tests, servicos, especialistas, containerizado), escrever `run-checks.sh`, executar e registrar. Nenhuma alteração em `src/`, `test/`, migrations ou `compose.yaml`.

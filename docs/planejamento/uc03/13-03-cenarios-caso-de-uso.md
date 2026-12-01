# 13-03 — Cenários do caso de uso (UC03, POST /servicos)

O "obtido" vem da execução real do `run-checks.sh` (01/12/2026, API containerizada) e, para os cenários que ele não cobre, da leitura do código; a coluna **Como foi provado** diz qual dos dois. As requisições `.http` **não foram disparadas pela extensão REST Client** (não disponível nesta execução): a prova é o script, que envia as mesmas cargas por `curl`.

| # | Cenário | Esperado | Obtido | Como foi provado | Conclusão |
| --- | --- | --- | --- | --- | --- |
| 1 | Reserva Direta válida com condições | 201 | 201 | `run-checks.sh` | Confirmado; registro conferido no banco |
| 2 | Sob Proposta válido, `condicoes: null` | 201 | — | Só `.http`; contrato lido em `condicoesPara` | Não executado |
| 3 | Corpo vazio | 400 | 400 | `run-checks.sh` | Confirmado |
| 4 | Título só com espaços | 400 | — | Só `.http` | Não executado |
| 5 | Modelo desconhecido | 400 | — | Só `.http` | Não executado |
| 6 | Tipo inválido (`titulo` numérico) | 400 | — | Só `.http` | Não executado |
| 7 | Propriedade extra | **400** (strictObject) | 400 | `run-checks.sh` | Confirmado; **não há descarte** |
| 8 | `usuarioId` malformado | 400 | — | Só `.http` | Não executado |
| 9 | Reserva Direta sem condições | 422 | 422 | `run-checks.sh` | Confirmado |
| 10 | Preço negativo | 400 | — | Só `.http` | Não executado |
| 11 | Ator sem perfil | 404 | 404 | `run-checks.sh` | Confirmado |
| 12 | Perfil `SUSPENSO` | 403 | — | Sem rota nem seed para suspender | **Não foi possível verificar** na API real |

Resumo: 5 de 12 confirmados pelo script (1, 3, 7, 9, 11); 6 escritos e não executados; 1 não verificável. Os cenários 2, 4, 5, 6, 8 e 10 têm cobertura nos testes automatizados do contrato (`servicos.http.spec.ts`, E2E), mas isso é outro nível de evidência.

## Encadeamento

`01-servicos-publicar-servico.http` usa `# @name criarServico` e `@servicoId = {{criarServico.response.body.id}}` (recursos da extensão REST Client) para a consulta SQL do README.

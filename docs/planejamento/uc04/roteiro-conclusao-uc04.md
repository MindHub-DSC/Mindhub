# Roteiro de conclusão do UC04 (recorte "listar Serviços")

**Data da inspeção:** 01/12/2026 · **Responsável:** @leohsm · **Épico:** [#42](https://github.com/MindHub-DSC/Mindhub/issues/42)

> Este documento **não executa** merges nem fecha Issues: é um roteiro para você conduzir. Só aparece como `Feito` o que foi realmente executado.

## Situação

O recorte está **implementado e verificado, mas não integrado**: o código está em Draft PR #153, empilhado sobre a cadeia do UC03, que também ainda não está na `main`. As Sub-Issues **#43 a #47 continuam abertas em `Backlog`**, e o Épico #42 **não está concluído**: a busca por critério e o agrupamento por especialista ficaram fora do recorte.

## Passos, na ordem de execução

| Passo | Ação | Situação |
| --- | --- | --- |
| 1 | Revisar e integrar a cadeia do UC03 que sustenta o UC04: #135 → #139 → #142 → #145 → #150 (cada PR aponta para o branch do anterior; o primeiro aponta para a `main`) | Pendente (estudante) |
| 2 | Revisar e integrar os PRs de documentação do UC03: #143, #146, #148, #151 | Pendente (estudante) |
| 3 | Revisar o PR de documentação do UC04 (#152, base `main`) | Aberto para revisão |
| 4 | Revisar o Draft PR de código do UC04 (#153); marcá-lo como *Ready for review* quando a cadeia estiver integrada e ajustar a base para `main` | Aberto para revisão |
| 5 | Integrar o #153 depois do passo 1 | Pendente (estudante) |
| 6 | Decidir o destino das Sub-Issues: #44, #45 e #46 podem ser fechadas com link para o #153 e para `10-relatorio-final.md`; #43 e #47 ficam abertas se o modelo `OfertaPublica` e a documentação completa continuarem no escopo | Pendente (estudante) |
| 7 | Mover os itens fechados no GitHub Project para `Done` | Pendente (estudante) |
| 8 | Manter o Épico #42 aberto até a busca por critério e o agrupamento por especialista | Pendente (estudante) |
| 9 | Autorizar (ou não) o `git mv` dos arquivos do UC03 para `http-rest-client/servicos/uc03-publicar-servico/` | Pendente (estudante) |

## Provas disponíveis

- Cobertura dos CA e resultados reais: `docs/planejamento/uc04/10-relatorio-final.md`.
- Auditoria de pureza (Material 12): relatório §1, CA11.
- Verificação na API containerizada: `run-checks.sh --durability` com 25 ok, saída 0 (relatório §2).
- **Aguardando evidência:** 503 na API real (CA7) e teste dedicado de "não grava" (CA9).

## Ressalvas

- Desvio do método: não existe `method/` nem `state.yaml`; a consistência foi conferida à mão.
- Desvio do prompt: consulta em porta e controller próprios, sem ampliar `ServicosRepositorio`.
- Ambiente do estudante alterado: imagem `mindhub-api:dev` reconstruída duas vezes e **12 linhas de teste** no banco de desenvolvimento (4 execuções completas do `run-checks.sh`), não removidas. Nenhuma migration aplicada ou revertida.
- O 403 de perfil suspenso do UC03 e a concorrência da #39 continuam fora de qualquer prova na API real.

## Encerramento

Seção a acrescentar, com data, **só quando você confirmar** que o UC foi concluído.

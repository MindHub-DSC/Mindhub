# ADR-0001 — Concorrência na alteração de perfil: vale a última gravação

- **Situação:** **Proposta** (redigida pelo assistente; quem decide é o estudante)
- **Data:** 2026-12-01
- **Casos de uso:** UC23 — Alterar Perfil de Especialista

## Contexto

A alteração muda dois atributos de conteúdo (`descricao`, `especialidades`). Duas alterações simultâneas no mesmo perfil são possíveis. Perder uma delas tem custo baixo (o especialista repete a edição). Controlar a concorrência (por exemplo, bloqueio otimista com número de versão) exige atributo novo, migration e mudança de contrato do repositório.

## Decisão

Em alterações simultâneas **vale a última gravação** (*last write wins*). Não há controle de versão. A gravação atualiza **apenas** `descricao` e `especialidades`, de modo que uma suspensão concorrente (`situacao`) não é sobrescrita pela alteração.

## Condição para retomar

Reavaliar quando (a) houver **outros atributos alteráveis** ou dados em que perder uma alteração tenha custo real, ou (b) um cliente reportar perda de edição. Nesse caso, abrir um UC próprio de controle de concorrência.

## Consequências

- (+) UC simples, sem migration.
- (−) Uma alteração pode sobrescrever outra **sem aviso**.
- O teste "duas alterações em sequência deixam o valor da última" **documenta** a regra; **não** é teste de concorrência real.

## Alternativas consideradas

- **Bloqueio otimista (versão):** rejeitada por ora (atributo novo + migration + `409`).
- **Bloqueio pessimista:** rejeitada (custo desproporcional ao risco).

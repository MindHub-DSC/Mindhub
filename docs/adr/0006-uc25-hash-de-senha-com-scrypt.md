# ADR-0006 — UC25: senha guardada com `scrypt` do `node:crypto`

- **Situação:** **Aceita** pelo estudante em 2026-12-01 (redigida pelo assistente)
- **Data:** 2026-12-01
- **Casos de uso:** UC25 — Entrar com e-mail e senha

## Contexto

O projeto não tem biblioteca de hash. O Node em uso é o v24.19.0, que traz `scrypt` em `node:crypto`. Pacotes como `argon2` e `bcrypt` têm dependência nativa, que pode falhar a instalação no Windows ou em contêiner; o `bcrypt` limita a senha a 72 bytes.

## Decisão

Usar `scrypt` de `node:crypto`, com sal aleatório por senha e comparação em tempo constante (`timingSafeEqual`). O hash é guardado em um único texto que inclui os parâmetros e o sal. Os parâmetros definitivos (custo, tamanho da chave) são decididos na implementação e registrados com a consulta feita **na hora**.

## Consequências

- (+) Sem dependência nova nem compilação nativa.
- (−) O formato do hash é código nosso e precisa de testes próprios.
- (−) Trocar de algoritmo depois exige nova versão do formato do hash.

## Alternativas consideradas

- `argon2`: rejeitada pelo risco de instalação nativa.
- `bcrypt`: rejeitada pelo limite de 72 bytes e pela dependência nativa.

# UC25 — Entrar com e-mail e senha: relatório da fase A (cobertura, fatias e prontidão)

> **Situação:** proposta, em 2026-12-01. Nenhum teste foi escrito nem executado; toda linha de cobertura está **Aguardando evidência**. Não há `state.yaml` nem validadores (não existem neste repositório; ADR-0005).
> **Siglas:** CA (critério de aceite), RN (regra de negócio), DoR (critério de prontidão), RED (teste falhando antes do código).

## 1. Cobertura

| Item | Destino | Prova prevista | Situação |
|---|---|---|---|
| CA01 login aceito | Fatia F01 | `should return the access token and the user when credentials are valid (CA01)` | Aguardando evidência |
| CA02 campo vazio (API) | F02 | `should reject the login when a field is empty (CA02)` | Aguardando evidência |
| CA03 acima do limite | F03 | `should reject the login when a field exceeds the limit (CA03)` | Aguardando evidência |
| CA04 senha errada / RN01 | F04 | `should reject the login when the password is wrong (CA04)` | Aguardando evidência |
| CA05 e-mail inexistente / RN01, RN02 | F05 | `should reject with the same error when the email is unknown (CA05)` | Aguardando evidência |
| CA06 e-mail normalizado / RN03 | F06 | `should accept the login when the email has uppercase or spaces (CA06)` | Aguardando evidência; **caracterização provável** |
| CA07 falha na consulta / RN04 | F07 | `should report a failure without the cause when the lookup fails (CA07)` | Aguardando evidência |
| CA08 envio sem recarregar | F08 | `should send the form data without reloading the page (CA08)` | Aguardando evidência |
| CA09 vazio na tela | F09 | `should warn and send nothing when a field is empty (CA09)` | Aguardando evidência |
| CA10 recusa na tela | F10 | `should show the invalid credentials warning when the login is refused (CA10)` | Aguardando evidência |
| CA11 botão bloqueado | F11 | `should disable the button while the request is in progress (CA11)` | Aguardando evidência |
| CA12 aviso some | F12 | `should clear the previous warning on a new submit (CA12)` | Aguardando evidência; **passa de primeira provável** |
| CA13 indisponibilidade | F13 | `should show the unavailable warning when the request fails (CA13)` | Aguardando evidência |
| CA14 prazo de espera | F14 | `should end the wait and warn when there is no response in time (CA14)` | Aguardando evidência; forma da prova decidida **antes** |
| RN05 hash scrypt | PRE-1 + ADR-0006 | teste do módulo de hash (nomes definidos na pré-fatia) | Aguardando evidência |
| RN06 sem senha não entra | Pendência P5 | a definir | Decidida (P5; ADR-0007 Aceita) |
| RF03 senha no cadastro | PRE-1 (não é fatia) | teste do UC01 + *migration* | Decidida (P9, ADR-0007 Aceita) |
| Rota `POST /auth/login`, JWT | ADP-1 (não é fatia) | teste de integração/e2e | Decididas (P3, P6) |
| Ponta a ponta no navegador | Etapa 5 | evidência de comando e navegador | Aguardando evidência |

Todo CA tem uma fatia; todo item fora de fatia tem uma pré-fatia, adaptador ou pendência.

## 2. Ordem e dependências

PRE-1 → F01..F07 (API, núcleo em memória) → ADP-1 → F08..F14 (tela) → ADP-2 se necessário. Uma fatia por vez, um PR por fatia, sem PR empilhado. As fatias F08 a F14 só começam depois de ADP-1 integrado, para a tela chamar uma rota que existe.

## 3. Prontidão (DoR) por fatia

Cada fatia só vira `Ready` depois que o estudante revisa: frase "dado, quando, então" (seção 9 da especificação), nome do teste, o que a `main` ainda não fará e se alguém chega a esse estado. Nenhuma fatia foi revisada ainda.

## 4. Pontos de atenção

- A F08 deixa a senha chegar ao console em erro; reavaliar a ordem antes dela.
- Tamanho do PR: P8 decide como contar.
- Sem CI: verificação local antes e depois, em cópia limpa; falhas intermitentes anteriores à F01 devem ser buscadas na linha de base (etapa 2).
- Revisão feita por quem escreveu o código **não é independente**.

## 5. Gate da fase A

Validado pelo estudante em 2026-12-01 (especificação, cobertura, fatias, ADR-0005, ADR-0006 e ADR-0007 aceitas; pendências P1 a P9 decididas). **Não atendido:** item de CI (não existe CI, ADR-0005) e validadores `state.yaml`/`check-links` (não existem). Autorizações dadas na mesma data: GitHub completo, inclusive o merge de cada PR após verificação local verde (revisão **não independente**); migration e contêineres temporários de banco, sem tocar o banco de desenvolvimento.

# UC25 — Entrar com e-mail e senha: relatório da fase B (fatias)

> Só fatos. Verificação **local** (não há CI; ADR-0005). Revisão feita por quem escreveu o código **não é independente**. Evidências em `docs/uc/uc25/evidencias/B/`. Contagens do backend na `main` antes do UC25: 104 testes unitários e 48 de integração/E2E, todos passando (build e lint com saída 0).

## PRE-1 — senha com hash no cadastro (issue #160, não é fatia)

| Etapa | Resultado | Prova |
|---|---|---|
| RED (commit `54300e6`) | 9 testes rodaram, 6 falharam pelo comportamento ausente, 3 passaram (hash malformado, e as duas recusas de tamanho, que falhavam só pela chave extra `senha`) | `pre1-red.md` |
| GREEN (commit `a15e63a`) | 113 testes unitários e 50 de integração/E2E passando; build e lint com saída 0 | `pre1-green.md` |
| Mutação | 4 quebras (conferência sempre verdadeira, senha sem hash, mínimo 1, sal fixo), todas acusadas; `git diff --exit-code -- src` = 0 depois de cada restauração | `pre1-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint, 113 unitários e 50 de integração/E2E (banco temporário por variáveis do processo) | `pre1-copia-limpa.md` |
| Refatoração | sem refatoração | |

**Decisão de parâmetros (ADR-0006):** `scrypt` com custo 2^14, bloco 8, paralelismo 5 e chave de 64 bytes (16 MiB), escolhidos entre as combinações equivalentes da OWASP; ficam dentro do hash.
**Testes antigos trocados** (ADR-0007): `usuarios.e2e-spec.ts`, os dois E2E de perfis e o teste de integração de usuários passaram a enviar `senha`.
**Limites:** a *migration* foi aplicada só no banco temporário de testes; nenhuma escrita no banco de desenvolvimento. O hash não é lido por nenhuma rota ainda (login vem na ADP-1).
**O que a `main` ainda não faz:** nenhum login; usuários criados antes ficam sem senha (RN06).

## F01 — login aceito devolve a credencial e a pessoa (issue #161, PR #179)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | frase: dado e-mail e senha corretos, quando o login é pedido, então devolve `accessToken` e a pessoa. Teste `should return the access token and the user when credentials are valid (CA01)`. A `main` ainda **não** conferia a senha, nem tratava e-mail inexistente; ninguém chegava a esse estado (sem rota) | |
| RED | 1 teste rodou, 1 falhou pela asserção do resultado; o esqueleto do serviço, as portas e o cenário em memória entraram só para o teste rodar | `f01-red.md` |
| GREEN | 114 testes unitários, build e lint com saída 0 | `f01-green.md` |
| Mutação | 3 quebras (credencial vazia, nome trocado, hash vazando na resposta), todas acusadas; `git diff --exit-code -- src` = 0 | `f01-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint, 114 unitários e 50 de integração/E2E | `f01-copia-limpa.md` |
| Refatoração | sem refatoração (as fatias seguintes alteram o mesmo trecho) | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f01-integracao.md` |

**Limite:** a fatia usa o serviço em memória; nenhuma rota chama o serviço ainda. O PRE-1 foi conferido depois do merge em `pre1-integracao.md`, que entrou neste PR.

## F02 — campo vazio é recusado (issue #162, PR #180)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dado campo vazio, quando o login é pedido, então é recusado sem consultar. Teste `should reject the login when a field is empty (CA02)` (3 casos). A `main` ainda aceitava qualquer senha e não tratava e-mail inexistente; sem rota, ninguém chega a esse estado | |
| RED | 4 testes rodaram (1 da F01 e 3 da F02), 3 falharam pelo comportamento ausente (um deles resolveu em vez de recusar) | `f02-red.md` |
| GREEN | 117 testes unitários, build e lint com saída 0 | `f02-green.md` |
| Mutação | 3 quebras (sem `trim`, consulta antes de recusar, senha vazia aceita), todas acusadas; `git diff --exit-code -- src` = 0. A primeira tentativa de duas quebras **não foi aplicada** (aspas do prettier no `sed`); foi refeita e a evidência registra só a rodada válida | `f02-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint, 117 unitários e 50 de integração/E2E | `f02-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f02-integracao.md` |

**Limite:** a recusa vale no serviço; a validação HTTP (zod) vem na ADP-1.

## F03 — campo acima do limite é recusado (issue #163, PR #181)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dado e-mail com mais de 254 caracteres ou senha com mais de 128, então é recusado sem consultar. Testes `should reject the login when a field exceeds the limit (CA03)` e a caracterização do limite inclusivo (254 e 128 passam, **passa de primeira**, validada por mutação). A `main` ainda aceitava qualquer senha; sem rota, ninguém chega | |
| RED | Tests  2 failed | 5 passed (7) | `f03-red.md` |
| GREEN | Tests  120 passed (120); build e lint com saída 0 | `f03-green.md` |
| Mutação | 4 quebras, 4 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f03-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  120 passed (120);Tests  50 passed (50); | `f03-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f03-integracao.md` |

**Limite:** o limite vale no serviço; o limite HTTP (zod) vem na ADP-1.

## F04 — senha errada é recusada (issue #164, PR #182)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dada senha errada, quando o login é pedido, então é recusado e nenhuma credencial é emitida. Teste `should reject the login when the password is wrong (CA04)`. A `main` ainda terminava em erro não tratado para e-mail inexistente (F05); sem rota, ninguém chega | |
| RED | Tests  1 failed | 7 passed (8) | `f04-red.md` |
| GREEN | Tests  121 passed (121); build e lint com saída 0 | `f04-green.md` |
| Mutação | 3 quebras, 3 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f04-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  121 passed (121);Tests  50 passed (50); | `f04-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f04-integracao.md` |

**Limite:** a recusa é do serviço; a resposta HTTP 401 vem na ADP-1.

## F05 — e-mail inexistente tem a mesma recusa (issue #165, PR #183)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dado e-mail inexistente, então a recusa é igual à da senha errada (mesmo erro, nome e mensagem) e uma senha é conferida contra um hash fictício (RN01, RN02). Teste `should reject with the same error when the email is unknown (CA05)`. A `main` ainda não normalizava o e-mail (F06) nem tratava falha de consulta (F07); sem rota, ninguém chega | |
| RED | Tests  1 failed | 8 passed (9) | `f05-red.md` |
| GREEN | Tests  122 passed (122); build e lint com saída 0 | `f05-green.md` |
| Mutação | 3 quebras, 3 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f05-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  122 passed (122);Tests  50 passed (50); | `f05-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f05-integracao.md` |

**Limite:** a igualdade de tempo (RN02) é só de intenção: o teste observa que uma conferência acontece, não mede tempo.

## F06 — e-mail com maiúsculas ou espaços é aceito (issue #166, PR #184)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dado e-mail com maiúsculas e espaços nas pontas, então é aceito e a resposta traz o e-mail cadastrado (RN03). Teste `should accept the login when the email has uppercase or spaces (CA06)`; era um RED válido (o serviço ainda não normalizava), não caracterização. A `main` ainda não tratava falha de consulta (F07); sem rota, ninguém chega | |
| RED | Tests  1 failed | 9 passed (10) | `f06-red.md` |
| GREEN | Tests  123 passed (123); build e lint com saída 0 | `f06-green.md` |
| Mutação | 3 quebras, 3 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f06-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  123 passed (123);Tests  50 passed (50); | `f06-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f06-integracao.md` |

**Limite:** o serviço normaliza; o DTO HTTP da ADP-1 também deve aceitar o e-mail sem exigir a forma já normalizada.

## F07 — falha na consulta é informada sem a causa (issue #167, PR #185)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dada falha na consulta, então o erro é `ConsultaIndisponivel` com mensagem genérica, sem a causa nem o e-mail, e nada é conferido nem emitido (RN04). Teste `should report a failure without the cause when the lookup fails (CA07)`. Com esta fatia o serviço de login está completo no núcleo; ainda sem rota nem banco | |
| RED | Tests  1 failed | 10 passed (11) | `f07-red.md` |
| GREEN | Tests  124 passed (124); build e lint com saída 0 | `f07-green.md` |
| Mutação | 3 quebras, 3 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f07-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  124 passed (124);Tests  50 passed (50); | `f07-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f07-integracao.md` |

**Limite:** a falha é simulada por um repositório em memória que lança erro; a falha real do PostgreSQL só é provada na ADP-1.

## ADP-1 — rota POST /auth/login, JWT e busca por e-mail (não é fatia) (issue #168, PR #187)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | adaptadores além do módulo 3 (ADR-0005): rota `POST /auth/login` (200, 401 igual para senha errada e e-mail inexistente, 400, 503 sem causa), JWT HS256 de 1 hora com só `sub`, `buscarPorEmail` no PostgreSQL e `JWT_SECRET` (mínimo de 32 caracteres, lido do ambiente; o `.env.example` leva só um texto de exemplo). Dependência nova: `@nestjs/jwt` 12.0.5, versão consultada na instalação. A `main` ainda não tinha tela ligada à API | |
| RED | Tests  6 failed | 4 passed (10) | `adp1-red.md` |
| GREEN | Tests  134 passed (134); build e lint com saída 0 | `adp1-green.md` |
| Mutação | 7 quebras, 7 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `adp1-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  134 passed (134);Tests  54 passed (54); | `adp1-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `adp1-integracao.md` |

**Limite:** quem usa o backend precisa definir `JWT_SECRET` no `.env` local antes de subir a API (o `.env` do desenvolvedor **não** foi alterado); o teste de falha do PostgreSQL real (503) só é provado com repositório que lança erro, não derrubando o banco.

## F08 — o formulário envia os dados sem recarregar a página (frontend) (issue #169, PR #189)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dado formulário preenchido, quando enviado, então a API é chamada (`POST {VITE_API_BASE_URL}/auth/login`, JSON com e-mail e senha) sem recarregar a página. Teste `should send the form data without reloading the page (CA08)`; **substitui o CA08 do UC24** (ADR-0008, registrada antes de trocar o teste). O endereço da API nos testes é fixado em `test.env` do `vite.config.ts`, para o teste não depender do `.env` da máquina (a mutação com URL fixa é acusada). A `main` ainda não trata o resultado: nada acontece na tela com a resposta, a falha de rede aparece no console só como `TypeError: Failed to fetch`, sem o corpo do pedido nem a senha; alguém chega a esse estado, porque o formulário já está na `main` | |
| RED | Tests  1 failed | 8 passed (9) | `f08-red.md` |
| GREEN | Tests  9 passed (9); build e lint com saída 0 | `f08-green.md` |
| Mutação | 6 quebras, 6 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f08-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  9 passed (9); | `f08-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f08-integracao.md` |

**Limite:** o teste usa `fetch` simulado; a ligação com a API real só é provada na conferência final (etapa 5). A ADR-0008 está como Proposta (aplicada por delegação).


## F15 — login aceito leva ao dashboard (frontend; fatia acrescentada) (issue #188, PR #191)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | fatia **acrescentada na etapa 4**: a decisão P4 não tinha critério nem fatia (lacuna de cobertura achada ao planejar a tela). Dado o login aceito, quando a resposta chega, então a tela vai para `/dashboard` e nada é guardado em `localStorage` ou `sessionStorage`. Teste `should go to the dashboard when the login is accepted (CA15)`. **Falha do processo:** o PR #190 foi integrado só com o RED (a substituição de texto do GREEN falhou em silêncio e o script integrou com os testes vermelhos); o GREEN entrou pelo PR #191, que é o que esta seção registra. **Lacuna de mutação:** a quebra "navegar mesmo com recusa" **não foi acusada** (`f15-lacuna.md`), porque nenhum teste cobre a recusa ainda; será fechada na F10 | |
| RED | Tests  1 failed | 9 passed (10) | `f15-red.md` |
| GREEN | Tests  10 passed (10); build e lint com saída 0 | `f15-green.md` |
| Mutação | 3 quebras, 3 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f15-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  10 passed (10); | `f15-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f15-integracao.md` |

**Limite:** o `/dashboard` segue aberto a qualquer pessoa (RN-UC24-01): entrar não protege nada ainda; a `main` do frontend ficou vermelha entre o merge do #190 e o do #191.

## F09 — campo vazio mostra aviso e nada é enviado (frontend) (issue #170, PR #192)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dado campo vazio, então a tela mostra `Informe e-mail e senha.` (`role=alert`) e nada é enviado. Teste `should warn and send nothing when a field is empty (CA09)` (3 casos). A `main` ainda mantinha o aviso em novo envio (F12) e não tratava recusa nem falha (F10, F13) | |
| RED | Tests  3 failed | 10 passed (13) | `f09-red.md` |
| GREEN | Tests  13 passed (13); build e lint com saída 0 | `f09-green.md` |
| Mutação | 4 quebras, 4 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f09-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  13 passed (13); | `f09-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f09-integracao.md` |

**Limite:** o `trim` do e-mail é um **mutante equivalente** no DOM: o campo `type=email` já descarta espaços nas pontas, então a quebra não é acusada (`f09-equivalente.md`); o `trim` fica como proteção extra e não tem teste que o isole.

## F10 — a recusa mostra o aviso de e-mail ou senha inválidos (frontend) (issue #171, PR #193)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dada a recusa (401), então a tela mostra `E-mail ou senha inválidos.` e **não** navega. Teste `should show the invalid credentials warning when the login is refused (CA10)`. Fecha a lacuna de mutação da F15: a quebra "navegar mesmo com recusa" agora é acusada. A `main` ainda não tratava outra falha (F13), nem o botão bloqueado (F11) e o aviso que fica no novo envio (F12) | |
| RED | Tests  1 failed | 13 passed (14) | `f10-red.md` |
| GREEN | Tests  14 passed (14); build e lint com saída 0 | `f10-green.md` |
| Mutação | 4 quebras, 4 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f10-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  14 passed (14); | `f10-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f10-integracao.md` |

**Limite:** o texto do aviso é fixo na tela; não vem do corpo da resposta da API.

## F11 — o botão fica bloqueado durante o envio (frontend) (issue #172, PR #194)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | durante o envio o botão "Entrar" fica bloqueado, um segundo envio não chama a API e o botão volta a ficar livre ao fim. Teste `should disable the button while the request is in progress (CA11)`. A mutação achou uma lacuna (botão bloqueado antes da validação não era acusado); o teste de **caracterização** `should keep the button enabled when the form is refused before sending` foi acrescentado depois e provado pelas mesmas quebras. A `main` ainda mantinha o aviso em novo envio (F12) e não tratava outra falha (F13) nem o prazo (F14): sem resposta, o botão ficava bloqueado até o navegador desistir | |
| RED | Tests  1 failed | 14 passed (15) | `f11-red.md` |
| GREEN | Tests  16 passed (16); build e lint com saída 0 | `f11-green.md` |
| Mutação | 4 quebras, 4 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f11-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  16 passed (16); | `f11-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f11-integracao.md` |

**Limite:** o bloqueio é do estado do formulário; o prazo de espera vem na F14.

## F12 — o aviso anterior some em um novo envio (frontend) (issue #173, PR #195)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dado um aviso na tela, quando um novo envio começa, então o aviso some enquanto a resposta não chega. Teste `should clear the previous warning on a new submit (CA12)`. O plano previa que esse teste tendia a passar de primeira; **não passou**: o RED falhou pelo comportamento ausente (o aviso persistia). A `main` ainda não tratava outra falha (F13) nem o prazo (F14) | |
| RED | Tests  1 failed | 16 passed (17) | `f12-red.md` |
| GREEN | Tests  17 passed (17); build e lint com saída 0 | `f12-green.md` |
| Mutação | 2 quebras, 2 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f12-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  17 passed (17); | `f12-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f12-integracao.md` |

**Limite:** uma quebra equivalente (limpar o aviso antes da guarda do envio em andamento) não é acusada, porque durante a espera o aviso já é nulo (`f12-equivalente.md`).

## F13 — outra falha mostra o aviso de indisponibilidade (frontend) (issue #174, PR #196)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dada falha de rede ou resposta 5xx, então a tela mostra `Serviço indisponível. Tente novamente em instantes.` sem a causa nem os dados do pedido, e o botão volta a ficar livre. Teste `should show the unavailable warning when the request fails (CA13)` (3 casos). A `main` ainda não tinha prazo de espera (F14): sem resposta, o botão ficava bloqueado até o navegador desistir | |
| RED | Tests  3 failed | 17 passed (20) | `f13-red.md` |
| GREEN | Tests  20 passed (20); build e lint com saída 0 | `f13-green.md` |
| Mutação | 4 quebras, 4 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f13-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  20 passed (20); | `f13-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f13-integracao.md` |

**Limite:** qualquer resposta que não seja 200/201 nem 401 vira indisponibilidade, inclusive 400; o 400 não acontece com o formulário validado.

## F14 — sem resposta em 10 segundos a espera termina (frontend) (issue #175, PR #197)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | dado servidor sem resposta, quando passam 10 segundos, então a requisição é cancelada, a tela avisa `Serviço indisponível...` e o botão volta a ficar livre; antes do prazo (9,999 s) a espera continua. Teste `should end the wait and warn when there is no response in time (CA14)`, com a forma da prova decidida antes (relógio simulado e um `fetch` que só termina pelo `AbortSignal`), mais a caracterização `should not cancel a request that answered in time`, provada pela mutação que não desfaz o prazo. Com esta fatia a tela do UC25 está completa; a ligação com a API real ainda não foi conferida | |
| RED | Tests  2 failed | 20 passed (22) | `f14-red.md` |
| GREEN | Tests  22 passed (22); build e lint com saída 0 | `f14-green.md` |
| Mutação | 5 quebras, 5 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `f14-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  22 passed (22); | `f14-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `f14-integracao.md` |

**Limite:** o prazo é de 10 s fixo (P7) e usa o relógio simulado; o comportamento em um navegador real e contra a API real é a etapa 5.

## ADP-2 — CORS para a tela chamar a API (não é fatia) (issue #176, PR #198)

| Etapa | Resultado | Prova |
|---|---|---|
| Antes | a conferência de ligação real, feita só **depois** da última fatia de tela (deveria ter sido logo depois da F08), mostrou que o pré-voo `OPTIONS /auth/login` do navegador recebia 404 e nenhum cabeçalho CORS (`adp2-diagnostico-cors.md`): a tela em `http://localhost:5173` não conseguiria chamar a API. `configurarApp` passa a habilitar CORS para as origens de `CORS_ORIGINS` (padrão `http://localhost:5173`; `.env.example` atualizado) e é usada pelo `main.ts` e pelos testes. A `main` ainda não tinha a conferência ponta a ponta no navegador | |
| RED | Tests  3 failed | 1 passed (4) | `adp2-red.md` |
| GREEN | Tests  138 passed (138); build e lint com saída 0 | `adp2-green.md` |
| Mutação | 5 quebras, 5 acusadas pelo teste; `git diff --exit-code -- src` = 0 depois de cada restauração | `adp2-mutacao.md` |
| Cópia limpa, sem `.env` | build, lint e testes: Tests  138 passed (138);Tests  54 passed (54); | `adp2-copia-limpa.md` |
| Refatoração | sem refatoração | |
| Integração da `main` | verificação em cópia limpa depois do merge | `adp2-integracao.md` |

**Limite:** o CORS não substitui autenticação; só autoriza a origem do navegador. O `.env` local de quem desenvolve não foi alterado (o padrão cobre o Vite em `localhost:5173`).

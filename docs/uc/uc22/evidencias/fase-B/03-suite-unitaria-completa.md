# Evidência 06-suite-unitaria-completa

- **Comando:** `pnpm exec vitest run --reporter=verbose`
- **Data e hora:** 2026-12-01 17:16:34 UTC
- **Commit de base:** `8bcee70cce337377afc6a58f9845f12e89217183` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `mindhub-backend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text

 RUN  v4.1.11 C:/Users/leonardo/Desktop/dsc/Mindhub/mindhub-backend

 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > altera só a descrição e mantém especialidades, id, dono, situação e data 5ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > altera só as especialidades e substitui a lista inteira 0ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > altera descrição e especialidades juntas 0ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > não muda o perfil original (devolve um novo perfil) 0ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > mantém a situação SUSPENSO ao alterar 0ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > aceita o mesmo valor que o perfil já tem 0ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > exige ao menos um atributo a alterar 1ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: descrição vazia 0ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: descrição só com espaços 1ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: descrição acima de 2000 caracteres 0ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: lista de especialidades vazia 0ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: especialidade vazia 0ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: especialidades repetidas ignorando caixa 0ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: mais de 20 especialidades 0ms
 ✓ test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > usa as MESMAS regras e mensagens do cadastro (sem duplicar a validação) 1ms
 ✓ test/unit/oferta/consultar-perfil-especialista.spec.ts > ConsultarPerfilEspecialista (UC22, aplicação, com dublês) > devolve o perfil registrado quando o id existe 4ms
 ✓ test/unit/oferta/consultar-perfil-especialista.spec.ts > ConsultarPerfilEspecialista (UC22, aplicação, com dublês) > sinaliza PerfilNaoEncontrado quando não há perfil com o id 2ms
 ✓ test/unit/oferta/consultar-perfil-especialista.spec.ts > ConsultarPerfilEspecialista (UC22, aplicação, com dublês) > não altera o armazenamento ao consultar 0ms
 ✓ test/unit/oferta/consultar-perfil-especialista.spec.ts > ConsultarPerfilEspecialista (UC22, aplicação, com dublês) > repassa a falha do armazenamento sem convertê-la em "não encontrado" 1ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > nasce ATIVO, com identidade própria e data de criação (D2) 4ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > gera identidades diferentes a cada cadastro 1ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > apara descrição e especialidades 1ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > guarda só a referência do usuário, sem nome nem email (RN-UC02-02) 0ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > não permite trocar situação nem dono por atribuição 1ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > devolve cópias: alterar o retorno não altera o perfil 0ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > recusa descrição vazia 1ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > recusa descrição só espaços 0ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > recusa descrição com 2001 caracteres 0ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > aceita descrição com exatamente 2000 caracteres 1ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > recusa especialidades: nenhuma 0ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > recusa especialidades: 21 itens 0ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > recusa especialidades: item vazio 0ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > recusa especialidades: item com 121 caracteres 0ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > recusa especialidades: repetidas, sem diferenciar maiúsculas (D3) 0ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.cadastrar > aceita 20 especialidades distintas 0ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.reconstituir > restaura identidade e situação sem repetir o cadastro 1ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.reconstituir > recusa situação desconhecida 0ms
 ✓ test/unit/oferta/perfil-especialista.spec.ts > PerfilEspecialista.reconstituir > recusa dados que violam as invariantes 0ms
 ✓ test/unit/oferta/cadastrar-perfil-especialista.spec.ts > CadastrarPerfilEspecialista (aplicação, com dublês) > cadastra o perfil ATIVO de um usuário reconhecido e o registra 6ms
 ✓ test/unit/oferta/cadastrar-perfil-especialista.spec.ts > CadastrarPerfilEspecialista (aplicação, com dublês) > usuário não reconhecido: sinaliza e não aciona o repositório 2ms
 ✓ test/unit/oferta/cadastrar-perfil-especialista.spec.ts > CadastrarPerfilEspecialista (aplicação, com dublês) > perfil já existente: repassa PerfilJaExistente sem segundo registro 1ms
 ✓ test/unit/oferta/cadastrar-perfil-especialista.spec.ts > CadastrarPerfilEspecialista (aplicação, com dublês) > invariante violada: PerfilInvalido e repositório não acionado 1ms
 ✓ test/unit/oferta/cadastrar-perfil-especialista.spec.ts > CadastrarPerfilEspecialista (aplicação, com dublês) > falha técnica de C1 não vira "usuário não reconhecido" 1ms
 ✓ test/unit/oferta/alterar-perfil-especialista.spec.ts > AlterarPerfilEspecialista (UC23, aplicação, com dublês) > altera, grava e devolve o perfil atualizado 4ms
 ✓ test/unit/oferta/alterar-perfil-especialista.spec.ts > AlterarPerfilEspecialista (UC23, aplicação, com dublês) > os atributos não alterados permanecem iguais 2ms
 ✓ test/unit/oferta/alterar-perfil-especialista.spec.ts > AlterarPerfilEspecialista (UC23, aplicação, com dublês) > perfil inexistente: sinaliza PerfilNaoEncontrado e não grava 1ms
 ✓ test/unit/oferta/alterar-perfil-especialista.spec.ts > AlterarPerfilEspecialista (UC23, aplicação, com dublês) > valor inválido: sinaliza PerfilInvalido e uma alteração recusada não grava nada 1ms
 ✓ test/unit/oferta/alterar-perfil-especialista.spec.ts > AlterarPerfilEspecialista (UC23, aplicação, com dublês) > corpo sem nenhum atributo: sinaliza PerfilInvalido e não grava 1ms
 ✓ test/unit/oferta/alterar-perfil-especialista.spec.ts > AlterarPerfilEspecialista (UC23, aplicação, com dublês) > aceita o mesmo valor que o perfil já tem 0ms
 ✓ test/unit/oferta/alterar-perfil-especialista.spec.ts > AlterarPerfilEspecialista (UC23, aplicação, com dublês) > altera perfil SUSPENSO sem mudar a situação (regra candidata, Q1) 0ms
 ✓ test/unit/oferta/alterar-perfil-especialista.spec.ts > AlterarPerfilEspecialista (UC23, aplicação, com dublês) > duas alterações em sequência deixam o valor da última (last write wins, ADR-0001) 0ms
 ✓ test/unit/oferta/alterar-perfil-especialista.spec.ts > AlterarPerfilEspecialista (UC23, aplicação, com dublês) > falha ao gravar: repassa a falha técnica e o perfil armazenado fica como estava 1ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > adiciona e recupera o mesmo perfil pelo usuário 6ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > devolve null para usuário sem perfil 0ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > recusa um segundo perfil do mesmo usuário e mantém o primeiro 1ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > recusa novo perfil quando o existente está SUSPENSO (não contorna RN01) 1ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > com duas inclusões simultâneas, exatamente uma vence 2ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > buscarPorId devolve o mesmo perfil adicionado, com todos os campos 0ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > buscarPorId devolve null para um id sem perfil 0ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > buscarPorId devolve também o perfil SUSPENSO, com a situação preservada 0ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > atualizar grava descrição e especialidades e deixa o resto igual 1ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > atualizar não toca em outro perfil 0ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > atualizar mantém a situação SUSPENSO gravada 0ms
 ✓ test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > atualizar de um perfil que não existe falha com PerfilNaoEncontrado e não cria nada 0ms
 ✓ test/unit/compartilhado/erros-de-banco.spec.ts > classificação de erros do banco > reconhece violação da restrição única pelo código 23505 e pelo nome 2ms
 ✓ test/unit/compartilhado/erros-de-banco.spec.ts > classificação de erros do banco > trata ECONNREFUSED como falha de conexão 1ms
 ✓ test/unit/compartilhado/erros-de-banco.spec.ts > classificação de erros do banco > trata servidor desligando (57P01) como falha de conexão 0ms
 ✓ test/unit/compartilhado/erros-de-banco.spec.ts > classificação de erros do banco > trata classe 08 (08006) como falha de conexão 0ms
 ✓ test/unit/compartilhado/erros-de-banco.spec.ts > classificação de erros do banco > erro de SQL não é falha de conexão e segue igual (vira 500) 0ms
 ✓ test/unit/compartilhado/erros-de-banco.spec.ts > classificação de erros do banco > reconhece a mensagem de conexão encerrada sem código 0ms
 ✓ test/unit/oferta/perfil-especialista.mapper.spec.ts > PerfilEspecialistaMapper > paraOrm copia todos os campos persistidos 4ms
 ✓ test/unit/oferta/perfil-especialista.mapper.spec.ts > PerfilEspecialistaMapper > paraDominio preserva identidade e situação (não volta a ATIVO) 1ms
 ✓ test/unit/oferta/perfil-especialista.mapper.spec.ts > PerfilEspecialistaMapper > ida e volta mantém o perfil igual 0ms
 ✓ test/unit/oferta/perfil-especialista.mapper.spec.ts > PerfilEspecialistaMapper > registro inválido (situação desconhecida) vira RegistroDePerfilCorrompido, não erro do cliente 0ms
 ✓ test/unit/oferta/perfil-especialista.mapper.spec.ts > PerfilEspecialistaMapper > registro inválido (sem especialidades) vira RegistroDePerfilCorrompido, não erro do cliente 0ms
 ✓ test/unit/oferta/perfil-especialista.mapper.spec.ts > PerfilEspecialistaMapper > registro inválido (descrição vazia) vira RegistroDePerfilCorrompido, não erro do cliente 0ms
[Nest] 4040  - 01/12/2026, 14:16:36   ERROR [Armazenamento] Banco indisponível: connect ECONNREFUSED 127.0.0.1:5433 SELECT
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC22 — GET /especialistas/:id > 200 com exatamente os seis campos do perfil existente 147ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC22 — GET /especialistas/:id > 404 com a mensagem de domínio quando o UUID não tem perfil 11ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC22 — GET /especialistas/:id > 400 na fronteira quando o id não é UUID, sem consultar o repositório 12ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC22 — GET /especialistas/:id > devolve o perfil SUSPENSO com situacao "SUSPENSO" 9ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC22 — GET /especialistas/:id > 503 genérico, sem causa nem SQL, quando o armazenamento falha 15ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC22 — GET /especialistas/:id > não altera o armazenamento (a consulta só lê) 10ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 200 com o perfil atualizado e exatamente os seis campos, gravado de fato 22ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > só a descrição: as especialidades continuam iguais 8ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 404 com a mensagem de domínio quando o UUID não tem perfil 9ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 na fronteira quando o id não é UUID, sem gravar 8ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 do domínio para valor inválido (descrição só com espaços) e nada é gravado 8ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 do domínio para valor inválido (descrição acima de 2000 caracteres) e nada é gravado 8ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 do domínio para valor inválido (especialidades repetidas) e nada é gravado 7ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 do domínio para valor inválido (lista de especialidades vazia) e nada é gravado 7ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 na fronteira para atributo não alterável (id) e nada é gravado 8ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 na fronteira para atributo não alterável (usuarioId) e nada é gravado 9ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 na fronteira para atributo não alterável (situacao) e nada é gravado 9ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 na fronteira para atributo não alterável (criadoEm) e nada é gravado 8ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 na fronteira para atributo não alterável (campo desconhecido) e nada é gravado 7ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 na fronteira para tipo errado (descrição que não é texto) 7ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 na fronteira para tipo errado (especialidades que não é lista) 7ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 na fronteira para tipo errado (descrição nula) 7ms
[Nest] 4040  - 01/12/2026, 14:16:36   ERROR [Armazenamento] Banco indisponível: UPDATE perfis_especialista ECONNRESET
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 400 para corpo vazio, com a mensagem do domínio, e nada é gravado 7ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 200 quando o valor enviado é igual ao atual 7ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > altera perfil SUSPENSO e ele continua SUSPENSO 9ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > duas alterações em sequência deixam o valor da última 14ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC23 — PATCH /especialistas/:id > 503 genérico quando a gravação falha, sem expor a causa, e o perfil fica como estava 8ms
 ✓ test/unit/oferta/http-perfis-especialista.spec.ts > Contrato HTTP de /especialistas (sem banco) > UC02 — POST /especialistas (regressão, CA14) > continua respondendo 201 com o perfil ATIVO 8ms

 Test Files  9 passed (9)
      Tests  104 passed (104)
   Start at  14:16:35
   Duration  1.42s (transform 590ms, setup 0ms, import 1.63s, tests 486ms, environment 2ms)
```

## Leitura do resultado

Suíte unitária completa (inclui UC02, UC22 e UC23) em modo detalhado: lista cada teste pelo nome exato. Os testes de integração e e2e **não** rodam aqui (precisam de PostgreSQL).

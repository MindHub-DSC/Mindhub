# Evidência 07-e2e-integracao

- **Comando:** `pnpm exec vitest run --config ./vitest.config.e2e.ts --reporter=verbose`
- **Data e hora:** 2026-12-01 17:21:02 UTC
- **Commit de base:** `8bcee70cce337377afc6a58f9845f12e89217183` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `mindhub-backend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 0

## Saída real

```text

 RUN  v4.1.11 C:/Users/leonardo/Desktop/dsc/Mindhub/mindhub-backend

 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC22 — GET /especialistas/:id > 200 com o mesmo perfil devolvido no cadastro 68ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC22 — GET /especialistas/:id > 404 para UUID sem perfil 5ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC22 — GET /especialistas/:id > 400 para id que não é UUID 4ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC22 — GET /especialistas/:id > devolve o perfil SUSPENSO com a situação gravada 27ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC22 — GET /especialistas/:id > a consulta não altera o registro no banco 29ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > 200, devolve o perfil atualizado e grava no PostgreSQL 28ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > só a descrição: as especialidades do banco continuam iguais 22ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > 404 para UUID sem perfil e nada é criado 5ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > 400 para id que não é UUID 3ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > 400 para descrição só com espaços e uma alteração recusada não grava nada 21ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > 400 para especialidades repetidas e uma alteração recusada não grava nada 22ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > 400 para corpo vazio e uma alteração recusada não grava nada 22ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > 400 para atributo não alterável (situacao) e uma alteração recusada não grava nada 19ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > 400 para atributo não alterável (usuarioId) e uma alteração recusada não grava nada 23ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > altera perfil SUSPENSO sem mudar a situação gravada 25ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > duas alterações em sequência deixam o valor da última (ADR-0001) 29ms
 ✓ test/e2e/perfis-especialista-consulta-alteracao.e2e-spec.ts > UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL) > UC23 — PATCH /especialistas/:id > a resposta de erro não expõe SQL, stack nem detalhes internos 6ms
 ✓ test/e2e/perfis-especialista.e2e-spec.ts > UC02 — Cadastrar Perfil de Especialista (E2E, PostgreSQL) > sucesso: 201 com o perfil ATIVO e o registro gravado no PostgreSQL 86ms
 ✓ test/e2e/perfis-especialista.e2e-spec.ts > UC02 — Cadastrar Perfil de Especialista (E2E, PostgreSQL) > usuário não reconhecido: 422 e nada gravado 9ms
 ✓ test/e2e/perfis-especialista.e2e-spec.ts > UC02 — Cadastrar Perfil de Especialista (E2E, PostgreSQL) > perfil já existente: 409 e o primeiro perfil continua igual 28ms
 ✓ test/e2e/perfis-especialista.e2e-spec.ts > UC02 — Cadastrar Perfil de Especialista (E2E, PostgreSQL) > duas requisições simultâneas: uma 201, outra 409, um único registro 37ms
 ✓ test/e2e/perfis-especialista.e2e-spec.ts > UC02 — Cadastrar Perfil de Especialista (E2E, PostgreSQL) > especialidades repetidas (D3): 400 do domínio e nada gravado 16ms
 ✓ test/e2e/perfis-especialista.e2e-spec.ts > UC02 — Cadastrar Perfil de Especialista (E2E, PostgreSQL) > formato inválido — campo não previsto (situacao): 400 na fronteira e nada gravado 14ms
 ✓ test/e2e/perfis-especialista.e2e-spec.ts > UC02 — Cadastrar Perfil de Especialista (E2E, PostgreSQL) > formato inválido — usuarioId fora do formato UUID: 400 na fronteira e nada gravado 12ms
 ✓ test/e2e/perfis-especialista.e2e-spec.ts > UC02 — Cadastrar Perfil de Especialista (E2E, PostgreSQL) > formato inválido — especialidades que não são lista: 400 na fronteira e nada gravado 13ms
 ✓ test/e2e/perfis-especialista.e2e-spec.ts > UC02 — Cadastrar Perfil de Especialista (E2E, PostgreSQL) > a resposta de erro não expõe SQL, stack nem detalhes internos 23ms
 ✓ test/e2e/usuarios.e2e-spec.ts > UC01 — Cadastrar usuário (E2E, PostgreSQL) > cadastra com nome e email normalizados, grava e retorna um ID 68ms
 ✓ test/e2e/usuarios.e2e-spec.ts > UC01 — Cadastrar usuário (E2E, PostgreSQL) > impede repetir o email de um usuário já cadastrado (409) 27ms
 ✓ test/e2e/usuarios.e2e-spec.ts > UC01 — Cadastrar usuário (E2E, PostgreSQL) > recusa dados inválidos: {"nome":" ","email":"ana@example.com"} 4ms
 ✓ test/e2e/usuarios.e2e-spec.ts > UC01 — Cadastrar usuário (E2E, PostgreSQL) > recusa dados inválidos: {"nome":"Ana","email":"invalido"} 4ms
 ✓ test/e2e/usuarios.e2e-spec.ts > UC01 — Cadastrar usuário (E2E, PostgreSQL) > recusa dados inválidos: {"nome":"Ana","email":"ana@example.com","papel":"ADMINISTRADOR"} 3ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > adiciona e recupera o mesmo perfil pelo usuário 35ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > devolve null para usuário sem perfil 5ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > recusa um segundo perfil do mesmo usuário e mantém o primeiro 12ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > recusa novo perfil quando o existente está SUSPENSO (não contorna RN01) 10ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > com duas inclusões simultâneas, exatamente uma vence 35ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > buscarPorId devolve o mesmo perfil adicionado, com todos os campos 8ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > buscarPorId devolve null para um id sem perfil 1ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > buscarPorId devolve também o perfil SUSPENSO, com a situação preservada 7ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > atualizar grava descrição e especialidades e deixa o resto igual 11ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > atualizar não toca em outro perfil 11ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > atualizar mantém a situação SUSPENSO gravada 8ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > atualizar de um perfil que não existe falha com PerfilNaoEncontrado e não cria nada 4ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > registro que o banco aceita mas o domínio não (sem especialidades) não vira perfil 6ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > atualizar grava só descrição e especialidades: não sobrescreve uma situação alterada por fora (ADR-0001) 10ms
 ✓ test/integracao/perfis-especialista.typeorm.spec.ts > Contrato PerfisEspecialistaRepositorio — TypeORM/PostgreSQL > o banco recusa situação fora do CHECK, mesmo sem passar pelo domínio 5ms
 ✓ test/integracao/usuarios.typeorm.spec.ts > Usuários (C1) — TypeORM/PostgreSQL > ReconhecerUsuario lê o banco: true para cadastrado, false para inexistente 23ms
 ✓ test/integracao/usuarios.typeorm.spec.ts > Usuários (C1) — TypeORM/PostgreSQL > email repetido vira EmailJaCadastrado pela restrição única 11ms

 Test Files  5 passed (5)
      Tests  48 passed (48)
   Start at  14:21:02
   Duration  5.68s (transform 288ms, setup 340ms, import 2.44s, tests 1.74s, environment 0ms)
```

## Leitura do resultado

Integração (contrato do repositório contra TypeORM/PostgreSQL) e e2e de UC02, UC22 e UC23 contra o banco de testes mindhub_test, em modo detalhado (nomes exatos). Banco: container mindhub-postgres-1 (senha do usuário ajustada pelo estudante via ALTER USER).

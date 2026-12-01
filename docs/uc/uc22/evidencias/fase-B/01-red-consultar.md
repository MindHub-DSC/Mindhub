# Evidência 01-red-consultar

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:12:47 UTC
- **Commit de base:** `8bcee70cce337377afc6a58f9845f12e89217183` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `mindhub-backend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 1

## Saída real

```text
$ vitest run

 RUN  v4.1.11 C:/Users/leonardo/Desktop/dsc/Mindhub/mindhub-backend

 ❯ test/unit/oferta/consultar-perfil-especialista.spec.ts (0 test)
 ❯ test/unit/oferta/contrato-em-memoria.spec.ts (8 tests | 3 failed) 17ms
     × buscarPorId devolve o mesmo perfil adicionado, com todos os campos 5ms
     × buscarPorId devolve null para um id sem perfil 1ms
     × buscarPorId devolve também o perfil SUSPENSO, com a situação preservada 0ms
 ❯ test/unit/oferta/http-perfis-especialista.spec.ts (0 test)

⎯⎯⎯⎯⎯⎯ Failed Suites 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/oferta/consultar-perfil-especialista.spec.ts [ test/unit/oferta/consultar-perfil-especialista.spec.ts ]
Error: Cannot find module '../../../src/oferta/aplicacao/consultar-perfil-especialista.js' imported from C:/Users/leonardo/Desktop/dsc/Mindhub/mindhub-backend/test/unit/oferta/consultar-perfil-especialista.spec.ts
 ❯ test/unit/oferta/consultar-perfil-especialista.spec.ts:2:1
      1| import { randomUUID } from 'node:crypto';
      2| import { ConsultarPerfilEspecialista } from '../../../src/oferta/aplic…
       | ^
      3| import { ArmazenamentoIndisponivel } from '../../../src/compartilhado/…
      4| import { PerfilNaoEncontrado } from '../../../src/oferta/dominio/erros…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  test/unit/oferta/http-perfis-especialista.spec.ts [ test/unit/oferta/http-perfis-especialista.spec.ts ]
Error: Cannot find module '../../src/oferta/aplicacao/consultar-perfil-especialista.js' imported from C:/Users/leonardo/Desktop/dsc/Mindhub/mindhub-backend/test/support/app-http-sem-banco.ts
 ❯ test/support/app-http-sem-banco.ts:8:1
      6| import { ArmazenamentoIndisponivelFilter } from '../../src/compartilha…
      7| import { CadastrarPerfilEspecialista } from '../../src/oferta/aplicaca…
      8| import { ConsultarPerfilEspecialista } from '../../src/oferta/aplicaca…
       | ^
      9| import type { PerfisEspecialistaRepositorio } from '../../src/oferta/d…
     10| import { PerfisEspecialistaController } from '../../src/oferta/http/pe…
 ❯ test/unit/oferta/http-perfis-especialista.spec.ts:8:1

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯


⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > buscarPorId devolve o mesmo perfil adicionado, com todos os campos
TypeError: repositorio.buscarPorId is not a function
 ❯ test/support/contrato-perfis-especialista.ts:110:36
    108|     await repositorio.adicionar(perfil);
    109|
    110|     const lido = await repositorio.buscarPorId(perfil.id);
       |                                    ^
    111|
    112|     expect(lido).not.toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > buscarPorId devolve null para um id sem perfil
TypeError: obterRepositorio(...).buscarPorId is not a function
 ❯ test/support/contrato-perfis-especialista.ts:122:37
    120|
    121|   it('buscarPorId devolve null para um id sem perfil', async () => {
    122|     expect(await obterRepositorio().buscarPorId(randomUUID())).toBeNul…
       |                                     ^
    123|   });
    124|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > buscarPorId devolve também o perfil SUSPENSO, com a situação preservada
TypeError: repositorio.buscarPorId is not a function
 ❯ test/support/contrato-perfis-especialista.ts:137:31
    135|     await repositorio.adicionar(suspenso);
    136|
    137|     expect((await repositorio.buscarPorId(suspenso.id))?.situacao).toB…
       |                               ^
    138|       'SUSPENSO',
    139|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  3 failed | 4 passed (7)
      Tests  3 failed | 41 passed (44)
   Start at  14:12:48
   Duration  871ms (transform 484ms, setup 0ms, import 790ms, tests 55ms, environment 2ms)

[ELIFECYCLE] Test failed. See above for more details.
```

## Leitura do resultado

RED esperado: as suítes novas falham porque `buscarPorId`, o caso de uso `ConsultarPerfilEspecialista`, `PerfilNaoEncontrado` e a rota GET ainda não existem. A falha é pelo motivo certo (ausência de implementação), não por erro do teste.

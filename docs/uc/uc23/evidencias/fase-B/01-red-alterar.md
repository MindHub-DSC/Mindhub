# Evidência 01-red-alterar

- **Comando:** `pnpm test`
- **Data e hora:** 2026-12-01 17:14:55 UTC
- **Commit de base:** `8bcee70cce337377afc6a58f9845f12e89217183` (working tree com as alterações da unidade)
- **Diretório/ambiente:** `mindhub-backend/`, Node v24.19.0, pnpm 12.9.1, Windows 11
- **Código de saída:** 1

## Saída real

```text
$ vitest run

 RUN  v4.1.11 C:/Users/leonardo/Desktop/dsc/Mindhub/mindhub-backend

 ❯ test/unit/oferta/alterar-perfil-especialista.spec.ts (0 test)
 ❯ test/unit/oferta/contrato-em-memoria.spec.ts (12 tests | 4 failed) 20ms
     × atualizar grava descrição e especialidades e deixa o resto igual 4ms
     × atualizar não toca em outro perfil 1ms
     × atualizar mantém a situação SUSPENSO gravada 1ms
     × atualizar de um perfil que não existe falha com PerfilNaoEncontrado e não cria nada 1ms
 ❯ test/unit/oferta/perfil-especialista-alterar.spec.ts (15 tests | 15 failed) 30ms
     × altera só a descrição e mantém especialidades, id, dono, situação e data 7ms
     × altera só as especialidades e substitui a lista inteira 1ms
     × altera descrição e especialidades juntas 1ms
     × não muda o perfil original (devolve um novo perfil) 1ms
     × mantém a situação SUSPENSO ao alterar 1ms
     × aceita o mesmo valor que o perfil já tem 0ms
     × exige ao menos um atributo a alterar 8ms
     × recusa valor inválido: descrição vazia 1ms
     × recusa valor inválido: descrição só com espaços 1ms
     × recusa valor inválido: descrição acima de 2000 caracteres 1ms
     × recusa valor inválido: lista de especialidades vazia 1ms
     × recusa valor inválido: especialidade vazia 1ms
     × recusa valor inválido: especialidades repetidas ignorando caixa 1ms
     × recusa valor inválido: mais de 20 especialidades 1ms
     × usa as MESMAS regras e mensagens do cadastro (sem duplicar a validação) 5ms
 ❯ test/unit/oferta/http-perfis-especialista.spec.ts (0 test)

⎯⎯⎯⎯⎯⎯ Failed Suites 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/oferta/alterar-perfil-especialista.spec.ts [ test/unit/oferta/alterar-perfil-especialista.spec.ts ]
Error: Cannot find module '../../../src/oferta/aplicacao/alterar-perfil-especialista.js' imported from C:/Users/leonardo/Desktop/dsc/Mindhub/mindhub-backend/test/unit/oferta/alterar-perfil-especialista.spec.ts
 ❯ test/unit/oferta/alterar-perfil-especialista.spec.ts:3:1
      1| import { randomUUID } from 'node:crypto';
      2| import { ArmazenamentoIndisponivel } from '../../../src/compartilhado/…
      3| import { AlterarPerfilEspecialista } from '../../../src/oferta/aplicac…
       | ^
      4| import {
      5|   PerfilInvalido,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/21]⎯

 FAIL  test/unit/oferta/http-perfis-especialista.spec.ts [ test/unit/oferta/http-perfis-especialista.spec.ts ]
Error: Cannot find module '../../src/oferta/aplicacao/alterar-perfil-especialista.js' imported from C:/Users/leonardo/Desktop/dsc/Mindhub/mindhub-backend/test/support/app-http-sem-banco.ts
 ❯ test/support/app-http-sem-banco.ts:7:1
      5| import type { App } from 'supertest/types.js';
      6| import { ArmazenamentoIndisponivelFilter } from '../../src/compartilha…
      7| import { AlterarPerfilEspecialista } from '../../src/oferta/aplicacao/…
       | ^
      8| import { CadastrarPerfilEspecialista } from '../../src/oferta/aplicaca…
      9| import { ConsultarPerfilEspecialista } from '../../src/oferta/aplicaca…
 ❯ test/unit/oferta/http-perfis-especialista.spec.ts:8:1

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/21]⎯


⎯⎯⎯⎯⎯⎯ Failed Tests 19 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > atualizar grava descrição e especialidades e deixa o resto igual
TypeError: perfil.alterar is not a function
 ❯ test/support/contrato-perfis-especialista.ts:151:14
    149|
    150|     await repositorio.atualizar(
    151|       perfil.alterar({ descricao: 'Nova', especialidades: ['Gestão'] }…
       |              ^
    152|     );
    153|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/21]⎯

 FAIL  test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > atualizar não toca em outro perfil
TypeError: alvo.alterar is not a function
 ❯ test/support/contrato-perfis-especialista.ts:170:38
    168|     await repositorio.adicionar(outro);
    169|
    170|     await repositorio.atualizar(alvo.alterar({ descricao: 'Alvo altera…
       |                                      ^
    171|
    172|     expect((await repositorio.buscarPorId(outro.id))?.descricao).toBe(…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/21]⎯

 FAIL  test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > atualizar mantém a situação SUSPENSO gravada
TypeError: suspenso.alterar is not a function
 ❯ test/support/contrato-perfis-especialista.ts:187:42
    185|     await repositorio.adicionar(suspenso);
    186|
    187|     await repositorio.atualizar(suspenso.alterar({ descricao: 'Editado…
       |                                          ^
    188|
    189|     const lido = await repositorio.buscarPorId(suspenso.id);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/21]⎯

 FAIL  test/unit/oferta/contrato-em-memoria.spec.ts > Contrato PerfisEspecialistaRepositorio — em memória > atualizar de um perfil que não existe falha com PerfilNaoEncontrado e não cria nada
TypeError: fantasma.alterar is not a function
 ❯ test/support/contrato-perfis-especialista.ts:199:38
    197|
    198|     await expect(
    199|       repositorio.atualizar(fantasma.alterar({ descricao: 'Nova' })),
       |                                      ^
    200|     ).rejects.toBeInstanceOf(PerfilNaoEncontrado);
    201|     expect(await repositorio.buscarPorId(fantasma.id)).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/21]⎯

 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > altera só a descrição e mantém especialidades, id, dono, situação e data
TypeError: original.alterar is not a function
 ❯ test/unit/oferta/perfil-especialista-alterar.spec.ts:40:31
     38|     const original = perfilBase();
     39|
     40|     const alterado = original.alterar({ descricao: '  Nova descrição  …
       |                               ^
     41|
     42|     expect(alterado.descricao).toBe('Nova descrição');

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/21]⎯

 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > altera só as especialidades e substitui a lista inteira
TypeError: perfilBase(...).alterar is not a function
 ❯ test/unit/oferta/perfil-especialista-alterar.spec.ts:51:35
     49|
     50|   it('altera só as especialidades e substitui a lista inteira', () => {
     51|     const alterado = perfilBase().alterar({
       |                                   ^
     52|       especialidades: [' Mentoria ', 'Carreira'],
     53|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/21]⎯

 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > altera descrição e especialidades juntas
TypeError: perfilBase(...).alterar is not a function
 ❯ test/unit/oferta/perfil-especialista-alterar.spec.ts:60:35
     58|
     59|   it('altera descrição e especialidades juntas', () => {
     60|     const alterado = perfilBase().alterar({
       |                                   ^
     61|       descricao: 'Outra',
     62|       especialidades: ['Gestão'],

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/21]⎯

 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > não muda o perfil original (devolve um novo perfil)
TypeError: original.alterar is not a function
 ❯ test/unit/oferta/perfil-especialista-alterar.spec.ts:72:14
     70|     const original = perfilBase();
     71|
     72|     original.alterar({ descricao: 'Outra', especialidades: ['Gestão'] …
       |              ^
     73|
     74|     expect(original.descricao).toBe('Consultora de produto');

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/21]⎯

 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > mantém a situação SUSPENSO ao alterar
TypeError: perfilBase(...).alterar is not a function
 ❯ test/unit/oferta/perfil-especialista-alterar.spec.ts:79:45
     77|
     78|   it('mantém a situação SUSPENSO ao alterar', () => {
     79|     const alterado = perfilBase('SUSPENSO').alterar({ descricao: 'Outr…
       |                                             ^
     80|
     81|     expect(alterado.situacao).toBe('SUSPENSO');

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/21]⎯

 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > aceita o mesmo valor que o perfil já tem
TypeError: perfilBase(...).alterar is not a function
 ❯ test/unit/oferta/perfil-especialista-alterar.spec.ts:85:35
     83|
     84|   it('aceita o mesmo valor que o perfil já tem', () => {
     85|     const alterado = perfilBase().alterar({
       |                                   ^
     86|       descricao: 'Consultora de produto',
     87|       especialidades: ['Discovery', 'Métricas'],

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/21]⎯

 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > exige ao menos um atributo a alterar
AssertionError: expected a thrown error to be PerfilInvalido: Informe ao menos um atrib… { motivo: '…' }

- Expected
+ Received

- PerfilInvalido {
-   "message": "Informe ao menos um atributo a alterar.",
-   "motivo": "Informe ao menos um atributo a alterar.",
-   "name": "PerfilInvalido",
+ TypeError {
+   "message": "perfilBase(...).alterar is not a function",
  }

 ❯ test/unit/oferta/perfil-especialista-alterar.spec.ts:95:44
     93|
     94|   it('exige ao menos um atributo a alterar', () => {
     95|     expect(() => perfilBase().alterar({})).toThrowError(
       |                                            ^
     96|       new PerfilInvalido('Informe ao menos um atributo a alterar.'),
     97|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/21]⎯

 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: descrição vazia
 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: descrição só com espaços
 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: descrição acima de 2000 caracteres
 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: lista de especialidades vazia
 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: especialidade vazia
 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: especialidades repetidas ignorando caixa
 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > recusa valor inválido: mais de 20 especialidades
AssertionError: expected error to be instance of PerfilInvalido

- Expected:
[Function PerfilInvalido]

+ Received:
TypeError {
  "message": "perfilBase(...).alterar is not a function",
}

 ❯ test/unit/oferta/perfil-especialista-alterar.spec.ts:115:51
    113|     ],
    114|   ])('recusa valor inválido: %s', (_caso, alteracao) => {
    115|     expect(() => perfilBase().alterar(alteracao)).toThrow(PerfilInvali…
       |                                                   ^
    116|   });
    117|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/21]⎯

 FAIL  test/unit/oferta/perfil-especialista-alterar.spec.ts > PerfilEspecialista.alterar (UC23, domínio) > usa as MESMAS regras e mensagens do cadastro (sem duplicar a validação)
AssertionError: expected [Function] to throw error including 'A descrição deve ter de 1 a 2000 cara…' but got 'perfilBase(...).alterar is not a func…'

Expected: "A descrição deve ter de 1 a 2000 caracteres."
Received: "perfilBase(...).alterar is not a function"

 ❯ test/unit/oferta/perfil-especialista-alterar.spec.ts:121:62
    119|     const repetidas = ['Discovery', 'discovery'];
    120|
    121|     expect(() => perfilBase().alterar({ descricao: '   ' })).toThrowEr…
       |                                                              ^
    122|       mensagemDoCadastro('   ', ['Discovery']),
    123|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/21]⎯


 Test Files  4 failed | 5 passed (9)
      Tests  19 failed | 48 passed (67)
   Start at  14:14:55
   Duration  1.05s (transform 591ms, setup 0ms, import 942ms, tests 99ms, environment 1ms)

[ELIFECYCLE] Test failed. See above for more details.
```

## Leitura do resultado

RED esperado: as suítes novas falham porque `PerfilEspecialista.alterar`, `Repositorio.atualizar`, o caso de uso `AlterarPerfilEspecialista` e a rota PATCH ainda não existem; a falha é pelo motivo certo (ausência de implementação).

import { StandardSchemaValidationPipe } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import type { App } from 'supertest/types.js';
import { ArmazenamentoIndisponivelFilter } from '../../src/compartilhado/http/armazenamento-indisponivel.filter.js';
import { AlterarPerfilEspecialista } from '../../src/oferta/aplicacao/alterar-perfil-especialista.js';
import { CadastrarPerfilEspecialista } from '../../src/oferta/aplicacao/cadastrar-perfil-especialista.js';
import { ConsultarPerfilEspecialista } from '../../src/oferta/aplicacao/consultar-perfil-especialista.js';
import type { PerfisEspecialistaRepositorio } from '../../src/oferta/dominio/perfis-especialista.repositorio.js';
import { PerfisEspecialistaController } from '../../src/oferta/http/perfis-especialista.controller.js';

/**
 * Sobe a fronteira HTTP real de C2 (controller, pipe de schema e filtros)
 * com o repositório em memória, SEM banco e sem Docker. Prova o contrato
 * HTTP (status e corpo); a prova com PostgreSQL fica nos testes e2e.
 */
export async function iniciarAppHttpSemBanco(
  perfis: PerfisEspecialistaRepositorio,
): Promise<INestApplication<App>> {
  const modulo = await Test.createTestingModule({
    controllers: [PerfisEspecialistaController],
    providers: [
      {
        provide: CadastrarPerfilEspecialista,
        useValue: new CadastrarPerfilEspecialista(
          { reconhecer: () => Promise.resolve(true) },
          perfis,
        ),
      },
      {
        provide: ConsultarPerfilEspecialista,
        useValue: new ConsultarPerfilEspecialista(perfis),
      },
      {
        provide: AlterarPerfilEspecialista,
        useValue: new AlterarPerfilEspecialista(perfis),
      },
      { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
      { provide: APP_FILTER, useClass: ArmazenamentoIndisponivelFilter },
    ],
  }).compile();
  const app = modulo.createNestApplication<INestApplication<App>>();
  await app.init();
  return app;
}

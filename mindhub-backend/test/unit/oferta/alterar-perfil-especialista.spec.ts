import { randomUUID } from 'node:crypto';
import { ArmazenamentoIndisponivel } from '../../../src/compartilhado/infra/erros-de-banco.js';
import { AlterarPerfilEspecialista } from '../../../src/oferta/aplicacao/alterar-perfil-especialista.js';
import {
  PerfilInvalido,
  PerfilNaoEncontrado,
} from '../../../src/oferta/dominio/erros.js';
import { PerfilEspecialista } from '../../../src/oferta/dominio/perfil-especialista.js';
import type { PerfisEspecialistaRepositorio } from '../../../src/oferta/dominio/perfis-especialista.repositorio.js';
import { PerfisEspecialistaEmMemoria } from '../../support/perfis-especialista.em-memoria.js';

const agora = new Date('2026-11-10T17:00:00.000Z');

describe('AlterarPerfilEspecialista (UC23, aplicação, com dublês)', () => {
  let perfis: PerfisEspecialistaEmMemoria;

  beforeEach(() => {
    perfis = new PerfisEspecialistaEmMemoria();
  });

  async function perfilRegistrado(situacao = 'ATIVO') {
    const perfil = PerfilEspecialista.reconstituir({
      id: randomUUID(),
      usuarioId: randomUUID(),
      descricao: 'Consultora de produto',
      especialidades: ['Discovery', 'Métricas'],
      situacao,
      criadoEm: agora,
    });
    await perfis.adicionar(perfil);
    return perfil;
  }

  it('altera, grava e devolve o perfil atualizado', async () => {
    const perfil = await perfilRegistrado();

    const alterado = await new AlterarPerfilEspecialista(perfis).executar({
      id: perfil.id,
      descricao: 'Nova descrição',
    });

    expect(alterado.descricao).toBe('Nova descrição');
    expect((await perfis.buscarPorId(perfil.id))?.descricao).toBe(
      'Nova descrição',
    );
  });

  it('os atributos não alterados permanecem iguais', async () => {
    const perfil = await perfilRegistrado();

    await new AlterarPerfilEspecialista(perfis).executar({
      id: perfil.id,
      descricao: 'Nova descrição',
    });

    const lido = await perfis.buscarPorId(perfil.id);
    expect(lido?.especialidades).toEqual(['Discovery', 'Métricas']);
    expect(lido?.usuarioId).toBe(perfil.usuarioId);
    expect(lido?.situacao).toBe('ATIVO');
    expect(lido?.criadoEm.toISOString()).toBe(agora.toISOString());
  });

  it('perfil inexistente: sinaliza PerfilNaoEncontrado e não grava', async () => {
    await expect(
      new AlterarPerfilEspecialista(perfis).executar({
        id: randomUUID(),
        descricao: 'Qualquer',
      }),
    ).rejects.toBeInstanceOf(PerfilNaoEncontrado);
    expect(perfis.chamadasDeAtualizar).toBe(0);
  });

  it('valor inválido: sinaliza PerfilInvalido e uma alteração recusada não grava nada', async () => {
    const perfil = await perfilRegistrado();

    await expect(
      new AlterarPerfilEspecialista(perfis).executar({
        id: perfil.id,
        descricao: '   ',
        especialidades: ['Gestão'],
      }),
    ).rejects.toBeInstanceOf(PerfilInvalido);

    expect(perfis.chamadasDeAtualizar).toBe(0);
    const lido = await perfis.buscarPorId(perfil.id);
    expect(lido?.descricao).toBe('Consultora de produto');
    expect(lido?.especialidades).toEqual(['Discovery', 'Métricas']);
  });

  it('corpo sem nenhum atributo: sinaliza PerfilInvalido e não grava', async () => {
    const perfil = await perfilRegistrado();

    await expect(
      new AlterarPerfilEspecialista(perfis).executar({ id: perfil.id }),
    ).rejects.toBeInstanceOf(PerfilInvalido);
    expect(perfis.chamadasDeAtualizar).toBe(0);
  });

  it('aceita o mesmo valor que o perfil já tem', async () => {
    const perfil = await perfilRegistrado();

    const alterado = await new AlterarPerfilEspecialista(perfis).executar({
      id: perfil.id,
      descricao: 'Consultora de produto',
    });

    expect(alterado.descricao).toBe('Consultora de produto');
  });

  it('altera perfil SUSPENSO sem mudar a situação (regra candidata, Q1)', async () => {
    const perfil = await perfilRegistrado('SUSPENSO');

    const alterado = await new AlterarPerfilEspecialista(perfis).executar({
      id: perfil.id,
      descricao: 'Nova descrição',
    });

    expect(alterado.situacao).toBe('SUSPENSO');
    expect((await perfis.buscarPorId(perfil.id))?.situacao).toBe('SUSPENSO');
  });

  it('duas alterações em sequência deixam o valor da última (last write wins, ADR-0001)', async () => {
    const perfil = await perfilRegistrado();
    const servico = new AlterarPerfilEspecialista(perfis);

    await servico.executar({ id: perfil.id, descricao: 'Primeira' });
    await servico.executar({ id: perfil.id, descricao: 'Segunda' });

    expect((await perfis.buscarPorId(perfil.id))?.descricao).toBe('Segunda');
  });

  it('falha ao gravar: repassa a falha técnica e o perfil armazenado fica como estava', async () => {
    const perfil = await perfilRegistrado();
    const quebrado: PerfisEspecialistaRepositorio = {
      adicionar: (p) => perfis.adicionar(p),
      buscarPorUsuario: (u) => perfis.buscarPorUsuario(u),
      buscarPorId: (id) => perfis.buscarPorId(id),
      atualizar: () => Promise.reject(new ArmazenamentoIndisponivel()),
    };

    await expect(
      new AlterarPerfilEspecialista(quebrado).executar({
        id: perfil.id,
        descricao: 'Nova descrição',
      }),
    ).rejects.toBeInstanceOf(ArmazenamentoIndisponivel);

    const lido = await perfis.buscarPorId(perfil.id);
    expect(lido?.descricao).toBe('Consultora de produto');
  });
});

import { randomUUID } from 'node:crypto';
import { ConsultarPerfilEspecialista } from '../../../src/oferta/aplicacao/consultar-perfil-especialista.js';
import { ArmazenamentoIndisponivel } from '../../../src/compartilhado/infra/erros-de-banco.js';
import { PerfilNaoEncontrado } from '../../../src/oferta/dominio/erros.js';
import { PerfilEspecialista } from '../../../src/oferta/dominio/perfil-especialista.js';
import type { PerfisEspecialistaRepositorio } from '../../../src/oferta/dominio/perfis-especialista.repositorio.js';
import { PerfisEspecialistaEmMemoria } from '../../support/perfis-especialista.em-memoria.js';

const agora = new Date('2026-11-10T17:00:00.000Z');

describe('ConsultarPerfilEspecialista (UC22, aplicação, com dublês)', () => {
  let perfis: PerfisEspecialistaEmMemoria;

  beforeEach(() => {
    perfis = new PerfisEspecialistaEmMemoria();
  });

  async function perfilRegistrado(): Promise<PerfilEspecialista> {
    const perfil = PerfilEspecialista.cadastrar({
      usuarioId: randomUUID(),
      descricao: 'Consultora de produto',
      especialidades: ['Discovery'],
      agora,
    });
    await perfis.adicionar(perfil);
    return perfil;
  }

  it('devolve o perfil registrado quando o id existe', async () => {
    const perfil = await perfilRegistrado();

    const lido = await new ConsultarPerfilEspecialista(perfis).executar(
      perfil.id,
    );

    expect(lido.id).toBe(perfil.id);
    expect(lido.descricao).toBe('Consultora de produto');
  });

  it('sinaliza PerfilNaoEncontrado quando não há perfil com o id', async () => {
    await expect(
      new ConsultarPerfilEspecialista(perfis).executar(randomUUID()),
    ).rejects.toBeInstanceOf(PerfilNaoEncontrado);
  });

  it('não altera o armazenamento ao consultar', async () => {
    const perfil = await perfilRegistrado();
    const antes = perfis.chamadasDeAdicionar;

    await new ConsultarPerfilEspecialista(perfis).executar(perfil.id);

    expect(perfis.chamadasDeAdicionar).toBe(antes);
    expect(perfis.chamadasDeAtualizar).toBe(0);
  });

  it('repassa a falha do armazenamento sem convertê-la em "não encontrado"', async () => {
    const quebrado = {
      buscarPorId: () => Promise.reject(new ArmazenamentoIndisponivel()),
    } as unknown as PerfisEspecialistaRepositorio;

    await expect(
      new ConsultarPerfilEspecialista(quebrado).executar(randomUUID()),
    ).rejects.toBeInstanceOf(ArmazenamentoIndisponivel);
  });
});

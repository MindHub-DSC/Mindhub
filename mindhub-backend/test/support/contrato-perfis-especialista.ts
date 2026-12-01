import { randomUUID } from 'node:crypto';
import {
  PerfilJaExistente,
  PerfilNaoEncontrado,
} from '../../src/oferta/dominio/erros.js';
import { PerfilEspecialista } from '../../src/oferta/dominio/perfil-especialista.js';
import type { PerfisEspecialistaRepositorio } from '../../src/oferta/dominio/perfis-especialista.repositorio.js';

/**
 * Suíte de contrato da porta PerfisEspecialistaRepositorio.
 * A mesma suíte roda contra a implementação em memória (unit) e contra a
 * TypeORM/PostgreSQL (integração): as duas precisam se comportar igual.
 *
 * novoUsuarioId() devolve um id novo e o registra para limpeza, quando houver.
 */
export function verificarContratoDePerfis(
  obterRepositorio: () => PerfisEspecialistaRepositorio,
  novoUsuarioId: () => string = () => randomUUID(),
): void {
  const agora = new Date('2026-11-10T17:00:00.000Z');

  function novoPerfil(usuarioId: string, descricao = 'Consultora de produto') {
    return PerfilEspecialista.cadastrar({
      usuarioId,
      descricao,
      especialidades: ['Discovery', 'Métricas'],
      agora,
    });
  }

  it('adiciona e recupera o mesmo perfil pelo usuário', async () => {
    const repositorio = obterRepositorio();
    const perfil = novoPerfil(novoUsuarioId());

    await repositorio.adicionar(perfil);
    const lido = await repositorio.buscarPorUsuario(perfil.usuarioId);

    expect(lido).not.toBeNull();
    expect(lido?.id).toBe(perfil.id);
    expect(lido?.usuarioId).toBe(perfil.usuarioId);
    expect(lido?.descricao).toBe('Consultora de produto');
    expect(lido?.especialidades).toEqual(['Discovery', 'Métricas']);
    expect(lido?.situacao).toBe('ATIVO');
    expect(lido?.criadoEm.toISOString()).toBe(agora.toISOString());
  });

  it('devolve null para usuário sem perfil', async () => {
    expect(
      await obterRepositorio().buscarPorUsuario(novoUsuarioId()),
    ).toBeNull();
  });

  it('recusa um segundo perfil do mesmo usuário e mantém o primeiro', async () => {
    const repositorio = obterRepositorio();
    const usuarioId = novoUsuarioId();
    const primeiro = novoPerfil(usuarioId, 'Primeira descrição');
    await repositorio.adicionar(primeiro);

    await expect(
      repositorio.adicionar(novoPerfil(usuarioId, 'Segunda descrição')),
    ).rejects.toBeInstanceOf(PerfilJaExistente);

    const lido = await repositorio.buscarPorUsuario(usuarioId);
    expect(lido?.id).toBe(primeiro.id);
    expect(lido?.descricao).toBe('Primeira descrição');
  });

  it('recusa novo perfil quando o existente está SUSPENSO (não contorna RN01)', async () => {
    const repositorio = obterRepositorio();
    const usuarioId = novoUsuarioId();
    // "suspender" ainda não existe (UC18); o estado é restaurado como viria do banco.
    const suspenso = PerfilEspecialista.reconstituir({
      id: randomUUID(),
      usuarioId,
      descricao: 'Perfil suspenso',
      especialidades: ['Mentoria'],
      situacao: 'SUSPENSO',
      criadoEm: agora,
    });
    await repositorio.adicionar(suspenso);

    await expect(
      repositorio.adicionar(novoPerfil(usuarioId)),
    ).rejects.toBeInstanceOf(PerfilJaExistente);
    expect((await repositorio.buscarPorUsuario(usuarioId))?.situacao).toBe(
      'SUSPENSO',
    );
  });

  it('com duas inclusões simultâneas, exatamente uma vence', async () => {
    const repositorio = obterRepositorio();
    const usuarioId = novoUsuarioId();

    const resultados = await Promise.allSettled([
      repositorio.adicionar(novoPerfil(usuarioId, 'A')),
      repositorio.adicionar(novoPerfil(usuarioId, 'B')),
    ]);

    const sucessos = resultados.filter((r) => r.status === 'fulfilled');
    const falhas = resultados.filter((r) => r.status === 'rejected');
    expect(sucessos).toHaveLength(1);
    expect(falhas).toHaveLength(1);
    expect((falhas[0] as PromiseRejectedResult).reason).toBeInstanceOf(
      PerfilJaExistente,
    );
  });

  it('buscarPorId devolve o mesmo perfil adicionado, com todos os campos', async () => {
    const repositorio = obterRepositorio();
    const perfil = novoPerfil(novoUsuarioId());
    await repositorio.adicionar(perfil);

    const lido = await repositorio.buscarPorId(perfil.id);

    expect(lido).not.toBeNull();
    expect(lido?.id).toBe(perfil.id);
    expect(lido?.usuarioId).toBe(perfil.usuarioId);
    expect(lido?.descricao).toBe('Consultora de produto');
    expect(lido?.especialidades).toEqual(['Discovery', 'Métricas']);
    expect(lido?.situacao).toBe('ATIVO');
    expect(lido?.criadoEm.toISOString()).toBe(agora.toISOString());
  });

  it('buscarPorId devolve null para um id sem perfil', async () => {
    expect(await obterRepositorio().buscarPorId(randomUUID())).toBeNull();
  });

  it('buscarPorId devolve também o perfil SUSPENSO, com a situação preservada', async () => {
    const repositorio = obterRepositorio();
    const suspenso = PerfilEspecialista.reconstituir({
      id: randomUUID(),
      usuarioId: novoUsuarioId(),
      descricao: 'Perfil suspenso',
      especialidades: ['Mentoria'],
      situacao: 'SUSPENSO',
      criadoEm: agora,
    });
    await repositorio.adicionar(suspenso);

    expect((await repositorio.buscarPorId(suspenso.id))?.situacao).toBe(
      'SUSPENSO',
    );
  });

  it('atualizar grava descrição e especialidades e deixa o resto igual', async () => {
    const repositorio = obterRepositorio();
    const perfil = novoPerfil(novoUsuarioId());
    await repositorio.adicionar(perfil);

    await repositorio.atualizar(
      perfil.alterar({ descricao: 'Nova', especialidades: ['Gestão'] }),
    );

    const lido = await repositorio.buscarPorId(perfil.id);
    expect(lido?.descricao).toBe('Nova');
    expect(lido?.especialidades).toEqual(['Gestão']);
    expect(lido?.id).toBe(perfil.id);
    expect(lido?.usuarioId).toBe(perfil.usuarioId);
    expect(lido?.situacao).toBe('ATIVO');
    expect(lido?.criadoEm.toISOString()).toBe(agora.toISOString());
  });

  it('atualizar não toca em outro perfil', async () => {
    const repositorio = obterRepositorio();
    const alvo = novoPerfil(novoUsuarioId(), 'Alvo');
    const outro = novoPerfil(novoUsuarioId(), 'Outro');
    await repositorio.adicionar(alvo);
    await repositorio.adicionar(outro);

    await repositorio.atualizar(alvo.alterar({ descricao: 'Alvo alterado' }));

    expect((await repositorio.buscarPorId(outro.id))?.descricao).toBe('Outro');
  });

  it('atualizar mantém a situação SUSPENSO gravada', async () => {
    const repositorio = obterRepositorio();
    const suspenso = PerfilEspecialista.reconstituir({
      id: randomUUID(),
      usuarioId: novoUsuarioId(),
      descricao: 'Perfil suspenso',
      especialidades: ['Mentoria'],
      situacao: 'SUSPENSO',
      criadoEm: agora,
    });
    await repositorio.adicionar(suspenso);

    await repositorio.atualizar(suspenso.alterar({ descricao: 'Editado' }));

    const lido = await repositorio.buscarPorId(suspenso.id);
    expect(lido?.descricao).toBe('Editado');
    expect(lido?.situacao).toBe('SUSPENSO');
  });

  it('atualizar de um perfil que não existe falha com PerfilNaoEncontrado e não cria nada', async () => {
    const repositorio = obterRepositorio();
    const fantasma = novoPerfil(novoUsuarioId());

    await expect(
      repositorio.atualizar(fantasma.alterar({ descricao: 'Nova' })),
    ).rejects.toBeInstanceOf(PerfilNaoEncontrado);
    expect(await repositorio.buscarPorId(fantasma.id)).toBeNull();
  });
}

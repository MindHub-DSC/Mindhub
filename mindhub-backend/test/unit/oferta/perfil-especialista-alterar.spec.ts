import { randomUUID } from 'node:crypto';
import { PerfilInvalido } from '../../../src/oferta/dominio/erros.js';
import { PerfilEspecialista } from '../../../src/oferta/dominio/perfil-especialista.js';

const agora = new Date('2026-11-10T17:00:00.000Z');

function perfilBase(situacao = 'ATIVO'): PerfilEspecialista {
  return PerfilEspecialista.reconstituir({
    id: randomUUID(),
    usuarioId: randomUUID(),
    descricao: 'Consultora de produto',
    especialidades: ['Discovery', 'Métricas'],
    situacao,
    criadoEm: agora,
  });
}

/** Mensagem que o cadastro (UC02) dá para a mesma entrada inválida. */
function mensagemDoCadastro(
  descricao: string,
  especialidades: string[],
): string {
  try {
    PerfilEspecialista.cadastrar({
      usuarioId: randomUUID(),
      descricao,
      especialidades,
      agora,
    });
  } catch (erro) {
    return (erro as Error).message;
  }
  throw new Error('o cadastro deveria ter recusado a entrada');
}

describe('PerfilEspecialista.alterar (UC23, domínio)', () => {
  it('altera só a descrição e mantém especialidades, id, dono, situação e data', () => {
    const original = perfilBase();

    const alterado = original.alterar({ descricao: '  Nova descrição  ' });

    expect(alterado.descricao).toBe('Nova descrição');
    expect(alterado.especialidades).toEqual(['Discovery', 'Métricas']);
    expect(alterado.id).toBe(original.id);
    expect(alterado.usuarioId).toBe(original.usuarioId);
    expect(alterado.situacao).toBe('ATIVO');
    expect(alterado.criadoEm.toISOString()).toBe(agora.toISOString());
  });

  it('altera só as especialidades e substitui a lista inteira', () => {
    const alterado = perfilBase().alterar({
      especialidades: [' Mentoria ', 'Carreira'],
    });

    expect(alterado.especialidades).toEqual(['Mentoria', 'Carreira']);
    expect(alterado.descricao).toBe('Consultora de produto');
  });

  it('altera descrição e especialidades juntas', () => {
    const alterado = perfilBase().alterar({
      descricao: 'Outra',
      especialidades: ['Gestão'],
    });

    expect(alterado.descricao).toBe('Outra');
    expect(alterado.especialidades).toEqual(['Gestão']);
  });

  it('não muda o perfil original (devolve um novo perfil)', () => {
    const original = perfilBase();

    original.alterar({ descricao: 'Outra', especialidades: ['Gestão'] });

    expect(original.descricao).toBe('Consultora de produto');
    expect(original.especialidades).toEqual(['Discovery', 'Métricas']);
  });

  it('mantém a situação SUSPENSO ao alterar', () => {
    const alterado = perfilBase('SUSPENSO').alterar({ descricao: 'Outra' });

    expect(alterado.situacao).toBe('SUSPENSO');
  });

  it('aceita o mesmo valor que o perfil já tem', () => {
    const alterado = perfilBase().alterar({
      descricao: 'Consultora de produto',
      especialidades: ['Discovery', 'Métricas'],
    });

    expect(alterado.descricao).toBe('Consultora de produto');
    expect(alterado.especialidades).toEqual(['Discovery', 'Métricas']);
  });

  it('exige ao menos um atributo a alterar', () => {
    expect(() => perfilBase().alterar({})).toThrowError(
      new PerfilInvalido('Informe ao menos um atributo a alterar.'),
    );
  });

  it.each([
    ['descrição vazia', { descricao: '' }],
    ['descrição só com espaços', { descricao: '   ' }],
    ['descrição acima de 2000 caracteres', { descricao: 'a'.repeat(2001) }],
    ['lista de especialidades vazia', { especialidades: [] }],
    ['especialidade vazia', { especialidades: ['Discovery', '  '] }],
    [
      'especialidades repetidas ignorando caixa',
      { especialidades: ['Discovery', 'discovery'] },
    ],
    [
      'mais de 20 especialidades',
      { especialidades: Array.from({ length: 21 }, (_, i) => `Área ${i}`) },
    ],
  ])('recusa valor inválido: %s', (_caso, alteracao) => {
    expect(() => perfilBase().alterar(alteracao)).toThrow(PerfilInvalido);
  });

  it('usa as MESMAS regras e mensagens do cadastro (sem duplicar a validação)', () => {
    const repetidas = ['Discovery', 'discovery'];

    expect(() => perfilBase().alterar({ descricao: '   ' })).toThrowError(
      mensagemDoCadastro('   ', ['Discovery']),
    );
    expect(() =>
      perfilBase().alterar({ especialidades: repetidas }),
    ).toThrowError(mensagemDoCadastro('ok', repetidas));
  });
});

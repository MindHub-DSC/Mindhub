import { randomUUID } from 'node:crypto';
import { DataSource } from 'typeorm';
import { lerAmbienteDoBanco } from '../../src/config/ambiente.js';
import { opcoesTypeOrm } from '../../src/database/opcoes-typeorm.js';
import { PerfilEspecialista } from '../../src/oferta/dominio/perfil-especialista.js';
import { Servico } from '../../src/oferta/dominio/servico.js';
import { ConsultaServicosTypeOrm } from '../../src/oferta/infra/consulta-servicos.typeorm.js';
import { PerfilEspecialistaOrmEntity } from '../../src/oferta/infra/perfil-especialista.orm-entity.js';
import { PerfisEspecialistaTypeOrmRepositorio } from '../../src/oferta/infra/perfis-especialista.typeorm-repositorio.js';
import { ServicoOrmEntity } from '../../src/oferta/infra/servico.orm-entity.js';
import { ServicosTypeOrmRepositorio } from '../../src/oferta/infra/servicos.typeorm-repositorio.js';
import { limparDadosDosUsuarios } from '../support/limpeza.js';

/**
 * UC04 — consulta de Serviços publicados no PostgreSQL real (banco de testes).
 * Não usa Nest nem HTTP. Segurança: o ambiente de teste já apontou DB_NAME para
 * DB_TEST_NAME (_test) e o beforeAll confere a identidade real da conexão.
 * Cada teste apaga só os registros dos usuários que criou; as asserções olham
 * só os Serviços do próprio teste, pois o banco pode ter outros dados.
 */
describe('ConsultaServicos — TypeORM/PostgreSQL', () => {
  let banco: DataSource;
  const usuariosDoTeste: string[] = [];

  beforeAll(async () => {
    const ambiente = lerAmbienteDoBanco();
    banco = new DataSource(opcoesTypeOrm(ambiente));
    try {
      await banco.initialize();
      const [identidade] = (await banco.query(
        'SELECT current_database() AS banco',
      )) as { banco: string }[];
      expect(identidade.banco).toBe(process.env.DB_TEST_NAME);
      expect(identidade.banco).toMatch(/_test$/);
      await banco.runMigrations({ transaction: 'each' });
    } catch (erro) {
      if (banco.isInitialized) await banco.destroy();
      throw erro;
    }
  });

  afterEach(async () => {
    await limparDadosDosUsuarios(banco, usuariosDoTeste.splice(0));
  });

  afterAll(async () => {
    if (banco?.isInitialized) await banco.destroy();
  });

  const consulta = () =>
    new ConsultaServicosTypeOrm(banco.getRepository(ServicoOrmEntity));

  async function novoPerfil(suspenso = false): Promise<string> {
    const usuarioId = randomUUID();
    usuariosDoTeste.push(usuarioId);
    const perfil = PerfilEspecialista.cadastrar({
      usuarioId,
      descricao: 'Consultora',
      especialidades: ['Discovery'],
      agora: new Date('2026-12-01T12:00:00.000Z'),
    });
    await new PerfisEspecialistaTypeOrmRepositorio(
      banco.getRepository(PerfilEspecialistaOrmEntity),
    ).adicionar(perfil);
    if (suspenso) {
      await banco.query(
        `UPDATE oferta.perfis_especialista SET situacao = 'SUSPENSO' WHERE id = $1`,
        [perfil.id],
      );
    }
    return perfil.id;
  }

  async function publicar(perfilId: string, titulo: string): Promise<Servico> {
    const servico = Servico.publicar({
      perfilId,
      titulo,
      descricao: 'Descrição',
      modeloContratacao: 'RESERVA_DIRETA',
      condicoes: {
        preco: 1000,
        moeda: 'BRL',
        duracaoMinutos: 30,
        modalidade: 'ONLINE',
      },
      agora: new Date('2026-12-01T12:00:00.000Z'),
    });
    await new ServicosTypeOrmRepositorio(
      banco.getRepository(ServicoOrmEntity),
    ).adicionar(servico);
    return servico;
  }

  /** Tudo o que a consulta devolve, para filtrar só os Serviços do teste. */
  async function todos() {
    return consulta().listarPublicados({ page: 1, limit: 100 });
  }

  it('devolve Serviços de perfis ATIVO e oculta os de perfis SUSPENSO (RN01)', async () => {
    const ativo = await novoPerfil();
    const suspenso = await novoPerfil(true);
    const visivel = await publicar(ativo, 'visível');
    const oculto = await publicar(suspenso, 'oculto');

    const { itens } = await todos();
    const ids = itens.map((s) => s.id);
    expect(ids).toContain(visivel.id);
    expect(ids).not.toContain(oculto.id);
  });

  it('mantém a ordem de registro (P6)', async () => {
    const perfil = await novoPerfil();
    const a = await publicar(perfil, 'A');
    const b = await publicar(perfil, 'B');
    const c = await publicar(perfil, 'C');

    const { itens } = await todos();
    const meus = itens.filter((s) => [a.id, b.id, c.id].includes(s.id));
    expect(meus.map((s) => s.titulo)).toEqual(['A', 'B', 'C']);
  });

  it('o total conta só os elegíveis e cresce com cada Serviço ativo', async () => {
    const base = (await todos()).total;
    const ativo = await novoPerfil();
    const suspenso = await novoPerfil(true);
    await publicar(ativo, 'um');
    await publicar(ativo, 'dois');
    await publicar(suspenso, 'fora');

    expect((await todos()).total).toBe(base + 2);
  });

  it('pagina: limit limita os itens e page além do fim devolve vazio', async () => {
    const perfil = await novoPerfil();
    await publicar(perfil, 'p1');
    await publicar(perfil, 'p2');
    await publicar(perfil, 'p3');
    const { total } = await todos();

    const pagina = await consulta().listarPublicados({ page: 1, limit: 2 });
    expect(pagina.itens).toHaveLength(2);
    expect(pagina.total).toBe(total);

    const alemDoFim = await consulta().listarPublicados({
      page: Math.ceil(total / 2) + 1,
      limit: 2,
    });
    expect(alemDoFim.itens).toEqual([]);
    expect(alemDoFim.total).toBe(total);
  });

  it('reconstitui o Serviço completo, inclusive as condições', async () => {
    const perfil = await novoPerfil();
    const original = await publicar(perfil, 'completo');
    const { itens } = await todos();
    const lido = itens.find((s) => s.id === original.id);
    expect(lido?.paraDados()).toEqual(original.paraDados());
  });
});

import { PerfilNaoEncontrado } from '../dominio/erros.js';
import type { PerfilEspecialista } from '../dominio/perfil-especialista.js';
import type { PerfisEspecialistaRepositorio } from '../dominio/perfis-especialista.repositorio.js';

/** Intenção "quero mudar meu perfil", independente de HTTP. */
export interface AlterarPerfilEspecialistaCommand {
  id: string;
  descricao?: string;
  especialidades?: readonly string[];
}

/**
 * UC23 — Alterar Perfil de Especialista.
 * Só coordena: localiza o perfil, pede ao domínio que aplique a alteração
 * (regras do cadastro) e ao repositório que grave. Não decide limites.
 * Em alterações simultâneas vale a última gravação (ADR-0001).
 */
export class AlterarPerfilEspecialista {
  constructor(private readonly perfis: PerfisEspecialistaRepositorio) {}

  async executar(
    comando: AlterarPerfilEspecialistaCommand,
  ): Promise<PerfilEspecialista> {
    const perfil = await this.perfis.buscarPorId(comando.id);
    if (perfil === null) {
      throw new PerfilNaoEncontrado();
    }
    const alterado = perfil.alterar({
      descricao: comando.descricao,
      especialidades: comando.especialidades,
    });
    await this.perfis.atualizar(alterado);
    return alterado;
  }
}

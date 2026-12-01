import { PerfilNaoEncontrado } from '../dominio/erros.js';
import type { PerfilEspecialista } from '../dominio/perfil-especialista.js';
import type { PerfisEspecialistaRepositorio } from '../dominio/perfis-especialista.repositorio.js';

/**
 * UC22 — Consultar Perfil de Especialista.
 * Só lê: pede o perfil ao repositório e sinaliza a ausência. Não decide
 * visibilidade por situação (Q1) nem conhece HTTP.
 */
export class ConsultarPerfilEspecialista {
  constructor(private readonly perfis: PerfisEspecialistaRepositorio) {}

  async executar(id: string): Promise<PerfilEspecialista> {
    const perfil = await this.perfis.buscarPorId(id);
    if (perfil === null) {
      throw new PerfilNaoEncontrado();
    }
    return perfil;
  }
}

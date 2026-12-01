import type { Usuario } from './usuario.js';

/** Porta de consulta usada pelo login (UC25). O email chega normalizado. */
export interface BuscaDeUsuarioPorEmail {
  buscarPorEmail(email: string): Promise<Usuario | null>;
}

export const BUSCA_DE_USUARIO_POR_EMAIL = Symbol('BuscaDeUsuarioPorEmail');

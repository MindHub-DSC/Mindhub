/** Porta que emite a credencial de acesso de um usuário (UC25, P3). */
export interface EmissorDeCredencial {
  emitir(usuarioId: string): Promise<string>;
}

export const EMISSOR_DE_CREDENCIAL = Symbol('EmissorDeCredencial');

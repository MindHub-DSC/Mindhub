import type { EmissorDeCredencial } from '../dominio/emissor-de-credencial.js';

/** Esqueleto: só o necessário para os testes rodarem (RED do ADP-1). */
export class JwtEmissorDeCredencial implements EmissorDeCredencial {
  constructor(_segredo: string) {}

  async emitir(_usuarioId: string): Promise<string> {
    return '';
  }
}

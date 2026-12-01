import { JwtService } from '@nestjs/jwt';
import type { EmissorDeCredencial } from '../dominio/emissor-de-credencial.js';

/**
 * Credencial de acesso do UC25 (P3): JWT assinado com HS256, válido por 1 hora,
 * com só o id da pessoa em `sub`. Nome e e-mail não entram no token.
 */
export class JwtEmissorDeCredencial implements EmissorDeCredencial {
  private readonly jwt: JwtService;

  constructor(segredo: string) {
    this.jwt = new JwtService({
      secret: segredo,
      signOptions: { algorithm: 'HS256', expiresIn: '1h' },
    });
  }

  emitir(usuarioId: string): Promise<string> {
    return this.jwt.signAsync({}, { subject: usuarioId });
  }
}

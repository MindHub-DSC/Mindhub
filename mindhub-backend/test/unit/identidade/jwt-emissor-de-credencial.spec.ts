import { randomBytes } from 'node:crypto';
import { JwtService } from '@nestjs/jwt';
import { JwtEmissorDeCredencial } from '../../../src/identidade/infra/jwt-emissor-de-credencial.js';

/** ADP-1 (não é fatia) — P3: HS256, 1 hora, só o id em `sub`. */
describe('JwtEmissorDeCredencial (P3)', () => {
  const segredo = randomBytes(32).toString('hex');
  const verificador = new JwtService({ secret: segredo });

  it('should issue an HS256 token with only the user id as subject and one hour of validity (P3)', async () => {
    const id = crypto.randomUUID();
    const token = await new JwtEmissorDeCredencial(segredo).emitir(id);

    const [cabecalho] = token.split('.');
    expect(
      JSON.parse(Buffer.from(cabecalho ?? '', 'base64url').toString()),
    ).toMatchObject({ alg: 'HS256' });
    const conteudo = await verificador.verifyAsync<{
      sub: string;
      iat: number;
      exp: number;
    }>(token);
    expect(Object.keys(conteudo).sort()).toEqual(['exp', 'iat', 'sub']);
    expect(conteudo.sub).toBe(id);
    expect(conteudo.exp - conteudo.iat).toBe(3600);
  });

  it('should not verify with another secret (P3)', async () => {
    const token = await new JwtEmissorDeCredencial(segredo).emitir('id-1');
    const outro = new JwtService({ secret: randomBytes(32).toString('hex') });

    await expect(outro.verifyAsync(token)).rejects.toThrow();
  });
});

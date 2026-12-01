import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import type { HashDeSenha } from '../dominio/hash-de-senha.js';

// Parâmetros do scrypt (ADR-0006): custo 2^14, bloco 8, paralelismo 5, que
// estão entre as combinações de custo equivalente listadas pela OWASP e usam
// 16 MiB, abaixo do limite padrão de memória do Node. Ficam dentro do hash,
// então podem mudar sem invalidar os hashes já gravados.
const CUSTO = 16384;
const BLOCO = 8;
const PARALELISMO = 5;
const TAMANHO_DA_CHAVE = 64;
const TAMANHO_DO_SAL = 16;
const PREFIXO = 'scrypt';

function derivar(
  senha: string,
  sal: Buffer,
  custo: number,
  bloco: number,
  paralelismo: number,
  tamanho: number,
): Promise<Buffer> {
  return new Promise((resolver, rejeitar) => {
    scrypt(
      senha.normalize('NFKC'),
      sal,
      tamanho,
      { N: custo, r: bloco, p: paralelismo },
      (erro, chave) => (erro ? rejeitar(erro) : resolver(chave)),
    );
  });
}

/**
 * Hash de senha com `scrypt` do node:crypto, sal aleatório por senha e
 * comparação em tempo constante.
 * Formato: `scrypt$N$r$p$salBase64$chaveBase64`.
 */
export class ScryptHashDeSenha implements HashDeSenha {
  async gerar(senha: string): Promise<string> {
    const sal = randomBytes(TAMANHO_DO_SAL);
    const chave = await derivar(
      senha,
      sal,
      CUSTO,
      BLOCO,
      PARALELISMO,
      TAMANHO_DA_CHAVE,
    );
    return [
      PREFIXO,
      CUSTO,
      BLOCO,
      PARALELISMO,
      sal.toString('base64'),
      chave.toString('base64'),
    ].join('$');
  }

  async conferir(senha: string, hash: string): Promise<boolean> {
    const partes = hash.split('$');
    if (partes.length !== 6 || partes[0] !== PREFIXO) return false;
    const [, custo, bloco, paralelismo, salBase64, chaveBase64] = partes;
    const parametros = [custo, bloco, paralelismo].map(Number);
    if (parametros.some((n) => !Number.isInteger(n) || n <= 0)) return false;
    const sal = Buffer.from(salBase64 ?? '', 'base64');
    const esperada = Buffer.from(chaveBase64 ?? '', 'base64');
    if (sal.length === 0 || esperada.length === 0) return false;
    try {
      const obtida = await derivar(
        senha,
        sal,
        parametros[0] as number,
        parametros[1] as number,
        parametros[2] as number,
        esperada.length,
      );
      return timingSafeEqual(obtida, esperada);
    } catch {
      return false;
    }
  }
}

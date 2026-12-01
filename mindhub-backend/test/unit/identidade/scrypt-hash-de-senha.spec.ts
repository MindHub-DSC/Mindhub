import { ScryptHashDeSenha } from '../../../src/identidade/infra/scrypt-hash-de-senha.js';

/** PRE-1 (não é fatia) — RN05: hash scrypt com sal próprio. */
describe('ScryptHashDeSenha (RN05)', () => {
  const hasher = new ScryptHashDeSenha();

  it('should generate a hash that does not contain the password (RN05)', async () => {
    const hash = await hasher.gerar('senha-secreta-1');
    expect(hash).toMatch(/^scrypt\$/);
    expect(hash).not.toContain('senha-secreta-1');
  });

  it('should generate different hashes for the same password (RN05)', async () => {
    const a = await hasher.gerar('senha-secreta-1');
    const b = await hasher.gerar('senha-secreta-1');
    expect(a).not.toBe(b);
  });

  it('should confirm the right password and refuse a wrong one (RN05)', async () => {
    const hash = await hasher.gerar('senha-secreta-1');
    expect(await hasher.conferir('senha-secreta-1', hash)).toBe(true);
    expect(await hasher.conferir('senha-secreta-2', hash)).toBe(false);
  });

  it('should refuse a malformed hash without throwing (RN05)', async () => {
    expect(await hasher.conferir('x', 'isto-nao-e-um-hash')).toBe(false);
    expect(await hasher.conferir('x', 'scrypt$so-uma-parte')).toBe(false);
  });
});

/** UC25: o e-mail ou a senha não têm o formato aceito (vazio ou acima do limite). */
export class DadosDeLoginInvalidos extends Error {
  constructor() {
    super('Informe um e-mail e uma senha válidos.');
    this.name = 'DadosDeLoginInvalidos';
  }
}

/**
 * UC25 (RN01): e-mail inexistente e senha errada têm a mesma recusa, para não
 * revelar quais e-mails existem.
 */
export class CredenciaisInvalidas extends Error {
  constructor() {
    super('E-mail ou senha inválidos.');
    this.name = 'CredenciaisInvalidas';
  }
}

/** UC25: o e-mail ou a senha não têm o formato aceito (vazio ou acima do limite). */
export class DadosDeLoginInvalidos extends Error {
  constructor() {
    super('Informe um e-mail e uma senha válidos.');
    this.name = 'DadosDeLoginInvalidos';
  }
}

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

/**
 * UC25 (RN04): a consulta falhou. A mensagem é genérica; a causa fica só em
 * `cause`, para o log do servidor, e nunca vai à resposta.
 */
export class ConsultaIndisponivel extends Error {
  constructor(options?: { cause?: unknown }) {
    super('Não foi possível concluir o login agora. Tente novamente.', options);
    this.name = 'ConsultaIndisponivel';
  }
}

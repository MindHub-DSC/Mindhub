import { Body, Controller, HttpCode, Inject, Post } from '@nestjs/common';
import { EntrarComEmailESenha } from '../aplicacao/entrar-com-email-e-senha.js';
import { loginSchema } from './login.dto.js';
import type { LoginDto } from './login.dto.js';

/** Fronteira HTTP do UC25: recebe, valida o formato e traduz. Não decide regras. */
@Controller('auth')
export class AuthController {
  constructor(
    @Inject(EntrarComEmailESenha)
    private readonly entrar: EntrarComEmailESenha,
  ) {}

  @Post('login')
  @HttpCode(200)
  async login(@Body({ schema: loginSchema }) _dados: LoginDto) {
    return {};
  }
}

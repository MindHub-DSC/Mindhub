import {
  Body,
  Controller,
  HttpCode,
  Inject,
  Post,
  UseFilters,
} from '@nestjs/common';
import { EntrarComEmailESenha } from '../aplicacao/entrar-com-email-e-senha.js';
import { ErrosDeLoginFilter } from './erros-de-login.filter.js';
import { loginSchema } from './login.dto.js';
import type { LoginDto } from './login.dto.js';

/** Fronteira HTTP do UC25: recebe, valida o formato e traduz. Não decide regras. */
@Controller('auth')
@UseFilters(ErrosDeLoginFilter)
export class AuthController {
  constructor(
    @Inject(EntrarComEmailESenha)
    private readonly entrar: EntrarComEmailESenha,
  ) {}

  @Post('login')
  @HttpCode(200)
  login(@Body({ schema: loginSchema }) dados: LoginDto) {
    return this.entrar.executar(dados);
  }
}

# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED da F06

- Comando: `pnpm exec vitest run test/unit/identidade/entrar-com-email-e-senha.spec.ts`
- Data e hora (UTC): 2026-12-01T19:04:30Z
- Commit de base: c4b7dfc
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts (10 tests | 1 failed) 11ms
     × should accept the login when the email has uppercase or spaces (CA06) 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/entrar-com-email-e-senha.spec.ts > UC25 — Entrar com e-mail e senha > should accept the login when the email has uppercase or spaces (CA06)
CredenciaisInvalidas: E-mail ou senha inválidos.
 ❯ EntrarComEmailESenha.executar src/identidade/aplicacao/entrar-com-email-e-senha.ts:49:13
     47|       this.hashFicticio ??= this.hashDeSenha.gerar(randomUUID());
     48|       await this.hashDeSenha.conferir(comando.senha, await this.hashFi…
     49|       throw new CredenciaisInvalidas();
       |             ^
     50|     }
     51|     const confere = await this.hashDeSenha.conferir(
 ❯ test/unit/identidade/entrar-com-email-e-senha.spec.ts:138:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  16:04:29
   Duration  256ms (transform 48ms, setup 0ms, import 66ms, tests 11ms, environment 0ms)
```


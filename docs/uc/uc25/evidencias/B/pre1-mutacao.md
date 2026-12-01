# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## Mutação: conferir sempre verdadeiro

- Comando: `pnpm exec vitest run test/unit/identidade`
- Data e hora (UTC): 2026-12-01T18:51:34Z
- Commit de base: a15e63a
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/scrypt-hash-de-senha.spec.ts (4 tests | 1 failed) 914ms
     × should confirm the right password and refuse a wrong one (RN05) 435ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/scrypt-hash-de-senha.spec.ts > ScryptHashDeSenha (RN05) > should confirm the right password and refuse a wrong one (RN05)
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ test/unit/identidade/scrypt-hash-de-senha.spec.ts:22:60
     20|     const hash = await hasher.gerar('senha-secreta-1');
     21|     expect(await hasher.conferir('senha-secreta-1', hash)).toBe(true);
     22|     expect(await hasher.conferir('senha-secreta-2', hash)).toBe(false);
       |                                                            ^
     23|   });
     24|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 8 passed (9)
   Start at  15:51:32
   Duration  1.14s (transform 69ms, setup 0ms, import 156ms, tests 927ms, environment 0ms)
```

## Mutação: guardar a senha sem hash

- Comando: `pnpm exec vitest run test/unit/identidade`
- Data e hora (UTC): 2026-12-01T18:51:36Z
- Commit de base: a15e63a
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/cadastrar-usuario.spec.ts (5 tests | 1 failed) 12ms
     × should store only the hash of the password when the user signs up (RN05) 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/cadastrar-usuario.spec.ts > Cadastrar usuário com senha (PRE-1) > should store only the hash of the password when the user signs up (RN05)
AssertionError: expected 'senha-secreta-1' to be 'hash-de(15)' // Object.is equality

Expected: "hash-de(15)"
Received: "senha-secreta-1"

 ❯ test/unit/identidade/cadastrar-usuario.spec.ts:36:36
     34|
     35|     expect(gravados).toHaveLength(1);
     36|     expect(gravados[0]?.senhaHash).toBe('hash-de(15)');
       |                                    ^
     37|     expect(JSON.stringify(usuario)).not.toContain('senha-secreta-1');
     38|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 8 passed (9)
   Start at  15:51:35
   Duration  1.11s (transform 77ms, setup 0ms, import 163ms, tests 899ms, environment 0ms)
```

## Mutação: limite mínimo da senha em 1

- Comando: `pnpm exec vitest run test/unit/identidade`
- Data e hora (UTC): 2026-12-01T18:51:38Z
- Commit de base: a15e63a
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/cadastrar-usuario.spec.ts (5 tests | 1 failed) 12ms
     × should reject the signup senha curta (P2) 6ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/cadastrar-usuario.spec.ts > Cadastrar usuário com senha (PRE-1) > should reject the signup senha curta (P2)
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ test/unit/identidade/cadastrar-usuario.spec.ts:51:57
     49|     ],
     50|   ])('should reject the signup %s (P2)', (_nome, dados) => {
     51|     expect(criarUsuarioSchema.safeParse(dados).success).toBe(false);
       |                                                         ^
     52|   });
     53|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 8 passed (9)
   Start at  15:51:37
   Duration  1.09s (transform 71ms, setup 0ms, import 162ms, tests 878ms, environment 0ms)
```

## Mutação: sal fixo

- Comando: `pnpm exec vitest run test/unit/identidade`
- Data e hora (UTC): 2026-12-01T18:51:40Z
- Commit de base: a15e63a
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text

 RUN  v4.1.11 <REPO>/mindhub-backend

 ❯ test/unit/identidade/scrypt-hash-de-senha.spec.ts (4 tests | 1 failed) 903ms
     × should generate different hashes for the same password (RN05) 310ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  test/unit/identidade/scrypt-hash-de-senha.spec.ts > ScryptHashDeSenha (RN05) > should generate different hashes for the same password (RN05)
AssertionError: expected 'scrypt$16384$8$5$AAAAAAAAAAAAAAAAAAAA…' not to be 'scrypt$16384$8$5$AAAAAAAAAAAAAAAAAAAA…' // Object.is equality
 ❯ test/unit/identidade/scrypt-hash-de-senha.spec.ts:16:19
     14|     const a = await hasher.gerar('senha-secreta-1');
     15|     const b = await hasher.gerar('senha-secreta-1');
     16|     expect(a).not.toBe(b);
       |                   ^
     17|   });
     18|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 8 passed (9)
   Start at  15:51:39
   Duration  1.12s (transform 68ms, setup 0ms, import 155ms, tests 909ms, environment 0ms)
```


# Evidência de comando — UC25

> Remoções declaradas: códigos de cor do terminal; caminhos da máquina trocados por `<REPO>`, `<TEMP>` e `<HOME>`; senha de teste do banco temporário trocada por `<SENHA-DE-TESTE>`. Saída limitada às últimas 70 linhas.

## RED do PRE-1

- Comando: `pnpm exec vitest run test/unit/identidade`
- Data e hora (UTC): 2026-12-01T18:48:51Z
- Commit de base: d6f2b82
- Ambiente: Node v24.19.0, pnpm 12.9.1, PostgreSQL temporário (contêiner) em porta livre
- Código de saída: 1

```text
+ Received

- true
+ false

 ❯ test/unit/identidade/cadastrar-usuario.spec.ts:59:9
     57|           senha,
     58|         }).success,
     59|       ).toBe(true);
       |         ^
     60|     }
     61|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  test/unit/identidade/scrypt-hash-de-senha.spec.ts > ScryptHashDeSenha (RN05) > should generate a hash that does not contain the password (RN05)
AssertionError: expected '' to match /^scrypt\$/

- Expected:
/^scrypt\$/

+ Received:
""

 ❯ test/unit/identidade/scrypt-hash-de-senha.spec.ts:9:18
      7|   it('should generate a hash that does not contain the password (RN05)…
      8|     const hash = await hasher.gerar('senha-secreta-1');
      9|     expect(hash).toMatch(/^scrypt\$/);
       |                  ^
     10|     expect(hash).not.toContain('senha-secreta-1');
     11|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  test/unit/identidade/scrypt-hash-de-senha.spec.ts > ScryptHashDeSenha (RN05) > should generate different hashes for the same password (RN05)
AssertionError: expected '' not to be '' // Object.is equality
 ❯ test/unit/identidade/scrypt-hash-de-senha.spec.ts:16:19
     14|     const a = await hasher.gerar('senha-secreta-1');
     15|     const b = await hasher.gerar('senha-secreta-1');
     16|     expect(a).not.toBe(b);
       |                   ^
     17|   });
     18|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  test/unit/identidade/scrypt-hash-de-senha.spec.ts > ScryptHashDeSenha (RN05) > should confirm the right password and refuse a wrong one (RN05)
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ test/unit/identidade/scrypt-hash-de-senha.spec.ts:21:60
     19|   it('should confirm the right password and refuse a wrong one (RN05)'…
     20|     const hash = await hasher.gerar('senha-secreta-1');
     21|     expect(await hasher.conferir('senha-secreta-1', hash)).toBe(true);
       |                                                            ^
     22|     expect(await hasher.conferir('senha-secreta-2', hash)).toBe(false);
     23|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  2 failed (2)
      Tests  6 failed | 3 passed (9)
   Start at  15:48:50
   Duration  305ms (transform 75ms, setup 0ms, import 154ms, tests 22ms, environment 0ms)
```


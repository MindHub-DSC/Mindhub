// Roda em cada arquivo de teste com banco, antes dos imports do AppModule
// lerem a configuração: garante que DB_NAME é o banco de testes.
import { randomBytes } from 'node:crypto';
import { apontarParaBancoDeTeste } from './banco-de-teste.js';

apontarParaBancoDeTeste();

// Segredo de teste gerado a cada execução (nunca versionado).
process.env.JWT_SECRET ??= randomBytes(32).toString('hex');

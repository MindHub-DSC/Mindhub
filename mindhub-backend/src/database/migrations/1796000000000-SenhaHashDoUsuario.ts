import type { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * UC25 / PRE-1 (ADR-0007): coluna do hash da senha.
 * Anulável, porque os usuários anteriores ao UC25 não têm senha (RN06).
 */
export class SenhaHashDoUsuario1796000000000 implements MigrationInterface {
  name = 'SenhaHashDoUsuario1796000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "identidade"."usuarios" ADD "senha_hash" character varying(255)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "identidade"."usuarios" DROP COLUMN "senha_hash"`,
    );
  }
}

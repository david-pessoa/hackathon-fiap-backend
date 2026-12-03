import { MigrationInterface, QueryRunner } from "typeorm";

export class FixCreatedAtColumnNameOnOccurrences1796259580885 implements MigrationInterface {
    name = 'FixCreatedAtColumnNameOnOccurrences1796259580885'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "occurrences" RENAME COLUMN "createdAt" TO "created_at"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "occurrences" RENAME COLUMN "created_at" TO "createdAt"`);
    }

}

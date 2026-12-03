import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCreateDateColumn1796262872462 implements MigrationInterface {
    name = 'AddCreateDateColumn1796262872462'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "occurrence_views" RENAME COLUMN "viewedAt" TO "viewed_at"`);
        await queryRunner.query(`ALTER TABLE "status_history" RENAME COLUMN "createdAt" TO "created_at"`);
        await queryRunner.query(`ALTER TABLE "comments" RENAME COLUMN "createdAt" TO "created_at"`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" DROP COLUMN "createdAt"`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" ADD "created_at" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "occurrence_views" ALTER COLUMN "viewed_at" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "status_history" ALTER COLUMN "created_at" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "comments" ALTER COLUMN "created_at" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" DROP COLUMN "reviewedAt"`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" ADD "reviewedAt" TIMESTAMP WITH TIME ZONE`);
        await queryRunner.query(`ALTER TABLE "occurrences" ALTER COLUMN "created_at" SET DEFAULT now()`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "occurrences" ALTER COLUMN "created_at" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" DROP COLUMN "reviewedAt"`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" ADD "reviewedAt" TIMESTAMP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "comments" ALTER COLUMN "created_at" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "status_history" ALTER COLUMN "created_at" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "occurrence_views" ALTER COLUMN "viewed_at" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" DROP COLUMN "created_at"`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" ADD "createdAt" TIMESTAMP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "comments" RENAME COLUMN "created_at" TO "createdAt"`);
        await queryRunner.query(`ALTER TABLE "status_history" RENAME COLUMN "created_at" TO "createdAt"`);
        await queryRunner.query(`ALTER TABLE "occurrence_views" RENAME COLUMN "viewed_at" TO "viewedAt"`);
    }

}

import { MigrationInterface, QueryRunner } from "typeorm";

export class FixTypo1796258389809 implements MigrationInterface {
    name = 'FixTypo1796258389809'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "status_history" DROP CONSTRAINT "FK_ecb9d1a29fafa2cdb4ddf97737e"`);
        await queryRunner.query(`ALTER TABLE "comments" DROP CONSTRAINT "FK_676592e7fedc47344272555291d"`);
        await queryRunner.query(`ALTER TABLE "status_history" DROP CONSTRAINT "UQ_5b0b5438e0ec6e6050f3d2ac8ba"`);
        await queryRunner.query(`ALTER TABLE "comments" DROP CONSTRAINT "UQ_e6466e8b26964324929c65718d0"`);
        await queryRunner.query(`ALTER TABLE "status_history" RENAME COLUMN "occurence_id" TO "occurrence_id"`);
        await queryRunner.query(`ALTER TABLE "comments" RENAME COLUMN "occurence_id" TO "occurrence_id"`);
        await queryRunner.query(`CREATE TABLE "occurrence_views" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "viewedAt" TIMESTAMP NOT NULL, "occurrence_id" uuid NOT NULL, "user_id" uuid, CONSTRAINT "UQ_df240a447e793932ce7dd6a2f1b" UNIQUE ("occurrence_id", "user_id"), CONSTRAINT "PK_ef087843eab6cee5a42d95df454" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."occurrence_requests_status_enum" AS ENUM('PENDING', 'APPROVED', 'REJECTED')`);
        await queryRunner.query(`CREATE TYPE "public"."occurrence_requests_type_enum" AS ENUM('COMPLETION', 'CANCELLATION')`);
        await queryRunner.query(`CREATE TABLE "occurrence_requests" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP NOT NULL, "reviewedAt" TIMESTAMP NOT NULL, "reason" character varying NOT NULL, "status" "public"."occurrence_requests_status_enum" NOT NULL DEFAULT 'PENDING', "type" "public"."occurrence_requests_type_enum" NOT NULL, "image" bytea, "occurrence_id" uuid NOT NULL, "requested_by" uuid, "reviewed_by" uuid, CONSTRAINT "UQ_9df989bb001ff51d6b74620e0ad" UNIQUE ("occurrence_id", "requested_by", "reviewed_by"), CONSTRAINT "PK_54d2948f8f8461ccf73c937bf52" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."occurrences_status_enum" AS ENUM('OPEN', 'UNDER_ANALYSIS', 'IN_PROGRESS', 'CANCELLED', 'COMPLETED')`);
        await queryRunner.query(`CREATE TYPE "public"."occurrences_priority_enum" AS ENUM('LOW', 'MEDIUM', 'HIGH')`);
        await queryRunner.query(`CREATE TYPE "public"."occurrences_rating_enum" AS ENUM('1', '2', '3', '4', '5')`);
        await queryRunner.query(`CREATE TABLE "occurrences" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying NOT NULL, "description" character varying NOT NULL, "status" "public"."occurrences_status_enum" NOT NULL DEFAULT 'OPEN', "priority" "public"."occurrences_priority_enum" NOT NULL DEFAULT 'LOW', "location" character varying NOT NULL, "image" bytea, "createdAt" TIMESTAMP NOT NULL, "rating" "public"."occurrences_rating_enum", "requester_id" uuid NOT NULL, "employee_id" uuid, "category_id" uuid NOT NULL, CONSTRAINT "PK_04fa3cf0bb8ea79b707dbfabe0a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "status_history" ADD CONSTRAINT "UQ_bf224ce9b20bd1802da254c6ef8" UNIQUE ("occurrence_id", "manager_id")`);
        await queryRunner.query(`ALTER TABLE "comments" ADD CONSTRAINT "UQ_ece9fd1061d9a0e9366f6b7dfdd" UNIQUE ("occurrence_id", "user_id")`);
        await queryRunner.query(`ALTER TABLE "occurrence_views" ADD CONSTRAINT "FK_7aa550160f703652edc4764eeb6" FOREIGN KEY ("occurrence_id") REFERENCES "occurrences"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurrence_views" ADD CONSTRAINT "FK_826f7c818eda9056443ad6a6055" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "status_history" ADD CONSTRAINT "FK_d174ec6a9ec82ed839e4832491c" FOREIGN KEY ("occurrence_id") REFERENCES "occurrences"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "comments" ADD CONSTRAINT "FK_af14f8240b159b451577ec2f53d" FOREIGN KEY ("occurrence_id") REFERENCES "occurrences"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" ADD CONSTRAINT "FK_e493666273d810a330f87b83cfc" FOREIGN KEY ("occurrence_id") REFERENCES "occurrences"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" ADD CONSTRAINT "FK_3b7c0ddbce7d4abd7570ed0a224" FOREIGN KEY ("requested_by") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" ADD CONSTRAINT "FK_bcef80f3224b9a83f1e82429071" FOREIGN KEY ("reviewed_by") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurrences" ADD CONSTRAINT "FK_2fa32827d09dffc6cbc65e92e3e" FOREIGN KEY ("requester_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurrences" ADD CONSTRAINT "FK_64e73743c563afcc31ed0c7d99e" FOREIGN KEY ("employee_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurrences" ADD CONSTRAINT "FK_bc16242ec1007b12963ba412d1a" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "occurrences" DROP CONSTRAINT "FK_bc16242ec1007b12963ba412d1a"`);
        await queryRunner.query(`ALTER TABLE "occurrences" DROP CONSTRAINT "FK_64e73743c563afcc31ed0c7d99e"`);
        await queryRunner.query(`ALTER TABLE "occurrences" DROP CONSTRAINT "FK_2fa32827d09dffc6cbc65e92e3e"`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" DROP CONSTRAINT "FK_bcef80f3224b9a83f1e82429071"`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" DROP CONSTRAINT "FK_3b7c0ddbce7d4abd7570ed0a224"`);
        await queryRunner.query(`ALTER TABLE "occurrence_requests" DROP CONSTRAINT "FK_e493666273d810a330f87b83cfc"`);
        await queryRunner.query(`ALTER TABLE "comments" DROP CONSTRAINT "FK_af14f8240b159b451577ec2f53d"`);
        await queryRunner.query(`ALTER TABLE "status_history" DROP CONSTRAINT "FK_d174ec6a9ec82ed839e4832491c"`);
        await queryRunner.query(`ALTER TABLE "occurrence_views" DROP CONSTRAINT "FK_826f7c818eda9056443ad6a6055"`);
        await queryRunner.query(`ALTER TABLE "occurrence_views" DROP CONSTRAINT "FK_7aa550160f703652edc4764eeb6"`);
        await queryRunner.query(`ALTER TABLE "comments" DROP CONSTRAINT "UQ_ece9fd1061d9a0e9366f6b7dfdd"`);
        await queryRunner.query(`ALTER TABLE "status_history" DROP CONSTRAINT "UQ_bf224ce9b20bd1802da254c6ef8"`);
        await queryRunner.query(`DROP TABLE "occurrences"`);
        await queryRunner.query(`DROP TYPE "public"."occurrences_rating_enum"`);
        await queryRunner.query(`DROP TYPE "public"."occurrences_priority_enum"`);
        await queryRunner.query(`DROP TYPE "public"."occurrences_status_enum"`);
        await queryRunner.query(`DROP TABLE "occurrence_requests"`);
        await queryRunner.query(`DROP TYPE "public"."occurrence_requests_type_enum"`);
        await queryRunner.query(`DROP TYPE "public"."occurrence_requests_status_enum"`);
        await queryRunner.query(`DROP TABLE "occurrence_views"`);
        await queryRunner.query(`ALTER TABLE "comments" RENAME COLUMN "occurrence_id" TO "occurence_id"`);
        await queryRunner.query(`ALTER TABLE "status_history" RENAME COLUMN "occurrence_id" TO "occurence_id"`);
        await queryRunner.query(`ALTER TABLE "comments" ADD CONSTRAINT "UQ_e6466e8b26964324929c65718d0" UNIQUE ("occurence_id", "user_id")`);
        await queryRunner.query(`ALTER TABLE "status_history" ADD CONSTRAINT "UQ_5b0b5438e0ec6e6050f3d2ac8ba" UNIQUE ("manager_id", "occurence_id")`);
        await queryRunner.query(`ALTER TABLE "comments" ADD CONSTRAINT "FK_676592e7fedc47344272555291d" FOREIGN KEY ("occurence_id") REFERENCES "occurences"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "status_history" ADD CONSTRAINT "FK_ecb9d1a29fafa2cdb4ddf97737e" FOREIGN KEY ("occurence_id") REFERENCES "occurences"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}

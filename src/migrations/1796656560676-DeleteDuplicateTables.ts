import { MigrationInterface, QueryRunner } from "typeorm";

export class DeleteDuplicateTables1796656560676 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "occurence_requests" DROP CONSTRAINT "FK_a9363e2091fc6ed5bc46239d53f"`);
        await queryRunner.query(`ALTER TABLE "occurence_requests" DROP CONSTRAINT "FK_5dd4572fe8877290898641d63c3"`);
        await queryRunner.query(`ALTER TABLE "occurence_requests" DROP CONSTRAINT "FK_5f5f7cc6f2a61bd5cc46b5023ee"`);
        await queryRunner.query(`DROP TABLE "occurence_requests"`);

        await queryRunner.query(`ALTER TABLE "occurence_views" DROP CONSTRAINT "FK_a67117e24b98807dd6b78eed205"`);
        await queryRunner.query(`ALTER TABLE "occurence_views" DROP CONSTRAINT "FK_57e5377feadda006f7d1296ab38"`);
        await queryRunner.query(`DROP TABLE occurence_views`)

        await queryRunner.query(`ALTER TABLE "occurences" DROP CONSTRAINT "FK_aa76e1679c50ef1798515b7e41e"`);
        await queryRunner.query(`ALTER TABLE "occurences" DROP CONSTRAINT "FK_e5e76ce0c1bf0d8db70322c9653"`);
        await queryRunner.query(`ALTER TABLE "occurences" DROP CONSTRAINT "FK_7161b306aae8c848873256563b7"`);
        await queryRunner.query(`DROP TABLE occurences`)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "occurences" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying NOT NULL, "description" character varying NOT NULL, "status" "public"."occurences_status_enum" NOT NULL DEFAULT 'OPEN', "priority" "public"."occurences_priority_enum" NOT NULL DEFAULT 'LOW', "location" character varying NOT NULL, "image" bytea, "createdAt" TIMESTAMP NOT NULL, "rating" "public"."occurences_rating_enum", "requester_id" uuid NOT NULL, "employee_id" uuid, "category_id" uuid NOT NULL, CONSTRAINT "PK_53eafb1cb2ffc77880f9592f074" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "occurences" ADD CONSTRAINT "FK_7161b306aae8c848873256563b7" FOREIGN KEY ("requester_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurences" ADD CONSTRAINT "FK_e5e76ce0c1bf0d8db70322c9653" FOREIGN KEY ("employee_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurences" ADD CONSTRAINT "FK_aa76e1679c50ef1798515b7e41e" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);

        await queryRunner.query(`CREATE TABLE "occurence_views" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "viewedAt" TIMESTAMP NOT NULL, "occurence_id" uuid NOT NULL, "user_id" uuid, CONSTRAINT "UQ_5c3066646a2d165ac24eb6380a1" UNIQUE ("occurence_id", "user_id"), CONSTRAINT "PK_b655a55e995a1811740758e0a62" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "occurence_views" ADD CONSTRAINT "FK_57e5377feadda006f7d1296ab38" FOREIGN KEY ("occurence_id") REFERENCES "occurences"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurence_views" ADD CONSTRAINT "FK_a67117e24b98807dd6b78eed205" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);

        await queryRunner.query(`CREATE TABLE "occurence_requests" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP NOT NULL, "reviewedAt" TIMESTAMP NOT NULL, "reason" character varying NOT NULL, "status" "public"."occurence_requests_status_enum" NOT NULL DEFAULT 'PENDING', "type" "public"."occurence_requests_type_enum" NOT NULL, "image" bytea, "occurence_id" uuid NOT NULL, "requested_by" uuid, "reviewed_by" uuid, CONSTRAINT "UQ_aeef8f1f12a22a010b81a712ea6" UNIQUE ("occurence_id", "requested_by", "reviewed_by"), CONSTRAINT "PK_75350ab61833798aa2fc6d4c65e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "occurence_requests" ADD CONSTRAINT "FK_5f5f7cc6f2a61bd5cc46b5023ee" FOREIGN KEY ("occurence_id") REFERENCES "occurences"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurence_requests" ADD CONSTRAINT "FK_5dd4572fe8877290898641d63c3" FOREIGN KEY ("requested_by") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "occurence_requests" ADD CONSTRAINT "FK_a9363e2091fc6ed5bc46239d53f" FOREIGN KEY ("reviewed_by") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);

    }

}

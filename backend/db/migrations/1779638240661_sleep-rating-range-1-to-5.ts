import { MigrationBuilder, type ColumnDefinitions } from "node-pg-migrate";

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.dropConstraint("daily_check_ins", "daily_check_ins_sleep_rating_check");
  pgm.addConstraint("daily_check_ins", "daily_check_ins_sleep_rating_check", {
    check: "sleep_rating BETWEEN 1 AND 5",
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropConstraint("daily_check_ins", "daily_check_ins_sleep_rating_check");
  pgm.addConstraint("daily_check_ins", "daily_check_ins_sleep_rating_check", {
    check: "sleep_rating BETWEEN 1 AND 6",
  });
}

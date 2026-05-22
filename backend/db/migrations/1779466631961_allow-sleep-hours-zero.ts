import { MigrationBuilder, type ColumnDefinitions } from "node-pg-migrate";

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.dropConstraint("daily_check_ins", "daily_check_ins_sleep_hours_check");
  pgm.addConstraint("daily_check_ins", "daily_check_ins_sleep_hours_check", {
    check: "sleep_hours BETWEEN 0 AND 12",
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropConstraint("daily_check_ins", "daily_check_ins_sleep_hours_check");
  pgm.addConstraint("daily_check_ins", "daily_check_ins_sleep_hours_check", {
    check: "sleep_hours BETWEEN 1 AND 12",
  });
}
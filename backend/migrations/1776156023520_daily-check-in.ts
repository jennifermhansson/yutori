import { MigrationBuilder, type ColumnDefinitions } from "node-pg-migrate";

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable("daily_check_ins", {
    id: {
      type: "integer GENERATED ALWAYS AS IDENTITY",
      primaryKey: true,
    },

    user_id: {
      type: "integer",
      notNull: true,
      references: "users(id)",
      onDelete: "CASCADE",
    },

    is_healthy: {
      type: "boolean",
      notNull: true,
    },

    sleep_quality: {
      type: "integer",
      notNull: true,
    },

    has_exercised: {
      type: "boolean",
      notNull: true,
    },

    mood_level: {
      type: "integer",
      notNull: true,
    },

    check_in_date: {
      type: "date",
      notNull: true,
      default: pgm.func("CURRENT_DATE"),
    },

    created_at: {
      type: "timestamp",
      notNull: true,
      default: pgm.func("now()"),
    },

    updated_at: {
      type: "timestamp",
      notNull: true,
      default: pgm.func("now()"),
    },
  });

  pgm.addConstraint(
    "daily_check_ins",
    "daily_check_ins_sleep_quality_check",
    {
      check: "sleep_quality BETWEEN 1 AND 5",
    },
  );

  pgm.addConstraint(
    "daily_check_ins",
    "daily_check_ins_mood_level_check",
    {
      check: "mood_level BETWEEN 1 AND 5",
    },
  );

  pgm.addConstraint(
    "daily_check_ins",
    "unique_user_day",
    {
      unique: ["user_id", "check_in_date"],
    },
  );

  pgm.sql(`
    CREATE TRIGGER trigger_set_updated_at
    BEFORE UPDATE ON daily_check_ins
    FOR EACH ROW
    EXECUTE FUNCTION set_updated_at();
  `);
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTrigger("daily_check_ins", "trigger_set_updated_at");
  pgm.dropTable("daily_check_ins");
}
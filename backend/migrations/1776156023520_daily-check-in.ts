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

    sleep_hours: {
      type: "integer",
      notNull: true,
    },

    sleep_rating: {
      type: "integer",
      notNull: true,
    },

    did_walk: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    did_workout: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    did_reflection: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    did_one_important_task: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    did_one_chore: {
      type: "boolean",
      notNull: true,
      default: false,
    },

    is_sick: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    has_hangover: {
      type: "boolean",
      notNull: true,
      default: false,
    },

    has_insomnia: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    has_fatigue: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    has_headache: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    has_migraine: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    has_brainfog: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    has_cravings: {
      type: "boolean",
      notNull: true,
      default: false,
    },

    feels_focused: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_excited: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_happy: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_energetic: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_inspired: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_calm: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_confident: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_driven_motivated: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_optimistic_uplifted: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_anxious: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_stressed: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_unfocused: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_tired: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_numb: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_drained: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_irritable: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_withdrawn_isolated: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_self_critical: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_guilty: {
      type: "boolean",
      notNull: true,
      default: false,
    },
    feels_obsessive_thoughts: {
      type: "boolean",
      notNull: true,
      default: false,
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

  pgm.addConstraint("daily_check_ins", "daily_check_ins_sleep_hours_check", {
    check: "sleep_hours BETWEEN 1 AND 12",
  });

  pgm.addConstraint("daily_check_ins", "daily_check_ins_sleep_rating_check", {
    check: "sleep_rating BETWEEN 1 AND 6",
  });

  pgm.addConstraint("daily_check_ins", "unique_user_day", {
    unique: ["user_id", "check_in_date"],
  });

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

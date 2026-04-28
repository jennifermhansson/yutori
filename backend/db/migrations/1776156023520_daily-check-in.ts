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
      notNull: false,
      references: "users(id)",
      onDelete: "CASCADE",
    },

    sleep_hours: {
      type: "integer",
      notNull: false,
    },

    sleep_rating: {
      type: "integer",
      notNull: false,
    },

    did_walk: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    did_workout: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    did_reflection: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    did_one_important_task: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    did_one_chore: {
      type: "boolean",
      notNull: false,
      default: null,
    },

    is_sick: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    has_hangover: {
      type: "boolean",
      notNull: false,
      default: null,
    },

    has_insomnia: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    has_fatigue: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    has_headache: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    has_migraine: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    has_brainfog: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    has_cravings: {
      type: "boolean",
      notNull: false,
      default: null,
    },

    feels_focused: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_excited: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_happy: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_energetic: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_inspired: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_calm: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_confident: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_driven_motivated: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_optimistic_uplifted: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_anxious: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_stressed: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_unfocused: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_tired: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_numb: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_drained: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_irritable: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_withdrawn_isolated: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_self_critical: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_guilty: {
      type: "boolean",
      notNull: false,
      default: null,
    },
    feels_obsessive_thoughts: {
      type: "boolean",
      notNull: false,
      default: null,
    },

    check_in_date: {
      type: "date",
      notNull: false,
      default: pgm.func("CURRENT_DATE"),
    },

    created_at: {
      type: "timestamp",
      notNull: false,
      default: pgm.func("now()"),
    },
    updated_at: {
      type: "timestamp",
      notNull: false,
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

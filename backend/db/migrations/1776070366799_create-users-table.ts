import { MigrationBuilder, type ColumnDefinitions } from "node-pg-migrate";

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable("users", {
    id: {
      type: "integer GENERATED ALWAYS AS IDENTITY",
      primaryKey: true,
    },
    auth0_sub: { type: "varchar(255)", notNull: true, unique: true },
    username: { type: "text", notNull: true, unique: true },
    email: { type: "text", notNull: true, unique: true },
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

  pgm.sql(`
    CREATE TRIGGER trigger_set_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION set_updated_at();
  `);
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  // Ta bort i omvänd ordning
  pgm.dropTrigger("users", "trigger_set_updated_at");
  pgm.dropTable("users");
}

import { SQL } from "bun";
import { DatabaseError } from "./errors/errors";

const connectionString = Bun.env.DATABASE_URL;

if (!connectionString) {
  throw new DatabaseError({
    message: "DATABASE_URL is not set in environment variables",
  });
}

const db = new SQL(connectionString);

export default db;

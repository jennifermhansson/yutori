import db from "../../db";
import { BaseError, DatabaseError } from "../../errors/errors";
import { mapPostgresError } from "../../errors/helpers";
import { mapRowToDailyCheckIn, toDailyCheckInDbObject } from "./mapper";
import type {
  CreateDailyCheckInInput,
  DailyCheckIn,
  DailyCheckInRow,
} from "./types";

export async function create(
  input: CreateDailyCheckInInput,
): Promise<DailyCheckIn> {
  try {
    const data = toDailyCheckInDbObject(input);

    const rows = await db<DailyCheckInRow[]>`
      INSERT INTO daily_check_ins ${db(data)}
      RETURNING *
    `;

    const [row] = rows;

    if (!row) {
      throw new DatabaseError({ message: "No row returned" });
    }

    return mapRowToDailyCheckIn(row);
  } catch (error) {
    if (error instanceof BaseError) {
      throw error;
    }

    throw mapPostgresError(error);
  }
}

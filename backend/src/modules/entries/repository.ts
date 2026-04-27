import db from "../../db";
import { BaseError, DatabaseError } from "../../errors/errors";
import { mapPostgresError } from "../../errors/helpers";
import { mapRowToDailyCheckIn, toDailyCheckInDbObject } from "./mapper";
import type {
  CreateDailyCheckInInput,
  DailyCheckIn,
  DailyCheckInRow,
} from "./types";

export async function insertDailyCheckIn(
  data: Partial<DailyCheckInRow>,
): Promise<DailyCheckIn> {
  try {
    const [row] = await db<DailyCheckInRow[]>`
      INSERT INTO daily_check_ins ${db(data)}
      RETURNING *
    `;

    if (!row) {
      throw new DatabaseError({ message: "No row returned" });
    }

    // TODO[epic=entries]: Move data transformation to service layer
    return mapRowToDailyCheckIn(row);
  } catch (error) {
    if (error instanceof BaseError) {
      throw error;
    }

    throw mapPostgresError(error);
  }
}

export async function getDailyCheckInByDate(
  userId: number,
  date: string | null,
): Promise<DailyCheckInRow | null> {
  try {
    const rows = await db<DailyCheckInRow[]>`
      SELECT *
      FROM daily_check_ins
      WHERE user_id = ${userId}
      AND check_in_date = COALESCE(${date}, CURRENT_DATE)
      LIMIT 1
    `;

    return rows[0] ?? null;
  } catch (error) {
    throw mapPostgresError(error);
  }
}

export async function getAllDailyCheckIns(
  userId: number,
): Promise<DailyCheckInRow[] | null> {
  try {
    const rows = await db<DailyCheckInRow[]>`
    SELECT * from daily_check_ins
    WHERE user_id = ${userId}
    `;

    return rows.length ? rows : null;
  } catch (error) {
    if (error instanceof BaseError) throw error;

    throw mapPostgresError(error);
  }
}

export async function updateDailyCheckInByDate(
  input: CreateDailyCheckInInput,
  date: string | null,
): Promise<DailyCheckIn | null> {
  try {
    // *TODO[epic=entries]: move data transformation to service layer
    const data = toDailyCheckInDbObject(input);

    const rows = await db<DailyCheckInRow[]>`
      UPDATE daily_check_ins
      SET ${db(data)}
      WHERE user_id = ${input.userId}
      AND check_in_date = COALESCE(${date}, CURRENT_DATE)
      RETURNING *
    `;

    const [row] = rows;

    if (!row) {
      return null;
    }

    // *TODO[epic=entries]: move data transformation to service layer
    return mapRowToDailyCheckIn(row);
  } catch (error) {
    if (error instanceof BaseError) {
      throw error;
    }

    throw mapPostgresError(error);
  }
}

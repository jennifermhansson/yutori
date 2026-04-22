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

export async function getTodayByUserId(
  userId: number,
): Promise<DailyCheckInRow | null> {
  const rows = await db<DailyCheckInRow[]>`
    SELECT *
    FROM daily_check_ins
    WHERE user_id = ${userId}
    AND check_in_date = CURRENT_DATE
    LIMIT 1
  `;

  return rows[0] ?? null;
}

export async function getAllCheckInsByUser(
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

export async function updateTodayByUserId(
  input: CreateDailyCheckInInput,
): Promise<DailyCheckIn | null> {
  try {
    const data = toDailyCheckInDbObject(input);

    const rows = await db<DailyCheckInRow[]>`
      UPDATE daily_check_ins
      SET ${db(data)}
      WHERE user_id = ${input.userId}
      AND check_in_date = CURRENT_DATE
      RETURNING *
    `;

    const [row] = rows;

    if (!row) {
      return null;
    }

    return mapRowToDailyCheckIn(row);
  } catch (error) {
    if (error instanceof BaseError) {
      throw error;
    }

    throw mapPostgresError(error);
  }
}

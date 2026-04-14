import db from "../../db";
import { BaseError, DatabaseError } from "../../errors/errors";
import { mapPostgresError } from "../../errors/helpers";
import { mapRowToDailyCheckIn } from "./mapper";
import type {
  CreateDailyCheckInInput,
  DailyCheckIn,
  DailyCheckInRow,
} from "./types";

export async function create(
  input: CreateDailyCheckInInput,
): Promise<DailyCheckIn> {
  try {
    const rows = await db<DailyCheckInRow[]>`
      INSERT INTO daily_check_ins (
        user_id,
        is_healthy,
        sleep_quality,
        has_exercised,
        mood_level,
        check_in_date
      )
      VALUES (
        ${input.userId},
        ${input.isHealthy},
        ${input.sleepQuality},
        ${input.hasExercised},
        ${input.moodLevel},
        ${input.checkInDate ?? new Date().toISOString().slice(0, 10)}
      )
      RETURNING
        id,
        user_id,
        is_healthy,
        sleep_quality,
        has_exercised,
        mood_level,
        check_in_date,
        created_at,
        updated_at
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

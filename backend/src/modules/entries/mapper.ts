import type { DailyCheckIn, DailyCheckInRow } from "./types";

export function mapRowToDailyCheckIn(row: DailyCheckInRow): DailyCheckIn {
  return {
    id: row.id,
    userId: row.user_id,
    isHealthy: row.is_healthy,
    sleepQuality: row.sleep_quality,
    hasExercised: row.has_exercised,
    moodLevel: row.mood_level,
    checkInDate: row.check_in_date,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

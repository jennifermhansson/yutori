import db from "../../db";
import { DatabaseError } from "../../errors/errors";
import { mapPostgresError } from "../../errors/helpers";
import type { CheckInEntity, CheckInEntityCreateInput } from "./types";

export async function insertCheckInByDate(
  data: CheckInEntityCreateInput,
): Promise<CheckInEntity> {
  try {
    const [row] = await db<CheckInEntity[]>`
      INSERT INTO daily_check_ins ${db(data)}
      RETURNING *
    `;

    if (!row) {
      throw new DatabaseError({ message: "No check-in was created" });
    }

    return row;
  } catch (error) {
    throw mapPostgresError(error);
  }
}

export async function getCheckInByDate(
  userId: number,
  date: string | null,
): Promise<CheckInEntity | null> {
  try {
    const [row] = await db<CheckInEntity[]>`
      SELECT *
      FROM daily_check_ins
      WHERE user_id = ${userId}
      AND check_in_date = COALESCE(${date}, CURRENT_DATE)
      LIMIT 1
    `;

    return row ?? null;
  } catch (error) {
    throw mapPostgresError(error);
  }
}

export async function getCheckInsByDateSpan(
  userId: number,
  from: string,
  to: string,
): Promise<CheckInEntity[] | null> {
  try {
    const rows = await db<CheckInEntity[]>`
    SELECT *
    FROM daily_check_ins
    WHERE user_id = ${userId}
    AND check_in_date BETWEEN ${from} AND ${to}
    ORDER BY check_in_date
    `;

    return rows.length ? rows : null;
  } catch (error) {
    throw mapPostgresError(error);
  }
}

export async function getAllCheckIns(
  userId: number,
): Promise<CheckInEntity[] | null> {
  try {
    const rows = await db<CheckInEntity[]>`
    SELECT * from daily_check_ins
    WHERE user_id = ${userId}
    `;

    return rows.length ? rows : null;
  } catch (error) {
    throw mapPostgresError(error);
  }
}

export async function updateCheckInByDate(
  data: Partial<CheckInEntityCreateInput>,
  date: string | null,
): Promise<CheckInEntity | null> {
  try {
    const [row] = await db<CheckInEntity[]>`
      UPDATE daily_check_ins
      SET ${db(data)}
      WHERE user_id = ${data.user_id}
      AND check_in_date = COALESCE(${date}, CURRENT_DATE)
      RETURNING *
    `;

    if (!row) {
      return null;
    }

    return row;
  } catch (error) {
    throw mapPostgresError(error);
  }
}

export async function deleteCheckInByDate(
  userId: number,
  date: string,
): Promise<CheckInEntity | null> {
  try {
    const rows = await db<CheckInEntity[]>`
      DELETE FROM daily_check_ins
      WHERE user_id = ${userId}
      AND check_in_date = ${date}
      RETURNING *
    `;

    return rows[0] ?? null;
  } catch (error) {
    throw mapPostgresError(error);
  }
}

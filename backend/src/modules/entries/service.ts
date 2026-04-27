import type {
  CheckInCreateRequest,
  CheckInPayload,
  CheckInDomain,
  DailyReport,
  CheckInUpdateRequest,
} from "./types";
import * as repository from "./repository";
import { BOOLEAN_CHECK_IN_FIELDS } from "../../utils/constants";
import * as usersService from "../users/service";
import {
  EntryMapper,
  mapRowToDailyCheckIn,
  toDailyCheckInPayload,
  toDailyReport,
} from "./mapper";
import { NotFoundError } from "../../errors/errors";

function normalizeBooleanFields(
  input: CheckInPayload,
): Partial<CheckInPayload> {
  return Object.fromEntries(
    BOOLEAN_CHECK_IN_FIELDS.map((field) => [
      field.key,
      input[field.key] ?? null,
    ]),
  ) as Partial<CheckInPayload>;
}

/**
|--------------------------------------------------
| DailyCheckIns
|--------------------------------------------------
*/

export async function createDailyCheckIn(
  auth0Sub: string,
  body: CheckInCreateRequest,
): Promise<CheckInDomain> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const input = toDailyCheckInPayload(body, user.id);
  const normalizedInput: CheckInPayload = {
    ...input,
    ...normalizeBooleanFields(input),
  };

  const result = await repository.insertDailyCheckIn(
    EntryMapper.toCheckInDbObject(normalizedInput),
  );

  return EntryMapper.toDailyCheckIn(result);
}

export async function updateTodaysCheckIn(
  auth0Sub: string,
  body: CheckInUpdateRequest,
): Promise<CheckInDomain> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const input: CheckInPayload = {
    userId: user.id,
    ...body,
  };

  const normalizedInput: CheckInPayload = {
    ...input,
    ...normalizeBooleanFields(input),
  };

  const updated = await repository.updateDailyCheckInByDate(
    normalizedInput,
    null,
  );

  if (!updated) {
    throw new NotFoundError({
      message: "No daily check-in found for today",
    });
  }

  return updated;
}

/**
|--------------------------------------------------
| Daily Reports
|--------------------------------------------------
*/

export async function getAllReports(
  auth0Sub: string,
): Promise<DailyReport[] | null> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const dailyCheckInRows = await repository.getAllDailyCheckIns(user.id);

  if (!dailyCheckInRows) {
    throw new NotFoundError({ message: "No check-ins found" });
  }

  const dailyCheckIns = dailyCheckInRows.map(
    (row): CheckInDomain => mapRowToDailyCheckIn(row),
  );

  const dailyReports = dailyCheckIns.map(
    (dailyCheckIn): DailyReport => toDailyReport(dailyCheckIn),
  );

  return dailyReports;
}

export async function getTodaysReport(
  auth0Sub: string,
): Promise<DailyReport | null> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const dailyCheckInRow = await repository.getDailyCheckInByDate(user.id, null);

  if (!dailyCheckInRow) {
    return null;
  }

  const dailyCheckIn = mapRowToDailyCheckIn(dailyCheckInRow);
  const { id: _id, userId: _userId, ...todaysReport } = dailyCheckIn;

  return todaysReport;
}

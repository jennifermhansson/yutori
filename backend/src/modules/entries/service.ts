import type {
  CreateDailyCheckInBody,
  CreateDailyCheckInInput,
  DailyCheckIn,
  DailyReport,
  UpdateDailyCheckInInput,
} from "./types";
import * as repository from "./repository";
import { BOOLEAN_CHECK_IN_FIELDS } from "../../utils/constants";
import * as usersService from "../users/service";
import {
  mapRowToDailyCheckIn,
  toCreateDailyCheckInInput,
  toDailyCheckInDbObject,
  toDailyReport,
} from "./mapper";
import { NotFoundError } from "../../errors/errors";

function normalizeBooleanFields(
  input: CreateDailyCheckInInput,
): Partial<CreateDailyCheckInInput> {
  return Object.fromEntries(
    BOOLEAN_CHECK_IN_FIELDS.map((field) => [
      field.key,
      input[field.key] ?? null,
    ]),
  ) as Partial<CreateDailyCheckInInput>;
}

/**
|--------------------------------------------------
| DailyCheckIns
|--------------------------------------------------
*/
export async function createDailyCheckIn(
  auth0Sub: string,
  body: CreateDailyCheckInBody,
): Promise<DailyCheckIn> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const input = toCreateDailyCheckInInput(body, user.id);
  const normalizedInput: CreateDailyCheckInInput = {
    ...input,
    ...normalizeBooleanFields(input),
  };

  const data = toDailyCheckInDbObject(normalizedInput);

  return repository.insertDailyCheckIn(data);
}

export async function updateTodaysCheckIn(
  auth0Sub: string,
  body: UpdateDailyCheckInInput,
): Promise<DailyCheckIn> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const input: CreateDailyCheckInInput = {
    userId: user.id,
    ...body,
  };

  const normalizedInput: CreateDailyCheckInInput = {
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
    (row): DailyCheckIn => mapRowToDailyCheckIn(row),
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

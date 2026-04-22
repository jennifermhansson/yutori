import type {
  CreateDailyCheckInBody,
  CreateDailyCheckInInput,
  DailyCheckIn,
  DailyReport,
  UpdateTodayDailyCheckInInput,
} from "./types";
import * as repository from "./repository";
import { BOOLEAN_CHECK_IN_FIELDS } from "../../utils/constants";
import * as usersService from "../users/service";
import {
  mapRowToDailyCheckIn,
  toCreateDailyCheckInInput,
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

  return repository.insertDailyCheckIn(normalizedInput);
}

export async function getAllReports(
  auth0Sub: string,
): Promise<DailyReport[] | null> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const checkInRows = await repository.getAllCheckInsByUserId(user.id);

  if (!checkInRows) {
    throw new NotFoundError({ message: "No check-ins found" });
  }

  const dailyCheckIns = checkInRows.map(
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

  const dailyCheckInRow = await repository.getCheckInByUserIdAndDate(
    user.id,
    null,
  );

  if (!dailyCheckInRow) {
    return null;
  }

  const dailyCheckIn = mapRowToDailyCheckIn(dailyCheckInRow);
  const { id: _id, userId: _userId, ...todaysReport } = dailyCheckIn;

  return todaysReport;
}

export async function updateTodaysCheckIn(
  auth0Sub: string,
  body: UpdateTodayDailyCheckInInput,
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

  const updated = await repository.updateCheckInByUserIdAndDate(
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

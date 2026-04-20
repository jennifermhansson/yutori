import type {
  CreateDailyCheckInBody,
  CreateDailyCheckInInput,
  DailyCheckIn,
  TodaysDailyReport,
  UpdateTodayDailyCheckInInput,
} from "./types";
import * as repository from "./repository";
import { BOOLEAN_CHECK_IN_FIELDS } from "../../utils/constants";
import * as usersService from "../users/service";
import { mapRowToDailyCheckIn, toCreateDailyCheckInInput } from "./mapper";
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

export async function createDailyReport(
  auth0Sub: string,
  body: CreateDailyCheckInBody,
): Promise<DailyCheckIn> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);
  const input = toCreateDailyCheckInInput(body, user.id);
  const normalizedInput: CreateDailyCheckInInput = {
    ...input,
    ...normalizeBooleanFields(input),
  };

  return repository.create(normalizedInput);
}

export async function getTodaysReport(
  auth0Sub: string,
): Promise<TodaysDailyReport> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const dailyCheckInRow = await repository.getTodayByUserId(user.id);

  if (!dailyCheckInRow) {
    throw new NotFoundError({
      message: "No daily check-in found for today",
    });
  }

  const dailyCheckIn = mapRowToDailyCheckIn(dailyCheckInRow);
  const { id: _id, userId: _userId, ...todaysReport } = dailyCheckIn;

  return todaysReport;
}

export async function updateTodaysReport(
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

  const updated = await repository.updateTodayByUserId(normalizedInput);

  if (!updated) {
    throw new NotFoundError({
      message: "No daily check-in found for today",
    });
  }

  return updated;
}

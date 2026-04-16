import type {
  CreateDailyCheckInBody,
  CreateDailyCheckInInput,
  DailyCheckIn,
} from "./types";
import * as repository from "./repository";
import { BOOLEAN_CHECK_IN_FIELDS } from "../../utils/constants";
import * as usersService from "../users/service";
import { toCreateDailyCheckInInput } from "./mapper";

function normalizeBooleanFields(
  input: CreateDailyCheckInInput,
): Partial<CreateDailyCheckInInput> {
  return Object.fromEntries(
    BOOLEAN_CHECK_IN_FIELDS.map((field) => [
      field.key,
      input[field.key] ?? false,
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

  return repository.create(normalizedInput);
}

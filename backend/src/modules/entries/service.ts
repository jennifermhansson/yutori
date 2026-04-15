import type { CreateDailyCheckInInput, DailyCheckIn } from "./types";
import * as repository from "./repository";
import { BOOLEAN_CHECK_IN_FIELDS } from "../../utils/constants";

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
  input: CreateDailyCheckInInput,
): Promise<DailyCheckIn> {
  const normalizedInput: CreateDailyCheckInInput = {
    ...input,
    ...normalizeBooleanFields(input),
  };

  return repository.create(normalizedInput);
}

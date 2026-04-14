import type { CreateDailyCheckInInput, DailyCheckIn } from "./types";
import * as repository from "./repository";

export async function createDailyCheckIn(
  input: CreateDailyCheckInInput,
): Promise<DailyCheckIn> {
  return repository.create(input);
}

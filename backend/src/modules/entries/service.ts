import type {
  CheckInCreateRequest,
  CheckIn,
  DailyReport,
  CheckInUpdateRequest,
  CheckInCreateInput,
  CheckInUpdateInput,
} from "./types";
import * as repository from "./repository";
import * as usersService from "../users/service";
import { EntryMapper } from "./mapper";
import { NotFoundError } from "../../errors/errors";

/**
|--------------------------------------------------
| DailyCheckIns
|--------------------------------------------------
*/

export async function createCheckIn(
  auth0Sub: string,
  data: CheckInCreateRequest,
  date: string,
): Promise<CheckIn> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const input: CheckInCreateInput = {
    userId: user.id,
    checkInDate: date,
    ...data,
  };

  const result = await repository.insertCheckInByDate(
    EntryMapper.toEntityInput(input),
  );

  return EntryMapper.toDomain(result);
}

export async function updateCheckIn(
  auth0Sub: string,
  data: CheckInUpdateRequest,
  date?: string,
): Promise<CheckIn> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);
  const input: CheckInUpdateInput = {
    userId: user.id,
    ...data,
  };

  const updated = await repository.updateCheckInByDate(
    EntryMapper.toPartialEntityInput(input),
    date ?? null,
  );

  if (!updated) {
    throw new NotFoundError({
      message: "No daily check-in found for today",
    });
  }

  return EntryMapper.toDomain(updated);
}

export async function deleteCheckIn(
  auth0Sub: string,
  date: string,
): Promise<void> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const deleted = await repository.deleteCheckInByDate(user.id, date);

  if (!deleted) {
    throw new NotFoundError({
      message: "No daily check-in found for today",
    });
  }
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

  const checkInEntities = await repository.getAllCheckIns(user.id);

  if (!checkInEntities) {
    throw new NotFoundError({ message: "No check-ins found" });
  }

  const checkIns = checkInEntities.map(
    (row): CheckIn => EntryMapper.toDomain(row),
  );

  const dailyReports = checkIns.map(
    (checkIn): DailyReport => EntryMapper.toDailyReport(checkIn),
  );

  return dailyReports;
}

export async function getReport(
  auth0Sub: string,
  date?: string,
): Promise<DailyReport | null> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const checkInEntity = await repository.getCheckInByDate(
    user.id,
    date ?? null,
  );

  if (!checkInEntity) {
    return null;
  }

  const checkIn = EntryMapper.toDomain(checkInEntity);

  const dailyReport = EntryMapper.toDailyReport(checkIn);

  return dailyReport;
}

export async function getReportsByDateSpan(
  auth0Sub: string,
  from: string,
  to: string,
) {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const checkInEntities = await repository.getCheckInsByDateSpan(
    user.id,
    from,
    to,
  );

  if (!checkInEntities) {
    throw new NotFoundError({ message: "No check-ins found in date span" });
  }

  const checkIns = checkInEntities.map(EntryMapper.toDomain);
  return checkIns.map(EntryMapper.toDailyReport);
}

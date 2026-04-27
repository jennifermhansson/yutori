import type {
  CheckInCreateRequest,
  CheckInDomain,
  DailyReport,
  CheckInUpdateRequest,
  CheckInCreateInput,
  CheckInUpdateInput,
} from "./types";
import * as repository from "./repository";
import * as usersService from "../users/service";
import { CheckInMapper } from "./mapper";
import { NotFoundError } from "../../errors/errors";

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

  const input: CheckInCreateInput = {
    userId: user.id,
    ...body,
  };

  const result = await repository.insertCheckIn(
    CheckInMapper.toEntityInput(input),
  );

  return CheckInMapper.toDomain(result);
}

export async function updateTodaysCheckIn(
  auth0Sub: string,
  body: CheckInUpdateRequest,
): Promise<CheckInDomain> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const input: CheckInUpdateInput = {
    userId: user.id,
    ...body,
  };

  const updated = await repository.updateCheckInByDate(
    CheckInMapper.toPartialEntityInput(input),
    null,
  );

  if (!updated) {
    throw new NotFoundError({
      message: "No daily check-in found for today",
    });
  }

  return CheckInMapper.toDomain(updated);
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
    (row): CheckInDomain => CheckInMapper.toDomain(row),
  );

  const dailyReports = checkIns.map(
    (checkIn): DailyReport => CheckInMapper.toDailyReport(checkIn),
  );

  return dailyReports;
}

export async function getTodaysReport(
  auth0Sub: string,
): Promise<DailyReport | null> {
  const user = await usersService.getUserByAuth0Sub(auth0Sub);

  const checkInEntity = await repository.getCheckInByDate(user.id, null);

  if (!checkInEntity) {
    return null;
  }

  const checkIn = CheckInMapper.toDomain(checkInEntity);

  const dailyReport = CheckInMapper.toDailyReport(checkIn);

  return dailyReport;
}

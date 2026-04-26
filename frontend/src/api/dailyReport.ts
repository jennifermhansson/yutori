import { apiFetch } from "./client";
import type {
  DailyCheckInData,
  DailyCheckInPayload,
} from "../features/daily-check-in/types/dailyCheckIn";

type ApiSuccess<T> = {
  success: boolean;
  data: T;
};

export async function getTodayDailyReport(token: string) {
  const response = await apiFetch<ApiSuccess<DailyCheckInData | null>>(
    "/me/daily-report/today",
    {
      method: "GET",
      token,
    },
  );

  return response.data;
}

export async function createDailyReport(
  token: string,
  payload: DailyCheckInPayload,
) {
  const response = await apiFetch<ApiSuccess<DailyCheckInData>>(
    "/me/daily-report/today",
    {
      method: "POST",
      token,
      body: payload,
    },
  );

  return response.data;
}

export async function updateTodayDailyReport(
  token: string,
  payload: DailyCheckInPayload,
) {
  const response = await apiFetch<ApiSuccess<DailyCheckInData>>(
    "/me/daily-report/today",
    {
      method: "PATCH",
      token,
      body: payload,
    },
  );

  return response.data;
}

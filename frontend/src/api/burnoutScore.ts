import type { DailyCheckInData } from "../features/daily-check-in/types/dailyCheckIn";
import { apiFetch } from "./client";
import type { ApiSuccess } from "./types";

export async function getBurnoutScore(from: string, to: string, token: string) {
  const response = await apiFetch<ApiSuccess<DailyCheckInData[] | null>>(
    `/me/daily-report?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
    {
      method: "GET",
      token,
    },
  );
  return response.data;
}

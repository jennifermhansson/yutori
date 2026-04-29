import { apiFetch } from "./client";
import type {
  DailyCheckInData,
  DailyCheckInPayload,
} from "../features/daily-check-in/types/dailyCheckIn";

type ApiSuccess<T> = {
  success: boolean;
  data: T;
};

export async function getDailyReportByDate(token: string, date: string) {
  const response = await apiFetch<ApiSuccess<DailyCheckInData | null>>(
    `/me/daily-report/${encodeURIComponent(date)}`,
    {
      method: "GET",
      token,
    },
  );
  return response.data;
}

export async function getDailyReportsByDateSpan(
  token: string,
  from: string,
  to: string,
) {
  const response = await apiFetch<ApiSuccess<DailyCheckInData[]>>(
    `/me/daily-report?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
    {
      method: "GET",
      token,
    },
  );

  return response.data;
}

export async function getDailyReportByDate(token: string, date: string) {
  const response = await apiFetch<ApiSuccess<DailyCheckInData | null>>(
    `/me/daily-report/${encodeURIComponent(date)}`,
    {
      method: "GET",
      token,
    },
  );
  return response.data;
}

export async function getDailyReportsByDateSpan(
  token: string,
  from: string,
  to: string,
) {
  const response = await apiFetch<ApiSuccess<DailyCheckInData[]>>(
    `/me/daily-report?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
    {
      method: "GET",
      token,
    },
  );

  return response.data;
}

export async function getAllDailyReports(token: string) {
  const response = await apiFetch<ApiSuccess<DailyCheckInData[]>>(
    "/me/daily-report/all",
    {
      method: "GET",
      token,
    },
  );

  return response.data;
}

export async function createCheckInByDate(
  token: string,
  date: string,
  payload: DailyCheckInPayload,
): Promise<DailyCheckInData> {
  const response = await apiFetch<ApiSuccess<DailyCheckInData>>(
    `/me/daily-report/${encodeURIComponent(date)}`,
    {
      method: "POST",
      token,
      body: payload,
    },
  );
  return response.data;
}

export async function updateCheckInByDate(
  token: string,
  date: string,
  payload: DailyCheckInPayload,
): Promise<DailyCheckInData> {
  const response = await apiFetch<ApiSuccess<DailyCheckInData>>(
    `/me/daily-report/${encodeURIComponent(date)}`,
    {
      method: "PATCH",
      token,
      body: payload,
    },
  );
  return response.data;
}

import { apiFetch } from "./client";
import type {
  DailyCheckInData,
  DailyCheckInPayload,
} from "../features/daily-check-in/types/dailyCheckIn";
import { useQuery } from "@tanstack/react-query";

type ApiSuccess<T> = {
  success: boolean;
  data: T;
};

export async function getTodayDailyReport(
  token: string,
): Promise<DailyCheckInData | null> {
  const response = await apiFetch<ApiSuccess<DailyCheckInData | null>>(
    "/me/daily-report/today",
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

export async function createTodaysCheckIn(
  token: string,
  payload: DailyCheckInPayload,
): Promise<DailyCheckInData> {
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

export async function updateTodaysCheckIn(
  token: string,
  payload: DailyCheckInPayload,
): Promise<DailyCheckInData> {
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

export async function createDailyCheckInByDate(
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

export async function updateDailyCheckInByDate(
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

export const useTodayDailyReport = (token: string) => {
  return useQuery({
    queryKey: ["getTodayDailyReport"],
    queryFn: () => getTodayDailyReport(token),
  });
};

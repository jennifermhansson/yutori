const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

import type { DailyCheckInFormData } from "../types/dailyCheckin";

export async function getTodaysReport(
  accessToken: string,
): Promise<DailyCheckInFormData> {
  const response = await fetch(`${API_BASE_URL}/me/daily-report/today`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Backend sync failed (${response.status})`);
  }

  const json = (await response.json()) as { data: DailyCheckInFormData };
  return json.data;
}

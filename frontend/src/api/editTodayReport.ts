const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

import type { DailyCheckInFormData } from "../types/dailyCheckin";
import type { DailyCheckInPayload } from "../types/dailyCheckin";

export async function editTodaysReport(
  accessToken: string,
  body: DailyCheckInPayload,
): Promise<DailyCheckInFormData> {
  const response = await fetch(`${API_BASE_URL}/me/daily-report/today`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Update failed (${response.status})`);
  }

  const json = (await response.json()) as { data: DailyCheckInFormData };
  return json.data;
}

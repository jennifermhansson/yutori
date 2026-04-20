import type {
  DailyCheckInFormData,
  DailyCheckInPayload,
} from "../types/dailyCheckin";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

export async function createTodaysReport(
  accessToken: string,
  formData: DailyCheckInPayload,
): Promise<DailyCheckInFormData> {
  const response = await fetch(`${API_BASE_URL}/me/daily-report/today`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Backend sync failed (${response.status}): ${errorBody}`);
  }

  const json = (await response.json()) as { data: DailyCheckInFormData };
  return json.data;
}

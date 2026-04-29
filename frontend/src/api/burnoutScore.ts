import type { BurnoutScorePoint } from "../features/daily-check-in/types/burnoutScore";
import { apiFetch } from "./client";
import type { ApiSuccess } from "./types";

export async function getBurnoutScore(range: string, token: string) {
  const response = await apiFetch<ApiSuccess<BurnoutScorePoint[] | null>>(
    `/me/daily-report/:date=?range=${range}`,
    {
      method: "GET",
      token,
    },
  );
  return response.data;
}

import type { BurnoutScorePoint } from "../features/daily-check-in/types/burnoutScore";
import { apiFetch } from "./client";
import type { ApiSuccess } from "./types";

export async function getBurnoutScore(from: string, to: string, token: string) {
  const response = await apiFetch<ApiSuccess<BurnoutScorePoint[] | null>>(
    `/me/daily-report?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
    {
      method: "GET",
      token,
    },
  );
  return response.data;
}

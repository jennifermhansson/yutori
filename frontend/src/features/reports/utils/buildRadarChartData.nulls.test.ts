import { it, expect } from "vitest";
import { buildRadarChartData } from "./buildRadarChartData";
import type { DailyCheckInData } from "../../daily-check-in/types/dailyCheckIn";

it("returns Sleep score 0 when sleepHours and sleepRating are null", () => {
  const entry = {
    checkInDate: "2024-01-01",
    sleepHours: null,
    sleepRating: null,
  } as DailyCheckInData;

  const radar = buildRadarChartData(entry);
  const sleep = radar.find((p) => p.metric === "Sleep");
  expect(sleep).toBeDefined();
  expect(sleep!.score).toBe(0);
});

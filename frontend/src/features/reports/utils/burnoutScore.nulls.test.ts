import { it, expect } from "vitest";
import { calculateBurnoutScore } from "./burnoutScoreCalculator";
import type { DailyCheckInData } from "../../daily-check-in/types/dailyCheckIn";

it("handles null sleep values in calculateBurnoutScore", () => {
  const entry = {
    checkInDate: "2024-01-01",
    sleepHours: null,
    sleepRating: null,
  } as DailyCheckInData;

  const result = calculateBurnoutScore([entry]);

  expect(result).toEqual([{ date: "2024-01-01", burnoutScore: 0 }]);
});

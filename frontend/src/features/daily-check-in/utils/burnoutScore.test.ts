import { describe, it, expect } from "vitest";
import {
  limitScore,
  calculateBurnoutScore,
} from "../../reports/utils/burnoutScoreCalculator.ts";
import type { DailyCheckInData } from "../types/dailyCheckIn";

const mockEntry = {
  checkInDate: "2024-01-01",
  sleepHours: 8,
  sleepRating: 5,
} as DailyCheckInData;

describe("limitScore", () => {
  it("returns 100 if value is over 100", () => {
    expect(limitScore(150)).toBe(100);
  });

  it("returns 0 if value is negative", () => {
    expect(limitScore(-50)).toBe(0);
  });

  it("returns the same value if it is between 0 and 100", () => {
    expect(limitScore(50)).toBe(50);
  });

  it("rounds decimals to whole numbers", () => {
    expect(limitScore(50.7)).toBe(51);
  });

  it("returns 0 if value is 0", () => {
    expect(limitScore(0)).toBe(0);
  });
});

describe("calculateBurnoutScore", () => {
  it("returns empty array if data is null", () => {
    expect(calculateBurnoutScore(null)).toEqual([]);
  });

  it("returns correct date and burnoutScore", () => {
    const result = calculateBurnoutScore([mockEntry]);
    expect(result).toEqual([
      { date: "2024-01-01", burnoutScore: expect.any(Number) },
    ]);
  });
});

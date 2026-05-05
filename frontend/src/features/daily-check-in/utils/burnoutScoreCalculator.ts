import dayjs from "dayjs";
import type { DailyCheckInData } from "../types/dailyCheckIn";

export function getDateRange(range: string): { from: string; to: string } {
  const today = dayjs();
  const to = today.format("YYYY-MM-DD");

  let from: string;
  if (range === "7d") {
    from = today.subtract(7, "day").format("YYYY-MM-DD");
  } else {
    from = today.subtract(30, "day").format("YYYY-MM-DD");
  }

  return { from, to };
}

export function calculateScoreFromEntry(entry: DailyCheckInData): number {
  // Burnout score calculation logic
  // Higher score = more burned out (0-100)
  let score = 50; // baseline

  // Subtract points for positive indicators
  if (entry.didWalk) score -= 5;
  if (entry.didWorkout) score -= 10;
  if (entry.feelsFocused) score -= 5;
  if (entry.feelsCalm) score -= 5;

  // Add points for negative indicators
  if (entry.hasInsomnia) score += 10;
  if (entry.feelsStressed) score += 15;
  if (entry.feelsAnxious) score += 10;
  if (entry.feelsDrained) score += 10;

  return Math.min(100, Math.max(0, score)); // Clamp 0-100
}

export function calculateBurnoutScore(
  data: DailyCheckInData[] | null,
): { date: string; burnoutScore: number }[] {
  if (!data) return [];

  return data.map((entry) => ({
    date: entry.checkInDate,
    burnoutScore: calculateScoreFromEntry(entry),
  }));
}

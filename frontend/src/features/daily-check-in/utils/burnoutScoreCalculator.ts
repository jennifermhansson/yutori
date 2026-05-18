import type { DailyCheckInData } from "../types/dailyCheckIn";
import { BOOLEAN_FIELD_GROUPS } from "../constants/dailyCheckInFields";
import { getDateRange as getDateRangeFromFormatter } from "./dateFormatter";

export function getDateRange(range: "1d" | "7d" | "30d"): {
  from: string;
  to: string;
} {
  return getDateRangeFromFormatter(range);
}

const BASE_SCORE = 100;

function scoreSum(score: number): number {
  return Math.min(100, Math.max(0, score));
}

function calculateSleepScoreImpact(entry: DailyCheckInData): number {
  let scoreImpact = 0;

  if (entry.sleepHours < 6) {
    scoreImpact += 15;
  } else if (entry.sleepHours < 7) {
    scoreImpact += 8;
  } else if (entry.sleepHours <= 9) {
    scoreImpact -= 8;
  } else if (entry.sleepHours > 10) {
    scoreImpact += 5;
  }

  if (entry.sleepRating <= 2) {
    scoreImpact += 15;
  } else if (entry.sleepRating <= 4) {
    scoreImpact += 5;
  } else if (entry.sleepRating >= 5) {
    scoreImpact -= 8;
  }

  return scoreImpact;
}

export function calculateScoreFromEntry(entry: DailyCheckInData): number {
  const booleanScoreImpact = BOOLEAN_FIELD_GROUPS.flatMap(
    (group) => group.fields,
  ).reduce((total, field) => {
    if (!field.scoreImpact) return total;

    return entry[field.name] ? total + field.scoreImpact : total;
  }, 0);

  const sleepScoreImpact = calculateSleepScoreImpact(entry);

  return scoreSum(BASE_SCORE + booleanScoreImpact + sleepScoreImpact);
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

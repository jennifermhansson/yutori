import type { DailyCheckInData } from "../types/dailyCheckIn";
import { BOOLEAN_FIELD_GROUPS } from "../constants/dailyCheckInFields";
import { getDateRange as getDateRangeFromFormatter } from "./dateFormatter";

export function getDateRange(range: "1d" | "7d" | "30d"): {
  from: string;
  to: string;
} {
  return getDateRangeFromFormatter(range);
}

const BASE_VALUE = 100;

function calculateSleepScoreImpact(entry: DailyCheckInData): number {
  let scoreImpact = 0;

  if (entry.sleepHours < 5) {
    scoreImpact += 25;
  } else if (entry.sleepHours < 6) {
    scoreImpact += 15;
  } else if (entry.sleepHours < 7) {
    scoreImpact += 5;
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
function limitScore(score: number): number {
  return Math.min(100, Math.max(0, Math.round(score)));
}

export function calculateScoreFromEntry(entry: DailyCheckInData): number {
  const allFields = BOOLEAN_FIELD_GROUPS.flatMap((group) => group.fields);

  const fieldImpact = allFields.reduce((total, field) => {
    if (entry[field.name] !== true || !field.scoreImpact) {
      return total;
    }

    return total + field.scoreImpact;
  }, 0);

  const sleepImpact = calculateSleepScoreImpact(entry);

  const result = (fieldImpact + sleepImpact) / BASE_VALUE;
  const percentage = result * 100;

  return limitScore(percentage);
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

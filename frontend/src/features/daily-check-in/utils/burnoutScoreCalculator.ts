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

// Säkerställer att score alltid ligger mellan 0 och 100.
// Rundar även av decimaler till heltal för UI/grafer.
export function limitScore(score: number): number {
  return Math.min(100, Math.max(0, Math.round(score)));
}

// Räknar ut sömnens påverkan på burnoutscore.
// Dålig sömn ger pluspoäng, bra sömn drar ner score.
function calculateSleepScoreImpact(entry: DailyCheckInData): number {
  let scoreImpact = 0;

  const { sleepHours } = entry;

  if (sleepHours != null) {
    if (sleepHours < 5) scoreImpact += 25;
    else if (sleepHours < 6) scoreImpact += 15;
    else if (sleepHours < 7) scoreImpact += 5;
    else if (sleepHours <= 9) scoreImpact -= 8;
    else if (sleepHours > 10) scoreImpact += 5;
  }

  const { sleepRating } = entry;
  if (sleepRating != null) {
    if (sleepRating <= 2) scoreImpact += 15;
    else if (sleepRating <= 4) scoreImpact += 5;
    else if (sleepRating >= 5) scoreImpact -= 8;
  }

  return scoreImpact;
}

// Räknar ut burnoutscore för en enskild daily check-in.
// Positiva värden minskar risk och negativa värden ökar risk.
export function calculateScoreFromEntry(entry: DailyCheckInData): number {
  const allFields = BOOLEAN_FIELD_GROUPS.flatMap((group) => group.fields);

  // Summerar alla boolean-fält som användaren markerat som true.
  // Negativa values ökar risk, positiva values minskar risk.
  const fieldImpact = allFields.reduce((total, field) => {
    if (entry[field.name] !== true || !field.scoreImpact) {
      return total;
    }

    return total + field.scoreImpact;
  }, 0);

  const sleepImpact = calculateSleepScoreImpact(entry);

  // Kombinerar field scores (booleanfälten) och sleep scores till ett slutvärde.
  // Formeln konverteras sedan till procent enligt algoritmen.
  const result = (fieldImpact + sleepImpact) / BASE_VALUE;

  const percentage = result * 100;

  return limitScore(percentage);
}

// Mapper om backend-data till grafvänligt format.
// Varje dag får ett datum och ett färdigt burnoutscore.
export function calculateBurnoutScore(
  data: DailyCheckInData[] | null,
): { date: string; burnoutScore: number }[] {
  if (!data) return [];

  return data.map((entry) => ({
    date: entry.checkInDate,
    burnoutScore: calculateScoreFromEntry(entry),
  }));
}

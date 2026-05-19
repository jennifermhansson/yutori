import type { DailyCheckInInsightData } from "../types/insights";

const MIN_DAYS_FOR_INSIGHTS = 3;
const RECENT_HABIT_DAYS = 7;

export function countTrue<T>(items: T[], field: keyof T): number {
  return items.filter((item) => item[field] === true).length;
}

export function average(values: (number | null | undefined)[]): number | null {
  const validValues = values.filter(
    (value): value is number => typeof value === "number",
  );

  if (validValues.length === 0) return null;

  return (
    validValues.reduce((sum, value) => sum + value, 0) / validValues.length
  );
}
function hasEnoughData(checkIns: DailyCheckInInsightData[]): boolean {
  return checkIns.length >= MIN_DAYS_FOR_INSIGHTS;
}

// OBS denna måste skrivas om när algoritmen är klar!
export function hasHighBurnoutRisk(
  checkIns: DailyCheckInInsightData[],
): boolean {
  if (!hasEnoughData(checkIns)) return false;

  const averageScore = average(checkIns.map((item) => item.burnoutScore));

  return averageScore !== null && averageScore < 60;
}

export function hasLowSleepTrend(checkIns: DailyCheckInInsightData[]): boolean {
  if (!hasEnoughData(checkIns)) return false;

  const averageSleepHours = average(checkIns.map((item) => item.sleepHours));
  const averageSleepRating = average(checkIns.map((item) => item.sleepRating));

  return (
    (averageSleepHours !== null && averageSleepHours < 6.5) ||
    (averageSleepRating !== null && averageSleepRating <= 2.5)
  );
}

export function hasStressTrend(checkIns: DailyCheckInInsightData[]): boolean {
  if (!hasEnoughData(checkIns)) return false;

  const stressOrAnxiousDays = checkIns.filter(
    (item) => item.feelsStressed === true || item.feelsAnxious === true,
  ).length;

  return stressOrAnxiousDays >= 3;
}

export function hasTiredTrend(checkIns: DailyCheckInInsightData[]): boolean {
  if (!hasEnoughData(checkIns)) return false;

  return countTrue(checkIns, "feelsTired") >= 3;
}

export function hasLowFocusTrend(checkIns: DailyCheckInInsightData[]): boolean {
  if (!hasEnoughData(checkIns)) return false;

  return countTrue(checkIns, "feelsUnfocused") >= 2;
}

export function hasLowRecoveryTrend(
  checkIns: DailyCheckInInsightData[],
): boolean {
  if (!hasEnoughData(checkIns)) return false;

  const recoveryActions = checkIns.reduce((total, item) => {
    const actions = [item.didWalk, item.didWorkout, item.didReflection].filter(
      Boolean,
    ).length;

    return total + actions;
  }, 0);

  return recoveryActions <= 3;
}

export function hasPositiveHabitTrend(
  checkIns: DailyCheckInInsightData[],
): boolean {
  const recent = checkIns.slice(-RECENT_HABIT_DAYS);

  if (recent.length < MIN_DAYS_FOR_INSIGHTS) return false;

  const positiveDays = recent.filter(
    (entry) =>
      entry.didWalk === true ||
      entry.didWorkout === true ||
      entry.didReflection === true ||
      entry.didOneChore === true ||
      entry.didOneImportantTask === true,
  ).length;

  return positiveDays >= 5;
}

import type { DailyCheckInData } from "../types/insights";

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

export function hasLowSleepTrend(checkIns: DailyCheckInData[]): boolean {
  const averageSleepHours = average(checkIns.map((item) => item.sleepHours));
  const averageSleepRating = average(checkIns.map((item) => item.sleepRating));

  return (
    (averageSleepHours !== null && averageSleepHours < 6.5) ||
    (averageSleepRating !== null && averageSleepRating <= 2.5)
  );
}

export function hasStressTrend(checkIns: DailyCheckInData[]): boolean {
  const stressedDays = countTrue(checkIns, "feelsStressed");
  const anxiousDays = countTrue(checkIns, "feelsAnxious");

  return stressedDays + anxiousDays >= 3;
}

export function hasTiredTrend(checkIns: DailyCheckInData[]): boolean {
  return countTrue(checkIns, "feelsTired") >= 3;
}

export function hasLowFocusTrend(checkIns: DailyCheckInData[]): boolean {
  return countTrue(checkIns, "feelsFocused") <= 2;
}

export function hasLowRecoveryTrend(checkIns: DailyCheckInData[]): boolean {
  const walks = countTrue(checkIns, "didWalk");
  const workouts = countTrue(checkIns, "didWorkout");
  const reflections = countTrue(checkIns, "didReflection");

  return walks + workouts + reflections <= 3;
}

export function hasPositiveHabitTrend(checkIns: DailyCheckInData[]): boolean {
  const recent = checkIns.slice(-5);

  const positiveDays = recent.filter(
    (entry) =>
      entry.didWalk ||
      entry.didWorkout ||
      entry.didReflection ||
      entry.didOneChore ||
      entry.didOneImportantTask,
  ).length;

  return positiveDays >= 4;
}

export function hasHighBurnoutRisk(checkIns: DailyCheckInData[]): boolean {
  const averageScore = average(checkIns.map((item) => item.burnoutScore));

  return averageScore !== null && averageScore < 60;
}

export type SleepInputMode = "hours" | "time-range";

export function calculateSleepHoursFromRange(
  from: string,
  to: string,
): number | null {
  if (!from || !to) return null;

  const [fromHour, fromMinute] = from.split(":").map(Number);
  const [toHour, toMinute] = to.split(":").map(Number);

  if (
    Number.isNaN(fromHour) ||
    Number.isNaN(fromMinute) ||
    Number.isNaN(toHour) ||
    Number.isNaN(toMinute)
  ) {
    return null;
  }

  const fromTotal = fromHour * 60 + fromMinute;
  let toTotal = toHour * 60 + toMinute;

  // hantera natt (t.ex. 23:00 → 07:00)
  if (toTotal <= fromTotal) {
    toTotal += 24 * 60;
  }

  const diffMinutes = toTotal - fromTotal;

  const hours = diffMinutes / 60;

  return Math.round(hours);
}

export function resolveSleepHours(
  mode: SleepInputMode,
  hoursInput: number | null,
  from: string,
  to: string,
): number | null {
  if (mode === "hours") {
    if (hoursInput === null || hoursInput <= 0) return null;
    return Math.round(hoursInput);
  }

  return calculateSleepHoursFromRange(from, to);
}

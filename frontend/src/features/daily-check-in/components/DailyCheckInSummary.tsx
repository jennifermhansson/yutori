import type { DailyCheckInData } from "../types/dailyCheckIn";

type Props = {
  checkIn: DailyCheckInData;
};

// Shows a summary of todays check-in data

function formatBoolean(value: boolean | null) {
  if (value === null) return "Not set";
  return value ? "Yes" : "No";
}

export default function DailyCheckInSummary({ checkIn }: Props) {
  return (
    <ul className="space-y-1">
      <li>Sleep: {checkIn.sleepHours}h</li>
      <li>Rating: {checkIn.sleepRating}</li>
      <li>Walked: {formatBoolean(checkIn.didWalk)}</li>
      <li>Workout: {formatBoolean(checkIn.didWorkout)}</li>
      <li>Reflection: {formatBoolean(checkIn.didReflection)}</li>
      <li>Sick: {formatBoolean(checkIn.isSick)}</li>
    </ul>
  );
}

import { PieChart } from '@mantine/charts';
import type { DailyCheckInData } from "../types/dailyCheckIn";

type Props = {
  checkIn: DailyCheckInData;
};

function formatBoolean(value: boolean | null) {
  if (value === null) return "Not set";
  return value ? "Yes" : "No";
}

export default function DailyCheckInSummary({ checkIn }: Props) {
  return (
    <div>
      <PieChart
      data={[
        { name: 'Sleept', value: checkIn.sleepHours ||0 , color: 'lime' },
        { name: 'Awake', value: 100, color: 'gray.6' },
      ]}
    />
     
      <ul className="space-y-1">
        <li>Sleep: {checkIn.sleepHours}h</li>
        <li>Rating: {checkIn.sleepRating}</li>
        <li>Walked: {formatBoolean(checkIn.didWalk)}</li>
        <li>Workout: {formatBoolean(checkIn.didWorkout)}</li>
        <li>Reflection: {formatBoolean(checkIn.didReflection)}</li>
        <li>Sick: {formatBoolean(checkIn.isSick)}</li>
      </ul>

    </div>
  );
}

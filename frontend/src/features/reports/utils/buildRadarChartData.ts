import type { DailyCheckInData } from "../../daily-check-in/types/dailyCheckIn";

export type RadarPoint = {
  metric: string;
  score: number;
};

function average(values: Array<number | null | undefined>) {
  const presentValues = values.filter(
    (value): value is number => value != null,
  );

  if (presentValues.length === 0) return 0;

  return (
    presentValues.reduce((sum, value) => sum + value, 0) / presentValues.length
  );
}

function booleanScore(value: boolean | null) {
  return value ? 1 : 0;
}

/**
|--------------------------------------------------
| * Builds radar chart data from a daily check-in entry.
| * Organizes health metrics into 5 categories: Sleep, Habits, Conditions, Symptoms, and Feelings.
|--------------------------------------------------
*/
export function buildRadarChartData(checkIn: DailyCheckInData): RadarPoint[] {
  return [
    {
      metric: "Sleep",
      score: average([
        checkIn.sleepHours == null ? null : Math.min(checkIn.sleepHours, 10),
        checkIn.sleepRating == null
          ? null
          : Math.min(checkIn.sleepRating * 2, 10),
      ]),
    },
    {
      metric: "Habits",
      score:
        average([
          booleanScore(checkIn.didWalk),
          booleanScore(checkIn.didWorkout),
          booleanScore(checkIn.didReflection),
          booleanScore(checkIn.didOneImportantTask),
          booleanScore(checkIn.didOneChore),
        ]) * 10,
    },
    {
      metric: "Conditions",
      score:
        (1 -
          average([
            booleanScore(checkIn.isSick),
            booleanScore(checkIn.hasHangover),
          ])) *
        10,
    },
    {
      metric: "Symptoms",
      score:
        (1 -
          average([
            booleanScore(checkIn.hasInsomnia),
            booleanScore(checkIn.hasFatigue),
            booleanScore(checkIn.hasHeadache),
            booleanScore(checkIn.hasMigraine),
            booleanScore(checkIn.hasBrainfog),
            booleanScore(checkIn.hasCravings),
          ])) *
        10,
    },
    {
      metric: "Feelings",
      score:
        average([
          booleanScore(checkIn.feelsFocused),
          booleanScore(checkIn.feelsExcited),
          booleanScore(checkIn.feelsHappy),
          booleanScore(checkIn.feelsEnergetic),
          booleanScore(checkIn.feelsInspired),
          booleanScore(checkIn.feelsCalm),
          booleanScore(checkIn.feelsConfident),
          booleanScore(checkIn.feelsDrivenMotivated),
          booleanScore(checkIn.feelsOptimisticUplifted),
          1 - booleanScore(checkIn.feelsAnxious),
          1 - booleanScore(checkIn.feelsStressed),
          1 - booleanScore(checkIn.feelsUnfocused),
          1 - booleanScore(checkIn.feelsTired),
          1 - booleanScore(checkIn.feelsNumb),
          1 - booleanScore(checkIn.feelsDrained),
          1 - booleanScore(checkIn.feelsIrritable),
          1 - booleanScore(checkIn.feelsWithdrawnIsolated),
          1 - booleanScore(checkIn.feelsSelfCritical),
          1 - booleanScore(checkIn.feelsGuilty),
          1 - booleanScore(checkIn.feelsObsessiveThoughts),
        ]) * 10,
    },
  ];
}

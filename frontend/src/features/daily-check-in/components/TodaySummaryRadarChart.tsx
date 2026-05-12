import { RadarChart } from "@mantine/charts";
import { useMemo } from "react";
import type { DailyCheckInData } from "../types/dailyCheckIn";

type Props = {
  checkIn: DailyCheckInData;
};

type RadarPoint = {
  metric: string;
  score: number;
};

function average(values: number[]) {
  if (values.length === 0) return 0;

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function booleanScore(value: boolean | null) {
  return value ? 1 : 0;
}

function buildRadarData(checkIn: DailyCheckInData): RadarPoint[] {
  return [
    {
      metric: "Sleep",
      score: average([
        Math.min(checkIn.sleepHours, 10),
        Math.min(checkIn.sleepRating * 2, 10),
      ]),
    },
    {
      metric: "Habits",
      score: average([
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
        ]) *
        10,
    },
  ];
}

export function TodaySummaryRadarChart({ checkIn }: Props) {
  const radarData = useMemo(() => buildRadarData(checkIn), [checkIn]);

  return (
    <RadarChart
      h={260}
      data={radarData}
      dataKey="metric"
      series={[{ name: "score", color: "indigo.6", opacity: 0.35 }]}
      withDots
      gridColor="var(--mantine-color-gray-3)"
      polarAngleAxisProps={{
        tick: { fontSize: "0.8rem", fill: "var(--mantine-color-dimmed)" },
      }}
    />
  );
}
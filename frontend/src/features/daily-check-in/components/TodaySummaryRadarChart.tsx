import { useMemo } from "react";
import { RadarChart } from "@mantine/charts";
import type { DailyCheckInData } from "../types/dailyCheckIn";
import { buildRadarGraphData } from "../utils/buildRadarGraphData";

type Props = {
  checkIn: DailyCheckInData;
};

export function TodaySummaryRadarChart({ checkIn }: Props) {
  const radarData = useMemo(() => buildRadarGraphData(checkIn), [checkIn]);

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
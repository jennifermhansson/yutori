import { useMemo } from "react";
import { RadarChart } from "@mantine/charts";
import type { DailyCheckInData } from "../types/dailyCheckIn";
import { buildRadarChartData } from "../utils/buildRadarChartData";

type Props = {
  checkIn: DailyCheckInData;
};

export function TodaySummaryRadarChart({ checkIn }: Props) {
  const radarData = useMemo(() => buildRadarChartData(checkIn), [checkIn]);

  return (
    <RadarChart
      data={radarData}
      dataKey="metric"
      series={[{ name: "score", color: "indigo.6", opacity: 0.35 }]}
      withDots
      gridColor="var(--mantine-color-gray-3)"
      // withTooltip
      // withPolarAngleAxis={false}
      // withLegend

      polarAngleAxisProps={{
        tickSize: 1,
        tick: {
          fontSize: "0.4rem",
          fill: "var(--mantine-color-gray-10)",
        },
      }}
    />
  );
}

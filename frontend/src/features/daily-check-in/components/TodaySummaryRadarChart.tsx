import { useMemo } from "react";
import { RadarChart } from "@mantine/charts";
import type { DailyCheckInData } from "../types/dailyCheckIn";
import { buildRadarChartData } from "../utils/buildRadarGraphData";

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
      withTooltip
      withLegend
      withPolarAngleAxis
      withPolarRadiusAxis
    />
  );
}

import { useMemo } from "react";
import { RadarChart } from "@mantine/charts";
import type { DailyCheckInData } from "../../daily-check-in/types/dailyCheckIn";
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
      series={[
        {
          name: "score",
          color: "var(--button-border-color)",
          opacity: 0.35,
        },
      ]}
      withDots
      gridColor="var(--button-border-color)"
      radarChartProps={{
        margin: { right: 16, left: 16 },
      }}
      polarAngleAxisProps={{
        tickSize: 1,
        tick: {
          fontSize: "0.45rem",
          fill: "var(--button-border-color)",
        },
      }}
    />
  );
}

import { Loader, Stack, Text } from "@mantine/core";
import { useBurnoutScoreData } from "../hooks/useBurnoutScoreData";
import { BurnoutRadarGraph } from "./BurnoutScoreGraph";
import {
  type BurnoutScorePoint,
  type DateRange,
} from "../types/burnoutScore";
import { subtractDays, toApiDate } from "../utils/dateFormatter";

type Props = {
  accessToken: string;
  range: Extract<DateRange, "7d" | "30d">;
};

function padToLastNDays(
  entries: BurnoutScorePoint[],
  n: number,
): BurnoutScorePoint[] {
  const today = new Date();
  const byDate = new Map(
    entries.map((e) => [toApiDate(e.date), e.burnoutScore]),
  );

  return Array.from({ length: n }, (_, i) => {
    const date = subtractDays(today, n - 1 - i);
    return { date, burnoutScore: byDate.get(date) ?? 0 };
  });
}

export function BurnoutTrendView({ accessToken, range }: Props) {
  const { chartData, isLoading, error } = useBurnoutScoreData(
    range,
    accessToken,
  );

  if (isLoading) {
    return (
      <Stack w="100%" align="center" justify="center" h="350px">
        <Loader />
      </Stack>
    );
  }

  if (error) {
    return <Text c="red">Failed to load burnout trend</Text>;
  }

  const days = range === "7d" ? 7 : 30;

  return <BurnoutRadarGraph data={padToLastNDays(chartData, days)} />;
}

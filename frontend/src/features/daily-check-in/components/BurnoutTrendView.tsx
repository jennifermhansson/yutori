import { Loader, Stack, Text } from "@mantine/core";
import dayjs from "dayjs";
import { useAllBurnoutScores } from "../hooks/useAllBurnoutScores";
import { BurnoutRadarGraph } from "./BurnoutScoreGraph";
import { type BurnoutScorePoint, type DateRange } from "../types/burnoutScore";
import { API_DATE_FORMAT, toApiDate } from "../utils/dateFormatter";

type Props = {
  accessToken: string;
  range: Extract<DateRange, "7d" | "30d">;
  onVisibleRangeChange?: (startDate: string, endDate: string) => void;
};

function buildFullHistory(
  entries: BurnoutScorePoint[],
  minDays: number,
): BurnoutScorePoint[] {
  const todayKey = toApiDate(new Date());
  const byDate = new Map(
    entries.map((e) => [toApiDate(e.date), e.burnoutScore]),
  );

  const sortedKeys = entries.map((e) => toApiDate(e.date)).sort();
  const firstKey = sortedKeys[0];

  // Always span at least `minDays` ending today so the visible window stays
  // full in the chart, even when the user has fewer entries. Older days
  // before the first entry render as 0.
  const minStart = dayjs(todayKey).subtract(minDays - 1, "day");
  const firstEntryStart = firstKey ? dayjs(firstKey) : minStart;
  const startDate = firstEntryStart.isBefore(minStart)
    ? firstEntryStart
    : minStart;
  const endDate = dayjs(todayKey);

  const totalDays = endDate.diff(startDate, "day") + 1;
  return Array.from({ length: totalDays }, (_, i) => {
    const date = startDate.add(i, "day").format(API_DATE_FORMAT);
    return { date, burnoutScore: byDate.get(date) ?? 0 };
  });
}

export function BurnoutTrendView({
  accessToken,
  range,
  onVisibleRangeChange,
}: Props) {
  const { chartData, isLoading, error } = useAllBurnoutScores(accessToken);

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

  const barsPerView = range === "7d" ? 7 : 30;
  const data = buildFullHistory(chartData, barsPerView);

  return (
    <BurnoutRadarGraph
      data={data}
      barsPerView={barsPerView}
      onVisibleRangeChange={onVisibleRangeChange}
    />
  );
}

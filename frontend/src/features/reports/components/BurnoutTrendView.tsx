import { Center, Loader, Stack, Text } from "@mantine/core";
import { useMemo } from "react";
import { useBurnoutScoreData } from "../hooks/useBurnoutScoreData";
import { BurnoutRadarGraph } from "./BurnoutScoreGraph";
import {
  daysPerDateRange,
  rangeLabels,
  type BurnoutScorePoint,
  type DateRange,
} from "../types/burnoutScore";
import {
  getDateRange,
  getTodayDateKey,
  subtractDays,
  toApiDate,
} from "../../daily-check-in/utils/dateFormatter";

type Props = {
  accessToken: string;
  range: Extract<DateRange, "7d" | "30d">;
};

function padToLastNDays(
  entries: BurnoutScorePoint[],
  n: number,
): BurnoutScorePoint[] {
  const today = getTodayDateKey();
  const byDate = new Map(
    entries.map((e) => [toApiDate(e.date), e.burnoutScore]),
  );

  return Array.from({ length: n }, (_, i) => {
    const date = subtractDays(today, n - 1 - i);
    return { date, burnoutScore: byDate.get(date) ?? 0 };
  });
}

export function BurnoutTrendView({ accessToken, range }: Props) {
  const { chartData, isLoading, error } = useBurnoutScoreData(accessToken);

  const displayRange = rangeLabels[range];

  const { filteredData, paddedData } = useMemo(() => {
    const { from, to } = getDateRange(range);

    const filteredData = chartData.filter((entry) => {
      const dateKey = toApiDate(entry.date);
      return dateKey >= from && dateKey <= to;
    });

    const paddedData = padToLastNDays(filteredData, daysPerDateRange[range]);
    return { filteredData, paddedData };
  }, [chartData, range]);

  if (isLoading && filteredData.length === 0) {
    return (
      <Stack
        w="100%"
        align="center"
        justify="center"
        h="350px"
      >
        <Loader color="var(--icon-color)" />{" "}
      </Stack>
    );
  }

  if (error) {
    return <Text c="red">Failed to load burnout trend</Text>;
  }

  if (filteredData.length === 0) {
    return (
      <Center>
        <Text c="dimmed">No entries for the last {displayRange}.</Text>
      </Center>
    );
  }

  return <BurnoutRadarGraph data={paddedData} />;
}

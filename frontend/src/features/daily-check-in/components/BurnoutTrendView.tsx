import { Button, Center, Loader, Stack, Text } from "@mantine/core";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useBurnoutScoreData } from "../hooks/useBurnoutScoreData";
import { BurnoutRadarGraph } from "./BurnoutScoreGraph";
import {
  rangeLabels,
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
  const navigate = useNavigate();
  const { chartData, isLoading, error } = useBurnoutScoreData(accessToken);

  const displayRange = rangeLabels[range];

  const visibleChartData = useMemo(() => {
    const days = range === "7d" ? 7 : 30;
    const sliced = range === "7d" ? chartData.slice(-7) : chartData;
    return padToLastNDays(sliced, days);
  }, [chartData, range]);

  if (isLoading && chartData.length === 0) {
    return (
      <Stack w="100%" align="center" justify="center" h="350px">
        <Loader />
      </Stack>
    );
  }

  if (error) {
    return <Text c="red">Failed to load burnout trend</Text>;
  }

  if (chartData.length === 0) {
    return (
      <Stack gap="sm">
        <Center>
          <Text c="dimmed">No entries for the last {displayRange}.</Text>
        </Center>

        <Button onClick={() => navigate("/daily-check-in")}>
          Create Today's Entry
        </Button>
      </Stack>
    );
  }

  return <BurnoutRadarGraph data={visibleChartData} />;
}

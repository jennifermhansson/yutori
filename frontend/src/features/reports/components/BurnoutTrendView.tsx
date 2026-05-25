import { Button, Center, Loader, Stack, Text } from "@mantine/core";
import { useMemo } from "react";
import { useBurnoutScoreData } from "../hooks/useBurnoutScoreData";
import { BurnoutRadarGraph } from "./BurnoutScoreGraph";
import { rangeLabels, type DateRange } from "../types/burnoutScore";
import { useNavigate } from "react-router-dom";
import { getDateRange } from "../../daily-check-in/utils/dateFormatter";

type Props = {
  accessToken: string;
  range: Extract<DateRange, "7d" | "30d">;
};

export function BurnoutTrendView({ accessToken, range }: Props) {
  const navigate = useNavigate();
  const { chartData, isLoading, error } = useBurnoutScoreData(accessToken);

  const displayRange = rangeLabels[range];

  const visibleChartData = useMemo(() => {
    const { from, to } = getDateRange(range);

    const filteredData = chartData.filter(
      (entry) => entry.date >= from && entry.date <= to,
    );

    return filteredData;
  }, [chartData, range]);

  if (isLoading && visibleChartData.length === 0) {
    return (
      <Stack w="100%" align="center" justify="center" h="350px">
        <Loader />
      </Stack>
    );
  }

  if (error) {
    return <Text c="red">Failed to load burnout trend</Text>;
  }

  if (visibleChartData.length === 0) {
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

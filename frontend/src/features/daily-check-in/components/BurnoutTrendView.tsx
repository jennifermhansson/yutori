import { Button, Center, Loader, Stack, Text } from "@mantine/core";
import { useMemo } from "react";
import { useBurnoutScoreData } from "../hooks/useBurnoutScoreData";
import { BurnoutRadarGraph } from "./BurnoutScoreGraph";
import { rangeLabels, type DateRange } from "../types/burnoutScore";
import { useNavigate } from "react-router-dom";
import { subtractDays } from "../utils/dateFormatter";

type Props = {
  accessToken: string;
  range: Extract<DateRange, "7d" | "30d">;
};

export function BurnoutTrendView({ accessToken, range }: Props) {
  const navigate = useNavigate();
  const { chartData, isLoading, error } = useBurnoutScoreData(accessToken);

  const displayRange = rangeLabels[range];

  const visibleChartData = useMemo(() => {
    if (range === "30d") {
      return chartData;
    }

    const rangeStartDate = subtractDays(new Date(), 6);
    return chartData.filter((entry) => entry.date >= rangeStartDate);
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

  console.log(visibleChartData);
  return <BurnoutRadarGraph data={visibleChartData} />;
}

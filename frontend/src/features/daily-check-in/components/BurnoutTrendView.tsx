import { Button, Center, Loader, Stack, Text } from "@mantine/core";
import { useBurnoutScoreData } from "../hooks/useBurnoutScoreData";
import { BurnoutRadarGraph } from "./BurnoutScoreGraph";
import { rangeLabels, type DateRange } from "../types/burnoutScore";
import { useNavigate } from "react-router-dom";

type Props = {
  accessToken: string;
  range: Extract<DateRange, "7d" | "30d">;
};

export function BurnoutTrendView({ accessToken, range }: Props) {
  const navigate = useNavigate();
  const { chartData, isLoading, error } = useBurnoutScoreData(
    range,
    accessToken,
  );

  const displayRange = rangeLabels[range];

  if (isLoading) {
    return (
      <Stack w="100%" align="center" justify="center" h="350px">
        <Loader />
      </Stack>
    );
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

  if (error) {
    return <Text c="red">Failed to load burnout trend</Text>;
  }

  return <BurnoutRadarGraph data={chartData} />;
}

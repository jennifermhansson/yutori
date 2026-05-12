import { Loader, Stack, Text } from "@mantine/core";
import { useBurnoutScoreData } from "../hooks/useBurnoutScoreData";
import { BurnoutRadarGraph } from "./BurnoutScoreGraph";
import type { DateRange } from "../types/burnoutScore";

type Props = {
  accessToken: string;
  range: Extract<DateRange, "7d" | "30d">;
};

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

  return <BurnoutRadarGraph data={chartData} />;
}

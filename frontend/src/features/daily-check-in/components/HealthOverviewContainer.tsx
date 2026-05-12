import { useState } from "react";
import {
  Card,
  Loader,
  Title,
  SegmentedControl,
  Text,
  Stack,
} from "@mantine/core";
import { useBurnoutScoreData, type Range } from "../hooks/useBurnoutScoreData";
import { BurnoutRadarGraph } from "./BurnoutScoreGraph";
import { TodaySummary } from "./TodaySummary";

type Props = {
  accessToken: string;
};

function renderHealthOverviewByRange(
  range: Range,
  data: ReturnType<typeof useBurnoutScoreData>["chartData"],
) {
  switch (range) {
    case "1d":
      return <TodaySummary data={data} />;
    case "7d":
    case "30d":
      return <BurnoutRadarGraph data={data} />;
  }
}

export function HealthOverviewContainer({ accessToken }: Props) {
  const [range, setRange] = useState<Range>("1d");

  const { chartData, isLoading, error } = useBurnoutScoreData(
    range,
    accessToken,
  );

  if (!accessToken) return null;

  if (isLoading) {
    return (
      <Card withBorder w="100%">
        <Stack w="100%" align="center" justify="center" h="350px">
          <Loader />
        </Stack>
      </Card>
    );
  }

  if (error) {
    return (
      <Card withBorder w="100%">
        <Stack w="100%">
          <Title order={4}>Health overview</Title>
          <Text c="red">Failed to load health overview</Text>
        </Stack>
      </Card>
    );
  }

  return (
    <Card withBorder w="100%">
      <Stack w="100%">
        <Title order={4}>Health overview</Title>

        <SegmentedControl<Range>
          value={range}
          onChange={setRange}
          data={[
            { label: "Today", value: "1d" },
            { label: "7d", value: "7d" },
            { label: "30d", value: "30d" },
          ]}
        />

        {renderHealthOverviewByRange(range, chartData)}
      </Stack>
    </Card>
  );
}

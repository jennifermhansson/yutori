import { useState } from "react";
import {
  Card,
  Stack,
  Title,
  SegmentedControl,
  Loader,
  Text,
} from "@mantine/core";
import { AreaChart } from "@mantine/charts";
import { useBurnoutScoreData } from "../hooks/useBurnoutScoreData";

type Props = {
  accessToken: string;
};

export function BurnoutScoreWidget({ accessToken }: Props) {
  const [range, setRange] = useState("7d");
  const { chartData, isLoading, error } = useBurnoutScoreData(
    range,
    accessToken,
  );

  // Chart requires accessToken to render - don't show without auth
  if (!accessToken) {
    return null;
  }

  if (isLoading) {
    return (
      <Card
        withBorder
        w="100%"
      >
        <Stack
          w="100%"
          align="center"
          justify="center"
          h="350px"
        >
          <Loader />
        </Stack>
      </Card>
    );
  }

  if (error) {
    return (
      <Card
        withBorder
        w="100%"
      >
        <Stack w="100%">
          <Title order={4}>Burnout score</Title>
          <Text c="red">Failed to load burnout score</Text>
        </Stack>
      </Card>
    );
  }

  return (
    <Card
      withBorder
      w="100%"
    >
      <Stack w="100%">
        <Title order={4}>Burnout score</Title>

        <SegmentedControl
          value={range}
          onChange={setRange}
          data={[
            { label: "7d", value: "7d" },
            { label: "30d", value: "30d" },
          ]}
        />

        <AreaChart
          w="100%"
          h="350px"
          data={chartData}
          dataKey="date"
          series={[
            { name: "burnoutScore", label: "Burnout Score", color: "blue" },
          ]}
        />
      </Stack>
    </Card>
  );
}

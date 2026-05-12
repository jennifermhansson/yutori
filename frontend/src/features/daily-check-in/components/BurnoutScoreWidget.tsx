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

type Props = {
  accessToken: string;
};

export function BurnoutScoreWidget({ accessToken }: Props) {
  const [range, setRange] = useState<Range>("7d");

  const { chartData, isLoading, error } = useBurnoutScoreData(
    range,
    accessToken,
  );

  if (!accessToken) return null;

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
          <Loader color="var(--color-primary)" />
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
          onChange={(value) => setRange(value as Range)}
          data={[
            { label: "7d", value: "7d" },
            { label: "30d", value: "30d" },
          ]}
        />

        <BurnoutRadarGraph
          data={chartData}
          range={range}
        />
      </Stack>
    </Card>
  );
}

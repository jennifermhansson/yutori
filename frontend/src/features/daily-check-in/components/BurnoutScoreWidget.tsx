import { useState } from "react";
import { Card, Stack, Title, SegmentedControl } from "@mantine/core";
import { AreaChart } from "@mantine/charts";

type Props = {
  accessToken: string;
};

export function BurnoutScoreWidget({ accessToken }: Props) {
  const [range, setRange] = useState("7d");

  const mockData = {
    "7d": [
      { date: "2026-04-20", burnoutScore: 80 },
      { date: "2026-04-21", burnoutScore: 72 },
      { date: "2026-04-22", burnoutScore: 90 },
      { date: "2026-04-23", burnoutScore: 65 },
      { date: "2026-04-24", burnoutScore: 78 },
      { date: "2026-04-25", burnoutScore: 20 },
      { date: "2026-04-26", burnoutScore: 58 },
    ],
    "30d": [
      { date: "2026-04-01", burnoutScore: 75 },
      { date: "2026-04-10", burnoutScore: 82 },
      { date: "2026-04-20", burnoutScore: 68 },
      { date: "2026-04-11", burnoutScore: 72 },
      { date: "2026-04-12", burnoutScore: 82 },
      { date: "2026-04-24", burnoutScore: 18 },
    ],
  };

  const data = mockData[range as keyof typeof mockData];

  // Chart requires accessToken to render - don't show without auth
  if (!accessToken) {
    return null;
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

        <div style={{ width: "100%", height: "350px", position: "relative" }}>
          <AreaChart
            w="100%"
            h="100%"
            data={data}
            dataKey="date"
            series={[
              { name: "burnoutScore", label: "Burnout Score", color: "blue" },
            ]}
          />
        </div>
      </Stack>
    </Card>
  );
}

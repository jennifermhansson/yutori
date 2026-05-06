import { useState } from "react";
import {
  Card,
  Loader,
  Title,
  SegmentedControl,
  Paper,
  Group,
  Text,
  Stack,
  Box,
} from "@mantine/core";
import { AreaChart } from "@mantine/charts";
import { useBurnoutScoreData, type range } from "../hooks/useBurnoutScoreData";
import { toChartDate, toDisplayDate } from "../utils/dateFormatter";

type Props = {
  accessToken: string;
};

type ChartTooltipPayloadItem = {
  name?: string;
  dataKey?: string;
  value?: number | string;
  color?: string;
};

type ChartTooltipProps = {
  label?: string | number;
  payload?: readonly ChartTooltipPayloadItem[];
};

function ChartTooltip({ label, payload }: ChartTooltipProps) {
  if (!payload?.length) return null;

  return (
    <Paper
      withBorder
      shadow="md"
      radius="md"
      p="md"
      bg="white"
    >
      <Stack gap="xs">
        <Text fw={700}>{toDisplayDate(label as string)}</Text>

        {payload.slice(0, 1).map((item) => (
          <Group
            key={item.dataKey ?? item.name}
            justify="space-between"
            gap="xl"
          >
            <Group gap="sm">
              <Box
                w={10}
                h={10}
                style={{
                  borderRadius: "50%",
                  backgroundColor:
                    item.color ?? "var(--mantine-color-indigo-6)",
                }}
              />
              <Text size="sm">Burnout Score</Text>
            </Group>

            <Text
              size="sm"
              fw={600}
            >
              {item.value}
            </Text>
          </Group>
        ))}
      </Stack>
    </Paper>
  );
}

export function BurnoutScoreWidget({ accessToken }: Props) {
  const [range, setRange] = useState<range>("7d");

  const { chartData, isLoading, error } = useBurnoutScoreData(
    range,
    accessToken,
  );

  const isShortRange = range === "7d";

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
          xAxisProps={{
            tickFormatter: (value) => toChartDate(value),
          }}
          xAxisLabel="Date"
          yAxisLabel="Burnout Score"
          yAxisProps={{ domain: [0, 120] }}
          withGradient
          withTooltip={!isShortRange}
          withPointLabels={isShortRange}
          tooltipProps={{
            content: ({ label, payload }) => (
              <ChartTooltip
                label={label as string | number | undefined}
                payload={
                  payload as readonly ChartTooltipPayloadItem[] | undefined
                }
              />
            ),
          }}
          series={[
            {
              name: "burnoutScore",
              label: "Burnout Score",
              color: "indigo.6",
            },
          ]}
          curveType="natural"
          fillOpacity={0.7}
        />
      </Stack>
    </Card>
  );
}

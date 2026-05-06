import { Paper, Group, Text, Stack, Box } from "@mantine/core";
import { AreaChart } from "@mantine/charts";
import type { Range } from "../hooks/useBurnoutScoreData";
import { toChartDate, toDisplayDate } from "../utils/dateFormatter";

type BurnoutScorePoint = {
  date: string;
  burnoutScore: number;
};

type Props = {
  data: BurnoutScorePoint[];
  range: Range;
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
  if (!payload?.length || !label) return null;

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
              <Text size="sm">Score</Text>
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

export function BurnoutRadarGraph({ data }: Props) {
  return (
    <AreaChart
      w="100%"
      h="350px"
      data={data}
      dataKey="date"
      xAxisProps={{
        tickFormatter: (value) => toChartDate(value),
      }}
      xAxisLabel="Date"
      yAxisLabel="Burnout Score"
      yAxisProps={{ domain: [0, 120] }}
      withGradient
      withTooltip
      tooltipProps={{
        content: ({ label, payload }) => (
          <ChartTooltip
            label={label as string | number | undefined}
            payload={payload as readonly ChartTooltipPayloadItem[] | undefined}
          />
        ),
      }}
      series={[
        {
          name: "burnoutScore",
          label: "Score",
          color: "indigo.6",
        },
      ]}
      curveType="monotone"
      fillOpacity={0.7}
    />
  );
}

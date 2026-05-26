import { useState } from "react";
import { Paper, Group, Text, Stack, Box } from "@mantine/core";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  toChartDate,
  toDisplayDate,
} from "../../daily-check-in/utils/dateFormatter";
import type { BurnoutScorePoint } from "../types/burnoutScore";

const CHART_MARGIN_TOP = 8;
const X_AXIS_RESERVED = 24;

type Props = {
  data: BurnoutScorePoint[];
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
        <Text
          fw={700}
          c="black"
        >
          {toDisplayDate(label as string)}
        </Text>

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
                  backgroundColor: item.color ?? "#e7c58b",
                }}
              />
              <Text
                size="sm"
                c="black"
              >
                Score
              </Text>
            </Group>

            <Text
              size="sm"
              fw={600}
              c="black"
            >
              {item.value}
            </Text>
          </Group>
        ))}
      </Stack>
    </Paper>
  );
}

const SPARSE_TICK_COUNT = 6;

function getSparseTicks(data: BurnoutScorePoint[]): string[] | undefined {
  if (data.length <= SPARSE_TICK_COUNT + 1) return undefined;

  return Array.from({ length: SPARSE_TICK_COUNT }, (_, i) => {
    const index = Math.round((i * (data.length - 1)) / (SPARSE_TICK_COUNT - 1));
    return data[index].date;
  });
}

export function BurnoutRadarGraph({ data }: Props) {
  const [chartHeight, setChartHeight] = useState(160);
  const plotBottom = Math.max(chartHeight - X_AXIS_RESERVED, CHART_MARGIN_TOP);
  const xAxisTicks = getSparseTicks(data);

  return (
    <div className="h-40 w-full md:h-87.5">
      <ResponsiveContainer
        width="100%"
        height="100%"
        onResize={(_, height) => {
          if (typeof height === "number" && height > 0) setChartHeight(height);
        }}
      >
        <BarChart
          data={data}
          margin={{ top: CHART_MARGIN_TOP, right: 16, left: 8, bottom: 8 }}
        >
          <defs>
            <linearGradient
              id="burnoutBarGradient"
              gradientUnits="userSpaceOnUse"
              x1={0}
              y1={CHART_MARGIN_TOP}
              x2={0}
              y2={plotBottom}
            >
              <stop
                offset="0%"
                stopColor="#BC6C25"
              />
              <stop
                offset="52%"
                stopColor="#e7c58b"
              />
              <stop
                offset="100%"
                stopColor="rgba(215,220,150,0.42)"
              />
            </linearGradient>
          </defs>
          <CartesianGrid
            vertical={false}
            strokeDasharray="3 3"
          />
          <XAxis
            dataKey="date"
            tickFormatter={(value: string) => toChartDate(value)}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "#4f4f4f" }}
            ticks={xAxisTicks}
            interval={0}
          />
          <YAxis
            domain={[0, 100]}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "#4f4f4f" }}
            width={44}
            label={{
              value: "Burnout Score",
              angle: -90,
              position: "insideLeft",
              style: { fontSize: 12, fill: "#4f4f4f", textAnchor: "middle" },
            }}
          />
          <Tooltip
            cursor={{ fill: "rgba(0,0,0,0.04)" }}
            content={({ label, payload }) => (
              <ChartTooltip
                label={label as string | number | undefined}
                payload={
                  payload as readonly ChartTooltipPayloadItem[] | undefined
                }
              />
            )}
          />
          <Bar
            dataKey="burnoutScore"
            fill="url(#burnoutBarGradient)"
            radius={[4, 4, 4, 4]}
            maxBarSize={34}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

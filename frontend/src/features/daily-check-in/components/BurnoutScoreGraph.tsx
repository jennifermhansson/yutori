import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { toChartDate } from "../utils/dateFormatter";
import type { BurnoutScorePoint } from "../types/burnoutScore";

const CHART_MARGIN_TOP = 8;
const X_AXIS_RESERVED = 24;

type Props = {
  data: BurnoutScorePoint[];
};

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
    <div className="h-40 w-full md:h-[350px]">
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
              <stop offset="0%" stopColor="#f18577" />
              <stop offset="52%" stopColor="#e7c58b" />
              <stop offset="100%" stopColor="rgba(215,220,150,0.42)" />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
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
            domain={[0, 120]}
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

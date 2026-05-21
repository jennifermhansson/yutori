import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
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
const Y_AXIS_WIDTH = 44;
const SPARSE_TICK_COUNT = 6;

function getSparseTicks(
  window: BurnoutScorePoint[],
): string[] | undefined {
  if (window.length <= SPARSE_TICK_COUNT + 1) return undefined;

  return Array.from({ length: SPARSE_TICK_COUNT }, (_, i) => {
    const index = Math.round(
      (i * (window.length - 1)) / (SPARSE_TICK_COUNT - 1),
    );
    return window[index].date;
  });
}

type Props = {
  data: BurnoutScorePoint[];
  barsPerView: number;
  onVisibleRangeChange?: (startDate: string, endDate: string) => void;
};

export function BurnoutRadarGraph({
  data,
  barsPerView,
  onVisibleRangeChange,
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  // Initialize "scrolled fully right" so visibleWindow stays right-anchored
  // until the real measured value arrives via the useLayoutEffect below.
  const [scrollLeft, setScrollLeft] = useState(Number.POSITIVE_INFINITY);
  const [chartHeight, setChartHeight] = useState(160);

  useLayoutEffect(() => {
    const node = scrollRef.current;
    if (!node) return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      setViewportWidth(width);
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const barCellWidth =
    viewportWidth > 0 && barsPerView > 0 ? viewportWidth / barsPerView : 0;
  const totalContentWidth = Math.max(
    viewportWidth,
    Math.ceil(data.length * barCellWidth),
  );
  const plotBottom = Math.max(chartHeight - X_AXIS_RESERVED, CHART_MARGIN_TOP);

  // Slice the visible window out of the full history.
  const visibleWindow = useMemo(() => {
    if (data.length === 0) return [];
    const maxStart = Math.max(0, data.length - barsPerView);
    const maxScrollLeft = maxStart * barCellWidth;
    const effectiveScrollLeft = Math.min(scrollLeft, maxScrollLeft);
    const startIndex =
      barCellWidth > 0
        ? Math.min(
            maxStart,
            Math.max(0, Math.round(effectiveScrollLeft / barCellWidth)),
          )
        : maxStart;
    const endIndex = Math.min(data.length - 1, startIndex + barsPerView - 1);
    return data.slice(startIndex, endIndex + 1);
  }, [data, barsPerView, barCellWidth, scrollLeft]);

  const xAxisTicks = getSparseTicks(visibleWindow);

  // Anchor scroll to the right edge whenever density / data length changes.
  useLayoutEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    node.scrollLeft = node.scrollWidth;
    setScrollLeft(node.scrollLeft);
  }, [totalContentWidth, barsPerView, data.length]);

  useEffect(() => {
    if (!onVisibleRangeChange || visibleWindow.length === 0) return;
    onVisibleRangeChange(
      visibleWindow[0].date,
      visibleWindow[visibleWindow.length - 1].date,
    );
  }, [visibleWindow, onVisibleRangeChange]);

  const handleScroll = () => {
    const node = scrollRef.current;
    if (!node) return;
    setScrollLeft(node.scrollLeft);
  };

  return (
    <div className="flex h-40 w-full md:h-[350px]">
      {/* Sticky Y axis chart on the left */}
      <div
        style={{ width: Y_AXIS_WIDTH, flexShrink: 0, height: "100%" }}
        aria-hidden="true"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={[{ date: "", burnoutScore: 0 }]}
            margin={{ top: CHART_MARGIN_TOP, right: 0, left: 0, bottom: 8 }}
          >
            <YAxis
              domain={[0, 120]}
              ticks={[0, 30, 60, 90, 120]}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "#4f4f4f" }}
              width={Y_AXIS_WIDTH}
              label={{
                value: "Burnout Score",
                angle: -90,
                position: "insideLeft",
                style: {
                  fontSize: 12,
                  fill: "#4f4f4f",
                  textAnchor: "middle",
                },
              }}
            />
            <XAxis
              dataKey="date"
              tick={false}
              tickLine={false}
              axisLine={false}
            />
            <Bar dataKey="burnoutScore" fill="transparent" isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Right area: fixed-width chart with a scroll spacer overlay */}
      <div className="relative flex-1">
        {/* Chart layer (fixed in place, shows only the visible window) */}
        <div className="absolute inset-0">
          <ResponsiveContainer
            width="100%"
            height="100%"
            onResize={(_, height) => {
              if (typeof height === "number" && height > 0) {
                setChartHeight(height);
              }
            }}
          >
            <BarChart
              data={visibleWindow}
              margin={{ top: CHART_MARGIN_TOP, right: 16, left: 16, bottom: 8 }}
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
              <YAxis domain={[0, 120]} hide />
              <Bar
                dataKey="burnoutScore"
                fill="url(#burnoutBarGradient)"
                radius={[4, 4, 4, 4]}
                maxBarSize={34}
                animationDuration={300}
                animationEasing="ease-out"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Transparent scroll spacer overlay (drives scroll position) */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="scrollbar-hidden absolute inset-0 overflow-x-auto overflow-y-hidden"
        >
          <div style={{ width: totalContentWidth, height: "100%" }} />
        </div>
      </div>
    </div>
  );
}

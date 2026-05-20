import { useCallback, useState } from "react";
import dayjs from "dayjs";
import { Box, Group, SegmentedControl, Stack, Text } from "@mantine/core";
import { BurnoutTrendView } from "./BurnoutTrendView";
import type { DateRange } from "../types/burnoutScore";

type Props = {
  accessToken: string;
};

type TrendRange = Extract<DateRange, "7d" | "30d">;

function formatVisibleRangeLabel(startDate: string, endDate: string): string {
  const start = dayjs(startDate);
  const end = dayjs(endDate);

  if (start.year() === end.year()) {
    return `${start.format("MMM D")} – ${end.format("MMM D, YYYY")}`;
  }
  return `${start.format("MMM D, YYYY")} – ${end.format("MMM D, YYYY")}`;
}

export function HealthOverviewContainer({ accessToken }: Props) {
  const [range, setRange] = useState<TrendRange>("7d");
  const [visibleRange, setVisibleRange] = useState<{
    start: string;
    end: string;
  } | null>(null);

  const handleVisibleRangeChange = useCallback(
    (start: string, end: string) => {
      setVisibleRange({ start, end });
    },
    [],
  );

  if (!accessToken) return null;

  const rangeLabel = visibleRange
    ? formatVisibleRangeLabel(visibleRange.start, visibleRange.end)
    : "";

  return (
    <Box
      className="health-overview-container rounded-3xl p-4 shadow-(--shadow-soft)"
      style={{
        background: "var(--color-surface)",
      }}
    >
      <Stack gap="md">
        <Group justify="space-between" align="center" wrap="nowrap">
          <Text size="md" fw={500} c="#6e7380">
            {rangeLabel}
          </Text>

          <SegmentedControl<TrendRange>
            size="sm"
            value={range}
            onChange={setRange}
            styles={{
              control: { minWidth: 64 },
              label: { textAlign: "center", fontSize: 16 },
            }}
            data={[
              { label: "7d", value: "7d" },
              { label: "30d", value: "30d" },
            ]}
          />
        </Group>

        <BurnoutTrendView
          accessToken={accessToken}
          range={range}
          onVisibleRangeChange={handleVisibleRangeChange}
        />
      </Stack>
    </Box>
  );
}

import { useState } from "react";
import { Box, Group, SegmentedControl, Stack, Text } from "@mantine/core";
import { BurnoutTrendView } from "./BurnoutTrendView";
import { daysPerDateRange, type DateRange } from "../types/burnoutScore";
import { usePrefetchBurnoutData } from "../hooks/usePrefetchBurnoutData";
import { formatTrailingRangeLabel } from "../../daily-check-in/utils/dateFormatter";

type Props = {
  accessToken: string;
};

type TrendRange = Extract<DateRange, "7d" | "30d">;

export function HealthOverviewContainer({ accessToken }: Props) {
  const [range, setRange] = useState<TrendRange>("7d");

  usePrefetchBurnoutData(accessToken);

  if (!accessToken) return null;

  const days = daysPerDateRange[range];

  return (
    <Box
      className="border p-6 shadow-(--shadow-soft)"
      style={{
        background: "var(--container-bg)",
        borderColor: "var(--container-border)",
        borderRadius: "var(--container-border-radius)",
      }}
    >
      <Stack gap="md">
        <Group justify="space-between" align="center" wrap="nowrap">
          <Text size="md" fw={500} c="#6e7380">
            {formatTrailingRangeLabel(days)}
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

        <BurnoutTrendView accessToken={accessToken} range={range} />
      </Stack>
    </Box>
  );
}

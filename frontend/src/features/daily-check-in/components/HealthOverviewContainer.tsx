import { useState } from "react";
import { Box, Center, SegmentedControl, Stack, Title } from "@mantine/core";
import { TodaySummary } from "./TodaySummary";
import { BurnoutTrendView } from "./BurnoutTrendView";
import type { DateRange } from "../types/burnoutScore";
import { usePrefetchBurnoutData } from "../hooks/usePrefetchBurnoutData";

type Props = {
  accessToken: string;
};

export function HealthOverviewContainer({ accessToken }: Props) {
  const [range, setRange] = useState<DateRange>("1d");

  usePrefetchBurnoutData(accessToken);

  if (!accessToken) return null;

  return (
    <Box
      className="rounded-3xl border p-6 shadow-(--shadow-soft)"
      style={{
        background: "var(--color-surface)",
        borderColor: "var(--color-base)",
      }}
    >
      <Stack gap="md">
        <Center>
          <Title order={4}>Health Overview</Title>
        </Center>

        <SegmentedControl<DateRange>
          value={range}
          onChange={setRange}
          data={[
            { label: "Today", value: "1d" },
            { label: "7d", value: "7d" },
            { label: "30d", value: "30d" },
          ]}
        />

        {range === "1d" ? (
          <TodaySummary accessToken={accessToken} />
        ) : (
          <BurnoutTrendView accessToken={accessToken} range={range} />
        )}
      </Stack>
    </Box>
  );
}

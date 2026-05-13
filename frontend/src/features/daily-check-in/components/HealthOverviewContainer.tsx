import { useState } from "react";
import { Card, SegmentedControl, Stack, Title } from "@mantine/core";
import { TodaySummary } from "./TodaySummary";
import { BurnoutTrendView } from "./BurnoutTrendView";
import type { DateRange } from "../types/burnoutScore";

type Props = {
  accessToken: string;
};

export function HealthOverviewContainer({ accessToken }: Props) {
  const [range, setRange] = useState<DateRange>("1d");

  if (!accessToken) return null;

  return (
    <Card withBorder w="100%">
      <Stack gap="md">
        <Title order={4}>Health overview</Title>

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
    </Card>
  );
}

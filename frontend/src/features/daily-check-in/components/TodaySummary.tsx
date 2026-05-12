import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Group, Loader, Stack, Text, Title } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { getDailyReportByDate } from "../../../api/dailyReport";
import { calculateScoreFromEntry } from "../utils/burnoutScoreCalculator";
import {
  getTodayDateKey,
  toDisplayDate,
} from "../utils/dateFormatter";
import type { DailyCheckInData } from "../types/dailyCheckIn";
import { TodaySummaryRadarChart } from "./TodaySummaryRadarChart";

type Props = {
  accessToken: string;
};

export function TodaySummary({ accessToken }: Props) {
  const navigate = useNavigate();
  const todayDateKey = getTodayDateKey();

  const {
    data: todayCheckIn,
    isLoading,
    error,
  } = useQuery<DailyCheckInData | null>({
    queryKey: ["todayCheckIn", todayDateKey],
    queryFn: () => getDailyReportByDate(accessToken, todayDateKey),
    enabled: Boolean(accessToken),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
  });

  const todayScore = useMemo(
    () => (todayCheckIn ? calculateScoreFromEntry(todayCheckIn) : null),
    [todayCheckIn],
  );

  if (isLoading) {
    return (
      <Stack w="100%" align="center" justify="center" h="350px">
        <Loader />
      </Stack>
    );
  }

  if (error) {
    return <Text c="red">Failed to load today&apos;s summary</Text>;
  }

  if (!todayCheckIn) {
    return (
      <Stack gap="sm">
        <Text c="dimmed">No health overview data available for today.</Text>
        <Button onClick={() => navigate("/daily-check-in")}>Create Today&apos;s Entry</Button>
      </Stack>
    );
  }

  return (
    <Stack gap="md">
      <Stack gap={0}>
        <Title order={4}>Today</Title>

        <Group align="baseline" gap="xs">
          <Text size="3rem" fw={700} lh={1}>
            {todayScore}
          </Text>
          <Text c="dimmed" fw={500}>
            / 100
          </Text>
        </Group>

        <Text c="dimmed" size="sm">
          Summary for {toDisplayDate(todayCheckIn.checkInDate)}.
        </Text>
      </Stack>
      <TodaySummaryRadarChart checkIn={todayCheckIn} />
    </Stack>
  );
}

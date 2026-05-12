import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Group, Loader, Stack, Text, Title } from "@mantine/core";
import { toDisplayDate, getTodayDateKey } from "../utils/dateFormatter";
import { calculateScoreFromEntry } from "../utils/burnoutScoreCalculator";
import { useDailyCheckIn } from "../hooks/useDailyCheckIn";
import { TodaySummaryRadarChart } from "./TodaySummaryRadarChart";

type Props = {
  accessToken: string;
};

export function TodaySummary({ accessToken }: Props) {
  const navigate = useNavigate();
  const todayDateKey = getTodayDateKey();
  const { dailyCheckIn: todayCheckIn, isLoading } = useDailyCheckIn({
    accessToken,
    date: todayDateKey,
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

  if (!todayCheckIn) {
    return (
      <Stack gap="sm">
        <Text c="dimmed">No health overview data available for today.</Text>
        <Button onClick={() => navigate("/daily-check-in")}>Create Today's Entry</Button>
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

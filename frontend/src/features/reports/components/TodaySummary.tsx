import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Loader, Stack, Text, SimpleGrid, Center } from "@mantine/core";
import { calculateScoreFromEntry } from "../utils/burnoutScoreCalculator"; 
import { useDailyCheckIn } from "../../daily-check-in/hooks/useDailyCheckIn";
import { BurnoutScoreSummary } from "./BurnoutScoreSummary";
import { TodaySummaryRadarChart } from "./TodaySummaryRadarChart";
import { getTodayDateKey } from "../../daily-check-in/utils/dateFormatter";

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
        <Center>
          <Text c="dimmed">No entry created for today.</Text>
        </Center>
        <Button onClick={() => navigate("/daily-check-in")} data-cy="create-entry-button">
          Create Today's Entry
        </Button>
      </Stack>
    );
  }

  return (
    <SimpleGrid cols={2} spacing="md">
      <BurnoutScoreSummary
        data={[
          {
            date: todayCheckIn.checkInDate,
            burnoutScore: todayScore ?? 0,
          },
        ]}
      />
      <TodaySummaryRadarChart checkIn={todayCheckIn} />
    </SimpleGrid>
  );
}

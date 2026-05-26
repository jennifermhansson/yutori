import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Loader, Stack, Text, SimpleGrid, Center } from "@mantine/core";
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
      <Stack
        w="100%"
        align="center"
        justify="center"
        h="350px"
      >
        <Loader color="var(--icon-color)" />
      </Stack>
    );
  }

  if (!todayCheckIn) {
    return (
      <Stack gap="sm">
        <Center>
          <Text c="dimmed">No entry created for today.</Text>
        </Center>
        <button
          className="bg-primary m-5 p-5 rounded-2xl text-inverted cursor-pointer"
          onClick={() => navigate("/daily-check-in")}
          data-cy="create-entry-button"
        >
          Create Today's Entry
        </button>
      </Stack>
    );
  }

  return (
    <SimpleGrid
      cols={2}
      spacing="md"
    >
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

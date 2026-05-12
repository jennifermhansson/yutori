import { useNavigate } from "react-router-dom";
import { Button, Card, Group, Stack, Text, Title } from "@mantine/core";
import type { BurnoutScorePoint } from "../hooks/useBurnoutScoreData";
import { toDisplayDate, getTodayDateKey, toApiDate } from "../utils/dateFormatter";

type Props = {
  data: BurnoutScorePoint[];
};

export function TodaySummary({ data }: Props) {
  const navigate = useNavigate();
  const todayDateKey = getTodayDateKey();
  const todayScore = data.find(
    (point) => toApiDate(point.date) === todayDateKey,
  );

  return (
    <Card withBorder w="100%">
      <Stack gap="xs">
        <Title order={4}>Today</Title>

        {todayScore ? (
          <>
            <Group align="baseline" gap="xs">
              <Text size="3rem" fw={700} lh={1}>
                {todayScore.burnoutScore}
              </Text>
              <Text c="dimmed" fw={500}>
                / 100
              </Text>
            </Group>

            <Text c="dimmed" size="sm">
              Summary for {toDisplayDate(todayScore.date)}.
            </Text>
          </>
        ) : (
          <Stack gap="sm">
            <Text c="dimmed">No health overview data available for today.</Text>
            <Button
              onClick={() => navigate("/daily-check-in")}
            >
              Create Today's Entry
            </Button>
          </Stack>
        )}
      </Stack>
    </Card>
  );
}

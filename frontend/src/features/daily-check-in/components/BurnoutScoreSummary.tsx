import { Card, Group, Stack, Text, Title } from "@mantine/core";
import type { BurnoutScorePoint } from "../hooks/useBurnoutScoreData";
import { toDisplayDate } from "../utils/dateFormatter";

type Props = {
  data: BurnoutScorePoint[];
};

export function BurnoutScoreSummary({ data }: Props) {
  const latestScore = data[0];

  return (
    <Card withBorder w="100%">
      <Stack gap="xs">
        <Title order={4}>Burnout score</Title>

        {latestScore ? (
          <>
            <Group align="baseline" gap="xs">
              <Text size="3rem" fw={700} lh={1}>
                {latestScore.burnoutScore}
              </Text>
              <Text c="dimmed" fw={500}>
                / 100
              </Text>
            </Group>

            <Text c="dimmed" size="sm">
              Summary for {toDisplayDate(latestScore.date)}.
            </Text>
          </>
        ) : (
          <Text c="dimmed">No burnout score data available for today.</Text>
        )}
      </Stack>
    </Card>
  );
}

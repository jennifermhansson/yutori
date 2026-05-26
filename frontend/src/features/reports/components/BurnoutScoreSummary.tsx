import { Card, Group, Stack, Text, Title } from "@mantine/core";
import { toDisplayDate } from "../../daily-check-in/utils/dateFormatter";
import type { BurnoutScorePoint } from "../types/burnoutScore";

type Props = {
  data: BurnoutScorePoint[];
};

export function BurnoutScoreSummary({ data }: Props) {
  const latestScore = data[0];

  return (
    <Card
      withBorder
      style={{
        background: "var(--card-bg)",
        borderColor: "var(--card-border)",
        borderRadius: "var(--card-border-radius)",
      }}
    >
      <Stack gap="xs">
        <Title size={"0.8rem"}>Burnout Score</Title>

        {latestScore ? (
          <>
            <Group align="baseline" gap="xs">
              <Text size="2rem" fw={700}>
                {latestScore.burnoutScore}
              </Text>
              <Text c="dimmed" fw={500}>
                / 100
              </Text>
              <Text c="dimmed" size="sm">
                {toDisplayDate(latestScore.date)}
              </Text>
            </Group>
          </>
        ) : (
          <Text c="dimmed">No burnout score data available for today.</Text>
        )}
      </Stack>
    </Card>
  );
}

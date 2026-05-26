import { Box, Center, Stack, Text, Title } from "@mantine/core";
import { TodaySummary } from "./TodaySummary";
import {
  getTodayDateKey,
  toDisplayDate,
} from "../../daily-check-in/utils/dateFormatter";

type Props = {
  accessToken: string;
};

export function TodaySummaryContainer({ accessToken }: Props) {
  if (!accessToken) return null;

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
        <Center>
          <Title order={4}>Your daily overview</Title>
        </Center>
        <Center>
          <Text c="dimmed" size="sm">
            {toDisplayDate(getTodayDateKey())}
          </Text>
        </Center>
        <TodaySummary accessToken={accessToken} />
      </Stack>
    </Box>
  );
}

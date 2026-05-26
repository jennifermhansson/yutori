import { Box, Center, Stack, Title } from "@mantine/core";
import { TodaySummary } from "./TodaySummary";

type Props = {
  accessToken: string;
};

export function TodaySummaryContainer({ accessToken }: Props) {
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
          <Title order={4}>Your daily overview</Title>
        </Center>

        <TodaySummary accessToken={accessToken} />
      </Stack>
    </Box>
  );
}

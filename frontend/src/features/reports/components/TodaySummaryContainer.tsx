import { Box, Center, Stack, Title } from "@mantine/core";
import { TodaySummary } from "./TodaySummary";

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

        <TodaySummary accessToken={accessToken} />
      </Stack>
    </Box>
  );
}

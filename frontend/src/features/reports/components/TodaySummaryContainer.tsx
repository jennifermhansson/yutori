import { Box, Center, Stack, Text } from "@mantine/core";
import { TodaySummary } from "./TodaySummary";
import {
  getTodayDateKey,
  toDisplayDate,
} from "../../daily-check-in/utils/dateFormatter";
import { Icons } from "../../../components/ui/iconsLibrary";

type Props = {
  accessToken: string;
};

export function TodaySummaryContainer({ accessToken }: Props) {
  if (!accessToken) return null;

  return (
    <>
      <section className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-semibold text-(--color-text)">
            Daily overview
          </h2>
          <Icons.Overview
            size={22}
            style={{ color: "var(--icon-color)" }}
          />
        </div>
        <Box
          className="border p-6 shadow-(--shadow-soft)"
          style={{
            background: "var(--container-bg)",
            borderColor: "var(--container-border)",
            borderRadius: "var(--container-border-radius)",
          }}
        >
          {" "}
          <Stack gap="md">
            <Center></Center>
            <Center>
              <Text
                c="dimmed"
                size="sm"
              >
                {toDisplayDate(getTodayDateKey())}
              </Text>
            </Center>
            <TodaySummary accessToken={accessToken} />
          </Stack>
        </Box>
      </section>
    </>
  );
}

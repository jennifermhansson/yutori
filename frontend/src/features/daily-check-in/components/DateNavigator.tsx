import dayjs from "dayjs";
import { ActionIcon, Group, Stack, Text } from "@mantine/core";
import { MiniCalendar } from "@mantine/dates";
import { Icons } from "../../../components/ui/iconsLibrary";

type DateNavigatorProps = {
  date: string;
  onDateChange: (date: string) => void;
  disableNext?: boolean;
};

export function DateNavigator({
  date,
  onDateChange,
  disableNext = false,
}: DateNavigatorProps) {
  function goToPreviousDay() {
    onDateChange(dayjs(date).subtract(1, "day").format("YYYY-MM-DD"));
  }

  function goToNextDay() {
    onDateChange(dayjs(date).add(1, "day").format("YYYY-MM-DD"));
  }

  return (
    <Stack gap="xs">
      <Text fw={500}>Check-in date</Text>

      <Group
        gap="sm"
        align="center"
      >
        <ActionIcon
          type="button"
          variant="outline"
          size="lg"
          onClick={goToPreviousDay}
          aria-label="Previous day"
        >
          <Icons.ArrowLeft className="h-4 w-4" />
        </ActionIcon>

        <MiniCalendar
          date={date}
          value={date}
          onDateChange={onDateChange}
          numberOfDays={1}
          nextControlProps={{ "aria-label": "Next range" }}
          previousControlProps={{ "aria-label": "Previous range" }}
        />

        <ActionIcon
          type="button"
          variant="outline"
          size="lg"
          onClick={goToNextDay}
          disabled={disableNext}
          aria-label="Next day"
        >
          <Icons.ArrowRight className="h-4 w-4" />
        </ActionIcon>
      </Group>
    </Stack>
  );
}

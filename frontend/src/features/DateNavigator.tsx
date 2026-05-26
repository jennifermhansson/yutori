import { ActionIcon, Group, Popover, Stack, Text } from "@mantine/core";
import { MiniCalendar } from "@mantine/dates";
import { Icons } from "../components/ui/iconsLibrary";
import {
  addDays,
  subtractDays,
  toApiDate,
  toDisplayDate,
} from "./daily-check-in/utils/dateFormatter";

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
    onDateChange(subtractDays(date, 1));
  }

  function goToNextDay() {
    onDateChange(addDays(date, 1));
  }

  return (
    <Stack gap="xs">
      <Group
        gap="sm"
        align="center"
      >
        <ActionIcon
          classNames={{
            root: "action-icon",
          }}
          type="button"
          variant="outline"
          size="lg"
          onClick={goToPreviousDay}
          aria-label="Previous day"
        >
          <Icons.ArrowLeft className="h-4 w-4" />
        </ActionIcon>

        <Popover
          position="bottom"
          withArrow
          shadow="md"
        >
          <Popover.Target>
            <Text
              fw={500}
              miw={130}
              ta="center"
              style={{ cursor: "pointer" }}
            >
              {toDisplayDate(date)}
            </Text>
          </Popover.Target>

          <Popover.Dropdown>
            <MiniCalendar
              date={date}
              value={date}
              onDateChange={(newDate) => {
                onDateChange(toApiDate(newDate));
              }}
              numberOfDays={1}
            />
          </Popover.Dropdown>
        </Popover>

        <ActionIcon
          classNames={{
            root: "action-icon",
          }}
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

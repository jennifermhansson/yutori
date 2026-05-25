import { DatePicker } from "@mantine/dates";
import { Indicator } from "@mantine/core";

import { getTodayDateKey, toApiDate } from "./daily-check-in/utils/dateFormatter";
import { Icons } from "../components/ui/iconsLibrary";

type Props = {
  value: string;
  onChange: (date: string) => void;
  checkInDates: string[];
};

export default function MonthlyCalendar({
  value,
  onChange,
  checkInDates,
}: Props) {
  const checkInDateSet = new Set(checkInDates);

  return (
    <div className="flex mx-auto justify-center w-full max-w-90 px-3 sm:px-4">
      <DatePicker
        size="lg"
        value={value}
        maxDate={getTodayDateKey()}
        numberOfColumns={1}
        previousIcon={<Icons.ArrowLeft size={20} />}
        nextIcon={<Icons.ArrowRight size={20} />}
        classNames={{
          calendarHeaderLevel:
            "text-base font-semibold text-[var(--color-main)]",
          calendarHeaderControl:
            "h-9 w-9 rounded-full hover:bg-[var(--color-base)]",

          monthsListControl:
            "text-base font-medium transition-colors hover:bg-[var(--color-base)]",

          yearsListControl:
            "text-base font-medium transition-colors hover:bg-[var(--color-base)]",

          day: "calendar-day rounded-full transition-colors hover:bg-[var(--color-base)]",
        }}
        styles={{
          datePickerRoot: {
            "--mantine-primary-color-filled": "var(--color-primary)",
            "--mantine-primary-color-filled-hover":
              "var(--color-primary-hover)",
            "--mantine-primary-color-contrast": "var(--color-inverted)",
            "--mantine-primary-color-light": "var(--color-base)",
          },
          monthsList: {
            borderCollapse: "separate",
            borderSpacing: "18px 14px",
          },

          monthsListControl: {
            width: 64,
            height: 48,
            borderRadius: 12,
            backgroundColor: "var(--pill-color)",
          },

          yearsList: {
            borderCollapse: "separate",
            borderSpacing: "18px 14px",
          },

          yearsListControl: {
            width: 72,
            height: 48,
            borderRadius: 12,
            backgroundColor: "var(--pill-color)",
          },

          day: {
            width: 44,
            height: 44,
            fontSize: "1rem",
            color: "var(--color-muted<)",
          },
        }}
        onChange={(date) => {
          if (!date) return;
          onChange(toApiDate(date));
        }}
        renderDay={(date) => {
          const dateKey = toApiDate(date);
          const hasCheckIn = checkInDateSet.has(dateKey);
          const day = new Date(date).getDate();

          return (
            <Indicator
              size={7}
              color="var(--pill-color)"
              position="top-center"
              offset={3}
              disabled={!hasCheckIn}
            >
              <div className="flex h-9 w-9 items-center justify-center">
                {day}
              </div>
            </Indicator>
          );
        }}
      />
    </div>
  );
}

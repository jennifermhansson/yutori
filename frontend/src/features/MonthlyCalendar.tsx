import { DatePicker } from "@mantine/dates";
import { Indicator } from "@mantine/core";

import {
  getTodayDateKey,
  toApiDate,
} from "./daily-check-in/utils/dateFormatter";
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
    <div className="mx-auto flex w-full max-w-90 justify-center px-3 sm:px-4">
      <DatePicker
        size="lg"
        value={value}
        maxDate={getTodayDateKey()}
        numberOfColumns={1}
        previousIcon={<Icons.ArrowLeft size={20} />}
        nextIcon={<Icons.ArrowRight size={20} />}
        classNames={{
          calendarHeaderLevel:
            "text-base font-semibold text-[var(--text-main-color)]",

          calendarHeaderControl:
            "h-9 w-9 rounded-full transition-colors hover:bg-[var(--button-bg-color)]",

          monthsListControl:
            "text-base font-medium transition-colors hover:bg-[var(--button-bg-color)]",

          yearsListControl:
            "text-base font-medium transition-colors hover:bg-[var(--button-bg-color)]",

          day: "calendar-day rounded-full transition-colors hover:bg-[var(--button-bg-color)]",
        }}
        styles={{
          datePickerRoot: {
            "--mantine-primary-color-filled": "var(--button-bg-color)",
            "--mantine-primary-color-filled-hover":
              "var(--color-primary-hover)",
            "--mantine-primary-color-contrast": "var(--color-inverted)",
            "--mantine-primary-color-light": "var(--color-base)",
          },

          calendarHeaderLevel: {
            color: "var(--text-main-color)",
            fontWeight: 600,
          },

          calendarHeaderControl: {
            color: "var(--text-main-color)",
          },

          weekday: {
            color: "var(--text-muted-color)",
            fontWeight: 600,
            fontSize: "0.85rem",
          },

          monthCell: {
            padding: "0.2rem",
          },

          day: {
            width: 44,
            height: 44,
            fontSize: "1rem",
            color: "var(--text-main-color)",
            borderRadius: "9999px",
          },

          monthsList: {
            borderCollapse: "separate",
            borderSpacing: "18px 14px",
          },

          monthsListControl: {
            width: 64,
            height: 48,
            borderRadius: 12,
            backgroundColor: "transparent",
            color: "var(--text-main-color)",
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
            color: "var(--text-main-color)",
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

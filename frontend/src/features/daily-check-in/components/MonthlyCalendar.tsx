import { DatePicker } from "@mantine/dates";
import { Box, Indicator } from "@mantine/core";
import { getTodayDateKey, toApiDate } from "../utils/dateFormatter";
import { Icons } from "../../../components/ui/iconsLibrary";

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
    <Box
      maw={{ base: 340, sm: 460, md: 560 }}
      w="100%"
      mx="auto"
      px={{ base: "xs", sm: "md" }}
    >
      <DatePicker
        size="lg"
        value={value}
        maxDate={getTodayDateKey()}
        previousIcon={<Icons.ArrowLeft size={28} />}
        nextIcon={<Icons.ArrowRight size={28} />}
        styles={{
          calendarHeaderLevel: {
            fontSize: "1.2rem",
            fontWeight: 700,
          },

          calendarHeaderControl: {
            width: "44px",
            height: "44px",
          },

          day: {
            width: "48px",
            height: "48px",
            fontSize: "1rem",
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
              size={8}
              color="var(--color-muted)"
              position="top-center"
              offset={2}
              disabled={!hasCheckIn}
            >
              <Box
                w={36}
                h={36}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {day}
              </Box>
            </Indicator>
          );
        }}
      />
    </Box>
  );
}

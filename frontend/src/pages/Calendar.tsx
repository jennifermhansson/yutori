import { useState } from "react";
import { getTodayDateKey } from "../features/daily-check-in/utils/dateFormatter";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import { useDailyCheckInDates } from "../features/daily-check-in/hooks/useDailyCheckInDates";
import { useNavigate } from "react-router-dom";
import { Loader } from "@mantine/core";
import MonthlyCalendar from "../features/daily-check-in/components/MonthlyCalendar";

const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = useState(getTodayDateKey());
  const { accessToken } = useAuthenticatedUser();

  const navigate = useNavigate();

  const { checkInDates } = useDailyCheckInDates({
    accessToken: accessToken ?? "",
  });

  if (!accessToken) {
    return <Loader color="var(--color-primary)" />;
  }

  function handleDateChange(date: string) {
    setSelectedDate(date);
    navigate(`/daily-check-in/${date}`);
  }
  return (
    <div>
      <MonthlyCalendar
        value={selectedDate}
        onChange={handleDateChange}
        checkInDates={checkInDates}
      />
    </div>
  );
};

export default CalendarPage;

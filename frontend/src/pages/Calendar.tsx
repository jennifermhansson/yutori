import { useState } from "react";
import {
  getTodayDateKey,
  toApiDate,
} from "../features/daily-check-in/utils/dateFormatter";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import { useNavigate } from "react-router-dom";
import { Loader } from "@mantine/core";
import MonthlyCalendar from "../features/daily-check-in/components/MonthlyCalendar";
import { useBurnoutScoreData } from "../features/daily-check-in/hooks/useBurnoutScoreData";

const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = useState(getTodayDateKey());
  const { accessToken, isLoading, tokenError } = useAuthenticatedUser();
  const navigate = useNavigate();
  const { checkIns } = useBurnoutScoreData("30d", accessToken ?? "");
  const checkInDates = checkIns.map((c) => toApiDate(c.checkInDate));

  if (isLoading) return <Loader color="var(--color-primary)" />;
  if (tokenError) return <p>{tokenError}</p>;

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

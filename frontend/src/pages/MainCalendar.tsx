import { useState } from "react";
import Calender from "../features/daily-check-in/components/Calender";
import { getTodayDateKey } from "../features/daily-check-in/utils/dateFormatter";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import { useDailyCheckInDates } from "../features/daily-check-in/hooks/useDailyCheckInDates";
import { useNavigate } from "react-router-dom";

const MainCalender = () => {
  const [selectedDate, setSelectedDate] = useState(getTodayDateKey());
  const { accessToken } = useAuthenticatedUser();

  const navigate = useNavigate();

  const { checkInDates } = useDailyCheckInDates({
    accessToken: accessToken ?? "",
  });

  if (!accessToken) {
    return <div>Loading...</div>;
  }

  function handleDateChange(date: string) {
    setSelectedDate(date);
    navigate(`/daily-check-in/${date}`);
  }
  return (
    <div>
      <Calender
        value={selectedDate}
        onChange={handleDateChange}
        checkInDates={checkInDates}
      />
    </div>
  );
};

export default MainCalender;

import dayjs from "dayjs";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DailyCheckInForm from "../features/daily-check-in/components/DailyCheckInForm";
import { useDailyCheckIn } from "../features/daily-check-in/hooks/useDailyCheckIn";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";

export default function DailyCheckIn() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(
    dayjs().format("YYYY-MM-DD"),
  );

  const { accessToken } = useAuthenticatedUser();
  const { dailyCheckIn } = useDailyCheckIn({
    accessToken: accessToken!,
    date: selectedDate,
  });

  if (!accessToken) {
    return <div>Loading...</div>;
  }

  return (
    <DailyCheckInForm
      accessToken={accessToken!}
    initialData={dailyCheckIn || undefined}
    mode={dailyCheckIn ? "edit" : "create"}
      date={selectedDate}
      onDateChange={setSelectedDate}
      onSuccess={goToDashboard}
      onCancel={goToDashboard}
    />
  );

  function goToDashboard() {
    navigate("/dashboard");
  }
}

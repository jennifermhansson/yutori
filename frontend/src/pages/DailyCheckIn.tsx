import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import type { DailyCheckInData } from "../features/daily-check-in/types/dailyCheckIn";
import DailyCheckInForm from "../features/daily-check-in/components/DailyCheckInForm";
import { useDailyCheckIn } from "../features/daily-check-in/hooks/useDailyCheckIn";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import { getTodayDateKey } from "../features/daily-check-in/utils/dateFormatter";
import { SuccessMessage } from "../components/ui/NotificationSystem";
import { Loader } from "@mantine/core";

export default function DailyCheckIn() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState(() => getTodayDateKey());

  const { accessToken } = useAuthenticatedUser();
  const { dailyCheckIn } = useDailyCheckIn({
    accessToken: accessToken!,
    date: selectedDate,
  });

  if (!accessToken) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center">
        <Loader color="var(--color-focus)" />
      </div>
    );
  }

  return (
    <DailyCheckInForm
      accessToken={accessToken!}
      initialData={dailyCheckIn || undefined}
      mode={dailyCheckIn ? "edit" : "create"}
      date={selectedDate}
      onDateChange={setSelectedDate}
      onSuccess={handleSuccess}
      onCancel={goToDashboard}
    />
  );

  function handleSuccess(savedCheckIn: DailyCheckInData) {
    const queryKey = ["dailyCheckIn", selectedDate];
    queryClient.setQueryData(queryKey, savedCheckIn);
    void queryClient.invalidateQueries({ queryKey });
    void queryClient.invalidateQueries({ queryKey: ["burnoutScore"] });
    SuccessMessage();
    goToDashboard();
  }

  function goToDashboard() {
    navigate("/dashboard");
  }
}

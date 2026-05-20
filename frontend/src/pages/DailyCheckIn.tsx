import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import type { DailyCheckInData } from "../features/daily-check-in/types/dailyCheckIn";
import DailyCheckInForm from "../features/daily-check-in/components/DailyCheckInForm";
import { useDailyCheckIn } from "../features/daily-check-in/hooks/useDailyCheckIn";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import {
  DeleteMessage,
  SuccessMessage,
} from "../components/ui/NotificationSystem";
import { Loader } from "@mantine/core";
import {
  getTodayDateKey,
  normalizeDate,
} from "../features/daily-check-in/utils/dateFormatter";
import { useDeleteDailyCheckIn } from "../features/daily-check-in/hooks/useDeleteDailyCheckIn";

export default function DailyCheckIn() {
  const navigate = useNavigate();
  const { date: routeDate } = useParams();
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState(
    () => normalizeDate(routeDate) ?? getTodayDateKey(),
  );

  const { accessToken } = useAuthenticatedUser();
  const { dailyCheckIn } = useDailyCheckIn({
    accessToken: accessToken!,
    date: selectedDate,
  });
  const deleteCheckInMutation = useDeleteDailyCheckIn(accessToken!);

  useEffect(() => {
    if (!routeDate) {
      setSelectedDate(getTodayDateKey());
      return;
    }

    const normalized = normalizeDate(routeDate) ?? getTodayDateKey();
    setSelectedDate(normalized);
  }, [routeDate]);

  useEffect(() => {
    if (!deleteCheckInMutation.isSuccess) return;

    queryClient.removeQueries({
      queryKey: ["dailyCheckIn", selectedDate],
      exact: true,
    });
    queryClient.removeQueries({ queryKey: ["burnoutScore"] });
    DeleteMessage();
    navigate("/dashboard");
  }, [deleteCheckInMutation.isSuccess, navigate, queryClient, selectedDate]);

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
      onDateChange={handleDateChange}
      onSuccess={handleSuccess}
      onCancel={goToDashboard}
      onDelete={() => deleteCheckInMutation.mutate(selectedDate)}
      isDeleting={deleteCheckInMutation.isPending}
    />
  );

  function handleDateChange(date: string) {
    setSelectedDate(date);
    navigate(`/daily-check-in/${date}`);
  }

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

import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import type { DailyCheckInData } from "../features/daily-check-in/types/dailyCheckIn";
import DailyCheckInWizard from "../features/daily-check-in/components/DailyCheckInWizard";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import { SuccessMessage } from "../components/ui/NotificationSystem";
import { Loader } from "@mantine/core";
import {
  getTodayDateKey,
  normalizeDate,
} from "../features/daily-check-in/utils/dateFormatter";

export default function DailyCheckInWizardPage() {
  const navigate = useNavigate();
  const { date: routeDate } = useParams();
  const queryClient = useQueryClient();
  const { accessToken } = useAuthenticatedUser();

  const selectedDate = routeDate
    ? normalizeDate(routeDate) ?? getTodayDateKey()
    : getTodayDateKey();

  if (!accessToken) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center">
        <Loader color="var(--color-focus)" />
      </div>
    );
  }

  function handleSuccess(savedCheckIn: DailyCheckInData) {
    const queryKey = ["dailyCheckIn", selectedDate];
    queryClient.setQueryData(queryKey, savedCheckIn);
    void queryClient.invalidateQueries({ queryKey });
    void queryClient.invalidateQueries({ queryKey: ["burnoutScore"] });
    SuccessMessage();
    navigate("/dashboard");
  }

  return (
    <DailyCheckInWizard
      accessToken={accessToken}
      date={selectedDate}
      onSuccess={handleSuccess}
      onEscape={() => navigate(`/daily-check-in/${selectedDate}`)}
      onCancel={() => navigate("/dashboard")}
    />
  );
}
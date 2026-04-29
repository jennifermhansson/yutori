import { useEffect, useState } from "react";
import { getTodaysDailyReport } from "../../../api/dailyReport";
import type {
  DailyCheckInData,
  DailyCheckInViewMode,
} from "../types/dailyCheckIn";

type UseTodayDailyCheckInProps = {
  accessToken: string;
};

// Manages fetching data and handle state for todays check-in

export function useTodayDailyCheckIn({
  accessToken,
}: UseTodayDailyCheckInProps) {
  const [todayCheckIn, setTodayCheckIn] = useState<DailyCheckInData | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<DailyCheckInViewMode>("view");

  useEffect(() => {
    async function loadTodayCheckIn() {
      try {
        const data = await getTodaysDailyReport(accessToken);
        setTodayCheckIn(data);
      } catch (error) {
        console.error(error);
        setTodayCheckIn(null);
      } finally {
        setIsLoading(false);
      }
    }

    if (accessToken) {
      void loadTodayCheckIn();
    }
  }, [accessToken]);

  function handleCreateSuccess(savedCheckIn: DailyCheckInData) {
    setTodayCheckIn(savedCheckIn);
    setViewMode("view");
  }

  function handleEditSuccess(savedCheckIn: DailyCheckInData) {
    setTodayCheckIn(savedCheckIn);
    setViewMode("view");
  }

  return {
    todayCheckIn,
    isLoading,
    viewMode,
    setViewMode,
    handleCreateSuccess,
    handleEditSuccess,
  };
}

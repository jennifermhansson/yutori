import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getDailyReportByDate } from "../../../api/dailyReport";
import type { DailyCheckInViewMode } from "../types/dailyCheckIn";

type UseDailyCheckInProps = {
  accessToken: string;
  date: string;
};

// Manages fetching data and handle state for todays check-in

export function useDailyCheckIn({ accessToken, date }: UseDailyCheckInProps) {
  const [viewMode, setViewMode] = useState<DailyCheckInViewMode>("view");
  const queryClient = useQueryClient();

  const {
    data: dailyCheckIn = null,
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: ["dailyCheckIn", date],
    queryFn: () => getDailyReportByDate(accessToken, date),
    enabled: Boolean(accessToken) && Boolean(date),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
  });

  function handleCreateSuccess() {
    void queryClient.invalidateQueries({
      queryKey: ["dailyCheckIn", date],
    });
    setViewMode("view");
  }

  function handleEditSuccess() {
    void queryClient.invalidateQueries({
      queryKey: ["dailyCheckIn", date],
    });
    setViewMode("view");
  }

  return {
    dailyCheckIn,
    isLoading: isLoading || isFetching,
    viewMode,
    setViewMode,
    handleCreateSuccess,
    handleEditSuccess,
  };
}

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getDailyReportByDate } from "../../../api/dailyReport";
import type {
  DailyCheckInData,
  DailyCheckInViewMode,
} from "../types/dailyCheckIn";

type UseDailyCheckInProps = {
  accessToken: string;
  date: string;
};

// Manages fetching and caching data and handle state for todays check-in

export function useDailyCheckIn({ accessToken, date }: UseDailyCheckInProps) {
  const [viewMode, setViewMode] = useState<DailyCheckInViewMode>("view");
  const queryClient = useQueryClient();
  const queryKey = ["dailyCheckIn", date];

  const {
    data: dailyCheckIn = null,
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: queryKey,
    queryFn: () => getDailyReportByDate(accessToken, date),
    enabled: Boolean(accessToken) && Boolean(date),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
  });

  function handleSuccess(savedCheckIn: DailyCheckInData) {
    queryClient.setQueryData(queryKey, savedCheckIn);
    void queryClient.invalidateQueries({ queryKey });
    void queryClient.invalidateQueries({ queryKey: ["burnoutScore"] });
    setViewMode("view");
  }

  return {
    dailyCheckIn,
    isLoading: isLoading || isFetching,
    viewMode,
    setViewMode,
    handleSuccess,
  };
}

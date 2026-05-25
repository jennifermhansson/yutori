import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBurnoutScore } from "../../../api/burnoutScore";
import { calculateScoreFromEntry } from "../utils/burnoutScoreCalculator";
import type { DailyCheckInData } from "../../daily-check-in/types/dailyCheckIn";
import { getDateRange } from "../../daily-check-in/utils/dateFormatter";

type DailyCheckInWithScore = DailyCheckInData & {
  burnoutScore: number;
};

export function useBurnoutScoreData(accessToken: string) {
  const dateRange = useMemo(() => getDateRange("30d"), []);

  const { data, isLoading, error } = useQuery({
    queryKey: ["burnoutScore", "30d", dateRange.from, dateRange.to],
    queryFn: () => getBurnoutScore(dateRange.from, dateRange.to, accessToken),
    enabled: !!accessToken,
    staleTime: 5 * 60 * 1000, // Data fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
    refetchOnWindowFocus: false, // Don't refetch when switching tabs
    placeholderData: (previousData) => previousData,
  });

  const checkIns = useMemo<DailyCheckInWithScore[]>(() => {
    return (data ?? []).map((checkIn) => ({
      ...checkIn,
      burnoutScore: calculateScoreFromEntry(checkIn),
    }));
  }, [data]);

  const chartData = useMemo(() => {
    return checkIns.map((checkIn) => ({
      date: checkIn.checkInDate,
      burnoutScore: checkIn.burnoutScore,
    }));
  }, [checkIns]);

  return {
    chartData,
    checkIns,
    isLoading,
    isError: Boolean(error),
    error,
  };
}

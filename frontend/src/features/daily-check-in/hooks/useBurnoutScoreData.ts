import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBurnoutScore } from "../../../api/burnoutScore";
import {
  calculateBurnoutScore,
  getDateRange,
} from "../utils/burnoutScoreCalculator";
import type { DailyCheckInData } from "../types/dailyCheckIn";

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

  const chartData = useMemo(() => {
    return calculateBurnoutScore(data ?? null);
  }, [data]);

  return {
    chartData,
    checkIns: (data ?? []) as DailyCheckInData[],
    isLoading,
    isError: Boolean(error),
    error,
  };
}

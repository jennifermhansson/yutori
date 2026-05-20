import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllDailyReports } from "../../../api/dailyReport";
import { calculateBurnoutScore } from "../utils/burnoutScoreCalculator";

export function useAllBurnoutScores(accessToken: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["burnoutScore", "all"],
    queryFn: () => getAllDailyReports(accessToken),
    enabled: !!accessToken,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  const chartData = useMemo(
    () => calculateBurnoutScore(data ?? null),
    [data],
  );

  return {
    chartData,
    isLoading,
    isError: Boolean(error),
    error,
  };
}

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBurnoutScore } from "../../../api/burnoutScore";
import {
  calculateBurnoutScore,
  getDateRange,
} from "../utils/burnoutScoreCalculator";

export function useBurnoutScoreData(range: string, accessToken: string) {
  // Memoize date range to avoid recalculating on every render
  const dateRange = useMemo(() => getDateRange(range), [range]);

  const { data, isLoading, error } = useQuery({
    queryKey: ["burnoutScore", range, dateRange.from, dateRange.to],
    queryFn: () => getBurnoutScore(dateRange.from, dateRange.to, accessToken),
    enabled: !!accessToken,
    staleTime: 5 * 60 * 1000, // Data fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
    refetchOnWindowFocus: false, // Don't refetch when switching tabs
  });

  const chartData = useMemo(() => {
    return calculateBurnoutScore(data ?? null);
  }, [data]);

  return { chartData, isLoading, error };
}

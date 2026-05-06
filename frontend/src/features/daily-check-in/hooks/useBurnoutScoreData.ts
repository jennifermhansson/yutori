import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBurnoutScore } from "../../../api/burnoutScore";
import {
  calculateBurnoutScore,
  getDateRange,
} from "../utils/burnoutScoreCalculator";

export type range = "7d" | "30d";

export function useBurnoutScoreData(range: range, accessToken: string) {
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

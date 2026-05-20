import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getBurnoutScore } from "../../../api/burnoutScore";
import { getDateRange } from "../utils/burnoutScoreCalculator";
import { getTodayDateKey } from "../utils/dateFormatter";
import { getDailyReportByDate } from "../../../api/dailyReport";

export function usePrefetchBurnoutData(accessToken: string) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!accessToken) return;

    const dateRange = getDateRange("30d");
    const todayKey = getTodayDateKey();

    void queryClient
      .prefetchQuery({
        queryKey: ["burnoutScore", "30d", dateRange.from, dateRange.to],
        queryFn: () =>
          getBurnoutScore(dateRange.from, dateRange.to, accessToken),
        staleTime: 5 * 60 * 1000,
      })
      .catch(() => {
        /* ignore prefetch errors */
      });

    void queryClient
      .prefetchQuery({
        queryKey: ["dailyCheckIn", todayKey],
        queryFn: () => getDailyReportByDate(accessToken as string, todayKey),
        staleTime: 5 * 60 * 1000,
      })
      .catch(() => {
        /* ignore prefetch errors */
      });
  }, [accessToken, queryClient]);
}

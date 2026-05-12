import { useQuery } from "@tanstack/react-query";
import { getDailyReportsByDateSpan } from "../../../api/dailyReport";
import { getDateRange, toApiDate } from "../utils/dateFormatter";

type UseDailyCheckInDatesArgs = {
  accessToken: string;
};

export function useDailyCheckInDates({
  accessToken,
}: UseDailyCheckInDatesArgs) {
  const { from, to } = getDateRange("30d");

  const query = useQuery({
    queryKey: ["daily-check-in-dates", from, to],
    queryFn: async () => {
      const reports = await getDailyReportsByDateSpan(accessToken, from, to);

      return reports.map((report) => toApiDate(report.checkInDate));
    },
    enabled: Boolean(accessToken),
  });

  return {
    checkInDates: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
  };
}

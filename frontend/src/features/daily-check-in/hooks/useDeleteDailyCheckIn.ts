import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCheckInByDate } from "../../../api/dailyReport";

export function useDeleteDailyCheckIn(accessToken: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (date: string) => deleteCheckInByDate(accessToken, date),

    onSuccess: (_, date) => {
      queryClient.invalidateQueries({ queryKey: ["dailyCheckIn", date] });
      queryClient.invalidateQueries({ queryKey: ["dailyCheckIns"] });
      queryClient.invalidateQueries({ queryKey: ["burnoutScoreData"] });
    },
  });
}
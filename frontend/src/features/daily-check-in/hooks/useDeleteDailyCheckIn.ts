import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCheckInByDate } from "../../../api/dailyReport";

export function useDeleteDailyCheckIn(accessToken: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (date: string) => deleteCheckInByDate(accessToken, date),

    onSuccess: async (_, date) => {
      queryClient.setQueryData(["dailyCheckIn", date], null);

      await queryClient.invalidateQueries({
        queryKey: ["dailyCheckIn", date],
      });

      await queryClient.invalidateQueries({
        queryKey: ["dailyCheckIns"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["burnoutScore"],
      });
    },
  });
}

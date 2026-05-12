import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { DailyCheckInData } from "../features/daily-check-in/types/dailyCheckIn";
import { getAllDailyReports } from "../api/dailyReport";

interface DailyCheckInStore {
  dailyCheckIns: DailyCheckInData[];
  isLoading: boolean;
  error: Error | null;
  load: (accessToken: string) => Promise<void>;
  getByDate: (date: string) => DailyCheckInData | undefined;
}

export const useDailyCheckInStore = create<DailyCheckInStore>()(
  persist(
    (set, get) => ({
      dailyCheckIns: [],
      isLoading: false,
      error: null,
      load: async (accessToken) => {
        set({ isLoading: true, error: null });
        try {
          const data = await getAllDailyReports(accessToken);
          set({ dailyCheckIns: data, isLoading: false });
        } catch (e) {
          set({ error: e as Error, isLoading: false });
        }
      },
      getByDate: (date) =>
        get().dailyCheckIns.find((r) => r.checkInDate === date),
    }),
    {
      name: "daily-check-in-store",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

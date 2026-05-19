import { Loader } from "@mantine/core";
import { useAuthenticatedUser } from "../../../hooks/useAuthenticatedUser";
import { useBurnoutScoreData } from "../../daily-check-in/hooks/useBurnoutScoreData";
import { InsightsList } from "./InsightsList";

export default function InsightsContainer() {
  const { accessToken } = useAuthenticatedUser();
  const { checkIns, isLoading } = useBurnoutScoreData("7d", accessToken ?? "");

  if (isLoading) {
    return (
      <div className="flex h-75 items-center justify-center">
        <Loader color="var(--color-focus)" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-screen-2xl py-10">
      <InsightsList
        checkIns={checkIns.map((checkIn) => ({
          ...checkIn,
          burnoutScore:
            (checkIn as { burnoutScore?: number }).burnoutScore ??
            (checkIn as { burnout_score?: number }).burnout_score ??
            0,
        }))}
      />
    </div>
  );
}

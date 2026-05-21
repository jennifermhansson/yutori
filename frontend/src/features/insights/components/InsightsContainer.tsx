import { Loader } from "@mantine/core";
import { useAuthenticatedUser } from "../../../hooks/useAuthenticatedUser";
import { useBurnoutScoreData } from "../../daily-check-in/hooks/useBurnoutScoreData";
import { InsightsList } from "./InsightsList";

export default function InsightsContainer() {
  const { accessToken } = useAuthenticatedUser();
  const { checkIns, isLoading } = useBurnoutScoreData(accessToken ?? "");
  const last7 = checkIns.slice(-7);

  if (isLoading) {
    return (
      <div className="flex h-75 items-center justify-center">
        <Loader color="var(--color-focus)" />
      </div>
    );
  }

  return <InsightsList checkIns={last7} />;
}

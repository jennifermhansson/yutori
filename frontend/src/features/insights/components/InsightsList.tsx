import { InsightCard } from "./InsightCard";
import type { DailyCheckInData } from "../types/insights";
import { getInsightsForDateRange } from "../utils/getInsightsForDateRange";
import { Icons } from "../../../components/ui/iconsLibrary";

type Props = {
  checkIns: DailyCheckInData[];
};

export function InsightsList({ checkIns }: Props) {
  const insights = getInsightsForDateRange(checkIns);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex items-center justify-center gap-2">
          <h2
            className="text-3xl font-bold"
            style={{ color: "var(--color-main)" }}
          >
            Insights
          </h2>
          <Icons.sprout
            size={24}
            style={{ color: "var(--icon-health)" }}
          />
        </div>
        <p
          className="text-center text-lg"
          style={{ color: "var(--color-muted)" }}
        >
          Personalized suggestions to keep your mind and body balanced.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {insights.map((insight) => (
          <InsightCard
            key={insight.id}
            insight={insight}
          />
        ))}
      </div>
    </div>
  );
}

import { getInsightsForDateRange } from "../utils/getInsightsForDateRange";
import { Icons } from "../../../components/ui/iconsLibrary";
import type { DailyCheckInInsightData } from "../types/insights";
import { InsightCard } from "./InsightCard";

type Props = {
  checkIns: DailyCheckInInsightData[];
};

export function InsightsList({ checkIns }: Props) {
  const insights = getInsightsForDateRange(checkIns);

  if (!insights.length) {
    return null;
  }

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-semibold text-(--color-text)">
            Insights
          </h2>

          <Icons.Insights
            size={22}
            style={{ color: "var(--color-primary)" }}
          />
        </div>
      </div>

      <div
        className="border p-6 shadow-(--shadow-soft)"
        style={{
          background: "var(--container-bg)",
          borderColor: "var(--container-border)",
          borderRadius: "var(--container-border-radius)",
        }}
      >
        <div className="divide-y divide-base">
          {insights.map((insight) => (
            <InsightCard
              key={insight.id}
              insight={insight}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import { getInsightsForDateRange } from "../utils/getInsightsForDateRange";
import { Icons } from "../../../components/ui/iconsLibrary";
import type { DailyCheckInInsightData } from "../types/insights";
import { InsightCard } from "./InsightCard";

type Props = {
  checkIns: DailyCheckInInsightData[];
};

export function InsightsList({ checkIns }: Props) {
  const insights = getInsightsForDateRange(checkIns);

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-semibold text-[var(--color-text)]">
            Insights
          </h2>

          <Icons.Insights
            size={22}
            style={{ color: "var(--color-primary)" }}
          />
        </div>

        <p style={{ color: "var(--color-muted)" }}>
          Personalized suggestions based on your recent check-ins.
        </p>
      </div>

      <div
        className="rounded-3xl border p-6 shadow-[var(--shadow-soft)]"
        style={{
          background: "var(--color-surface)",
          borderColor: "var(--color-base)",
        }}
      >
        <div className="divide-y divide-[var(--color-base)]">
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

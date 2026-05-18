import { InsightCard } from "./InsightCard";
import { getInsightsForDateRange } from "../utils/getInsightsForDateRange";
import { Icons } from "../../../components/ui/iconsLibrary";
import type { DailyCheckInInsightData } from "../types/insights";

type Props = {
  checkIns: DailyCheckInInsightData[];
};

export function InsightsList({ checkIns }: Props) {
  const insights = getInsightsForDateRange(checkIns);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-center gap-2 text-center">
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

      <div className="grid gap-4 lg:grid-cols-2">
        {insights.map((insight, index) => {
          const isLast = index === insights.length - 1;
          const isOddCount = insights.length % 2 === 1;

          return (
            <div
              key={insight.id}
              className={
                isLast && isOddCount
                  ? "lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-[560px]"
                  : ""
              }
            >
              <InsightCard insight={insight} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

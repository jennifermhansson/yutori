import { INSIGHT_RULES } from "../constants/insightRules";
import type { DailyCheckInData, Insight } from "../types/insights";

export function getInsightsForDateRange(
  checkIns: DailyCheckInData[],
  limit = 5,
): Insight[] {
  return INSIGHT_RULES.filter((rule) => rule.condition(checkIns))
    .sort((a, b) => b.priority - a.priority)
    .slice(0, limit)
    .map((rule) => {
      const insight = Object.fromEntries(
        Object.entries(rule).filter(([key]) => key !== "condition"),
      ) as Insight;
      return insight;
    });
}

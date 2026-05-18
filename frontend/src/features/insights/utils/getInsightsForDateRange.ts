import { INSIGHT_DEFINITIONS } from "../constants/insightDefinitions";
import {
  toInsight,
  type DailyCheckInInsightData,
  type Insight,
} from "../types/insights";

export function getInsightsForDateRange(
  checkIns: DailyCheckInInsightData[],
  limit = 5,
): Insight[] {
  return INSIGHT_DEFINITIONS.filter((definition) =>
    definition.condition(checkIns),
  )
    .sort((a, b) => b.priority - a.priority)
    .slice(0, limit)
    .map(toInsight);
}

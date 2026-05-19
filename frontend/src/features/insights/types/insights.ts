import type { InsightIconName } from "../../../components/ui/iconsLibrary";
import type { DailyCheckInData } from "../../daily-check-in/types/dailyCheckIn";

export function toInsight(definition: InsightDefinition): Insight {
  return {
    id: definition.id,
    title: definition.title,
    description: definition.description,
    icon: definition.icon,
    category: definition.category,
    tags: definition.tags,
    priority: definition.priority,
  };
}

export type InsightsCategory =
  | "sleep"
  | "stress"
  | "focus"
  | "mindfulness"
  | "health"
  | "study"
  | "motivation";

export type InsightsIcon = InsightIconName;

export type Insight = {
  id: string;
  title: string;
  description: string;
  icon: InsightsIcon;
  category: InsightsCategory;
  tags: string[];
  priority: number;
};

export type InsightDefinition = Insight & {
  condition: (checkIns: DailyCheckInInsightData[]) => boolean;
};

export type DailyCheckInInsightData = Pick<
  DailyCheckInData,
  | "checkInDate"
  | "sleepHours"
  | "sleepRating"
  | "feelsStressed"
  | "feelsAnxious"
  | "feelsTired"
  | "feelsUnfocused"
  | "didWalk"
  | "didWorkout"
  | "didReflection"
  | "didOneImportantTask"
  | "didOneChore"
> & {
  burnoutScore: number;
};

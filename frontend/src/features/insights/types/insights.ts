import type { InsightIconName } from "../../../components/ui/iconsLibrary";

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

export type DailyCheckInData = {
  checkInDate: string;
  burnoutScore: number;

  sleepHours: number | null;
  sleepRating: number | null;

  feelsStressed: boolean | null;
  feelsAnxious: boolean | null;
  feelsTired: boolean | null;
  feelsFocused: boolean | null;

  didWalk: boolean | null;
  didWorkout: boolean | null;
  didReflection: boolean | null;
  didOneImportantTask: boolean | null;
  didOneChore: boolean | null;
};

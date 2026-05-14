import type { DailyCheckInData, Insight } from "../types/insights";
import {
  hasHighBurnoutRisk,
  hasLowFocusTrend,
  hasLowRecoveryTrend,
  hasLowSleepTrend,
  hasStressTrend,
  hasTiredTrend,
  hasPositiveHabitTrend,
} from "../utils/insightCalculations";

export type InsightRule = Insight & {
  condition: (checkIns: DailyCheckInData[]) => boolean;
};

export const INSIGHT_RULES: InsightRule[] = [
  {
    id: "five-minute-breathing",
    title: "5-Minute Breathing",
    description:
      "Your stress levels seem elevated. Take a short pause to breathe deeply.",
    icon: "wind",
    category: "mindfulness",
    tags: ["MINDFULNESS", "QUICK"],
    priority: 100,
    condition: hasStressTrend,
  },
  {
    id: "digital-sunset",
    title: "Digital Sunset",
    description:
      "Your sleep has been lower than usual. Try avoiding screens 1 hour before bed.",
    icon: "sun",
    category: "sleep",
    tags: ["SLEEP"],
    priority: 90,
    condition: hasLowSleepTrend,
  },
  {
    id: "recovery-walk",
    title: "Take a Recovery Walk",
    description:
      "You have logged fewer recovery habits lately. A short walk could help reset your energy.",
    icon: "footprints",
    category: "health",
    tags: ["HEALTH", "RECOVERY"],
    priority: 80,
    condition: hasLowRecoveryTrend,
  },
  {
    id: "slow-down-today",
    title: "Slow Down Today",
    description:
      "Your burnout score has been trending low. Try reducing your workload today.",
    icon: "heart",
    category: "stress",
    tags: ["BURNOUT", "REST"],
    priority: 110,
    condition: hasHighBurnoutRisk,
  },
  {
    id: "focus-reset",
    title: "Focus Reset",
    description:
      "Your focus has been lower recently. Try planning one clear task before starting.",
    icon: "coffee",
    category: "focus",
    tags: ["FOCUS", "STUDY"],
    priority: 70,
    condition: hasLowFocusTrend,
  },
  {
    id: "energy-check",
    title: "Energy Check",
    description:
      "You have felt tired several days lately. Consider a lighter study session today.",
    icon: "droplets",
    category: "health",
    tags: ["ENERGY", "HEALTH"],
    priority: 75,
    condition: hasTiredTrend,
  },
  {
    id: "pomodoro-technique",
    title: "Pomodoro Technique",
    description:
      "Break your study sessions into 25-minute chunks for better focus.",
    icon: "coffee",
    category: "study",
    tags: ["STUDY HACK", "FOCUS"],
    priority: 10,
    condition: () => true,
  },

  {
    id: "small-win",
    title: "Celebrate Small Wins",
    description:
      "Your recent healthy habits are building a stronger and healthier routine. Small steps create lasting change.",
    icon: "sparkles",
    category: "motivation",
    tags: ["MOTIVATION", "POSITIVE"],
    priority: 50,
    condition: hasPositiveHabitTrend,
  },
];

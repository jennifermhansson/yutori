import type { InsightDefinition } from "../types/insights";
import {
  hasBurnoutRisk,
  hasLowFocusTrend,
  hasLowRecoveryTrend,
  hasLowSleepTrend,
  hasStressTrend,
  hasTiredTrend,
  hasPositiveHabitTrend,
} from "../utils/insightCalculations";

export const INSIGHT_DEFINITIONS: InsightDefinition[] = [
  {
    id: "slow-down-today",
    title: "Slow Down Today",
    description:
      "Your burnout score has been trending high. Try reducing your workload today.",
    icon: "Heart",
    category: "stress",
    tags: ["BURNOUT", "REST"],
    priority: 10,
    condition: hasBurnoutRisk,
  },
  {
    id: "five-minute-breathing",
    title: "5-Minute Breathing",
    description:
      "Your stress levels seem elevated. Take a short pause to breathe deeply.",
    icon: "Wind",
    category: "mindfulness",
    tags: ["MINDFULNESS", "QUICK"],
    priority: 9,
    condition: hasStressTrend,
  },
  {
    id: "digital-sunset",
    title: "Digital Sunset",
    description:
      "Your sleep has been lower than usual. Try avoiding screens 1 hour before bed.",
    icon: "Sun",
    category: "sleep",
    tags: ["SLEEP"],
    priority: 8,
    condition: hasLowSleepTrend,
  },
  {
    id: "recovery-walk",
    title: "Take a Recovery Walk",
    description:
      "You have logged fewer recovery habits lately. A short walk could help reset your energy.",
    icon: "Footprints",
    category: "health",
    tags: ["HEALTH", "RECOVERY"],
    priority: 7,
    condition: hasLowRecoveryTrend,
  },
  {
    id: "small-win",
    title: "Celebrate Small Wins",
    description:
      "Your recent healthy habits are building a stronger and healthier routine. Small steps create lasting change.",
    icon: "Sparkles",
    category: "motivation",
    tags: ["MOTIVATION", "POSITIVE"],
    priority: 6,
    condition: hasPositiveHabitTrend,
  },
  {
    id: "focus-reset",
    title: "Focus Reset",
    description:
      "Your focus has been lower recently. Try planning your day and complete one chore/task.",
    icon: "Coffee",
    category: "focus",
    tags: ["FOCUS", "STUDY"],
    priority: 5,
    condition: hasLowFocusTrend,
  },
  {
    id: "energy-check",
    title: "Energy Check",
    description:
      "You have felt tired several days lately. Consider a lighter study session today.",
    icon: "Droplets",
    category: "health",
    tags: ["ENERGY", "HEALTH"],
    priority: 4,
    condition: hasTiredTrend,
  },
  {
    id: "pomodoro-technique",
    title: "Pomodoro Technique",
    description:
      "Break your study sessions into 25-minute chunks for better focus.",
    icon: "Coffee",
    category: "study",
    tags: ["STUDY HACK", "FOCUS"],
    priority: 1,
    condition: () => true,
  },
];

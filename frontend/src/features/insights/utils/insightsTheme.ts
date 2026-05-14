import type { InsightsCategory } from "../types/insights";

export const insightTheme = {
  sleep: {
    icon: "var(--icon-sleep)",
  },

  health: {
    icon: "var(--icon-health)",
  },

  stress: {
    icon: "var(--icon-stress)",
  },

  focus: {
    icon: "var(--icon-focus)",
  },

  mindfulness: {
    icon: "var(--icon-mindfulness)",
  },

  study: {
    icon: "var(--icon-study)",
  },
  motivation: {
    icon: "var(--icon-mindfulness)",
  },
} satisfies Record<
  InsightsCategory,
  {
    icon: string;
  }
>;

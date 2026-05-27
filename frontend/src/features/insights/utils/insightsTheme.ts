import type { InsightsCategory } from "../types/insights";

export const insightTheme = {
  sleep: {
    icon: "var(--icon-color)",
  },

  health: {
    icon: "var(--icon-color)",    
  },

  stress: {
   icon: "var(--icon-color)",
  },

  focus: {
    icon: "var(--icon-color)",
  },

  mindfulness: {
   icon: "var(--icon-color)",
  },

  study: {
   icon: "var(--icon-color)",
  },
  motivation: {
    icon: "var(--icon-color)",
  },
} satisfies Record<
  InsightsCategory,
  {
    icon: string;
  }
>;

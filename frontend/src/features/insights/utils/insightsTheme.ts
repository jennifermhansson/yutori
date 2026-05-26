import type { InsightsCategory } from "../types/insights";

export const insightTheme = {
  sleep: {
    icon: "var(--icon-color)",
  },

  health: {
    icon: "var(--icon-color)",
  },

  stress: {
    icon: "var(--button-border-color-sec",
  },

  focus: {
    icon: "var(--navbar-button-bg-active)",
  },

  mindfulness: {
    icon: "var(--navbar-button-bg-active)",
  },

  study: {
    icon: "var(--button-bg-color)",
  },
  motivation: {
    icon: "var(--button-bg-color)",
  },
} satisfies Record<
  InsightsCategory,
  {
    icon: string;
  }
>;

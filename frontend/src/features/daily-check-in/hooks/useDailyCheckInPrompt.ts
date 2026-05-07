import { useState } from "react";
import { getTodayDateKey } from "../utils/dateFormatter";

const DAILY_CHECK_IN_PROMPT_DISMISSED_KEY = "daily-check-in-prompt-dismissed";

// Handles prompt visibility using localStorage

export function useDailyCheckInPrompt() {
  const [isPromptDismissed, setIsPromptDismissed] = useState(() => {
    return (
      localStorage.getItem(DAILY_CHECK_IN_PROMPT_DISMISSED_KEY) ===
      getTodayDateKey()
    );
  });

  function dismissPrompt() {
    localStorage.setItem(
      DAILY_CHECK_IN_PROMPT_DISMISSED_KEY,
      getTodayDateKey(),
    );
    setIsPromptDismissed(true);
  }

  return {
    isPromptDismissed,
    dismissPrompt,
  };
}

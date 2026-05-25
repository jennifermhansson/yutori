export type BurnoutScorePoint = {
  date: string;
  burnoutScore: number;
};

export type DateRange = "1d" | "7d" | "30d";

export const rangeLabels: Record<DateRange, string> = {
  "1d": "today",
  "7d": "7 days",
  "30d": "30 days",
};

export const daysPerDateRange: Record<DateRange, number> = {
  "1d": 1,
  "7d": 7,
  "30d": 30,
};

import dayjs from "dayjs";
import {
  daysPerDateRange,
  type DateRange,
} from "../../reports/types/burnoutScore";

export const API_DATE_FORMAT = "YYYY-MM-DD";

export function toApiDate(date: string | Date) {
  return dayjs(date).format(API_DATE_FORMAT);
}

export function toDisplayDate(date: string | Date) {
  return dayjs(date).format("D MMM YYYY");
}

export function toChartDate(date: string | Date) {
  return dayjs(date).format("D/M");
}

export function formatTrailingRangeLabel(days: number): string {
  const today = dayjs();
  const start = today.subtract(days - 1, "day");

  if (start.year() === today.year()) {
    return `${start.format("MMM D")} – ${today.format("MMM D, YYYY")}`;
  }

  return `${start.format("MMM D, YYYY")} – ${today.format("MMM D, YYYY")}`;
}

export function getTodayDateKey() {
  return dayjs().format(API_DATE_FORMAT);
}

export function addDays(date: string | Date, days: number) {
  return dayjs(date).add(days, "day").format(API_DATE_FORMAT);
}

export function subtractDays(date: string | Date, days: number) {
  return dayjs(date).subtract(days, "day").format(API_DATE_FORMAT);
}

export function getDateRange(range: DateRange) {
  const days = daysPerDateRange[range];

  return {
    from: subtractDays(getTodayDateKey(), days - 1),
    to: getTodayDateKey(),
  };
}

export function getMonthDateRange(date: string | Date) {
  const month = dayjs(date);

  return {
    from: month.startOf("month").format(API_DATE_FORMAT),
    to: month.endOf("month").format(API_DATE_FORMAT),
  };
}

export function addMonths(date: string | Date, months: number) {
  return dayjs(date).add(months, "month").format(API_DATE_FORMAT);
}

export function normalizeDate(value?: string) {
  if (!value) return null;
  const parsed = dayjs(value, API_DATE_FORMAT, true);
  return parsed.isValid() ? parsed.format(API_DATE_FORMAT) : null;
}

import dayjs from "dayjs";

export const API_DATE_FORMAT = "YYYY-MM-DD";

export function toApiDate(date: string | Date) {
  return dayjs(date).format(API_DATE_FORMAT);
}

export function toDisplayDate(date: string | Date) {
  return dayjs(date).format("D MMM YYYY");
}

export function toChartDate(date: string | Date) {
  return dayjs(date).format("D MMM");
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

export function getDateRange(range: "7d" | "30d") {
  const days = range === "7d" ? 7 : 30;

  return {
    from: subtractDays(new Date(), days),
    to: getTodayDateKey(),
  };
}
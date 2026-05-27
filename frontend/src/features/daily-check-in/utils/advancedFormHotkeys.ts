import type { DailyCheckInBooleanField } from "../types/dailyCheckIn";

type BooleanFieldGroup = {
  fields: {
    name: DailyCheckInBooleanField;
  }[];
};

// Ordered to roughly follow Swedish keyboard rows by position.
const HOTKEY_ORDER = [
  "q",
  "w",
  "e",
  "r",
  "t",
  "y",
  "a",
  "s",
  "d",
  "f",
  "g",
  "h",
  "z",
  "x",
  "c",
  "v",
  "b",
  "u",
  "i",
  "o",
  "p",
  "å",
  "j",
  "k",
  "l",
  "ö",
  "ä",
  "n",
  "m",
  ",",
  ".",
  "-",
  "1",
] as const;

type HotkeyResult = {
  byField: Partial<Record<DailyCheckInBooleanField, string>>;
  byKey: Map<string, DailyCheckInBooleanField>;
};

export function createAdvancedFormHotkeys(
  groups: BooleanFieldGroup[],
): HotkeyResult {
  const byField: Partial<Record<DailyCheckInBooleanField, string>> = {};
  const byKey = new Map<string, DailyCheckInBooleanField>();

  const fields = groups.flatMap((group) => group.fields.map((field) => field.name));

  fields.forEach((field, index) => {
    const key = HOTKEY_ORDER[index];
    if (!key) return;

    byField[field] = key;
    byKey.set(key, field);
  });

  return { byField, byKey };
}

export function isDesktopHotkeysEnabled(): boolean {
  if (typeof window === "undefined") return false;

  return (
    window.matchMedia("(min-width: 1024px)").matches &&
    window.matchMedia("(pointer: fine)").matches
  );
}

export function shouldIgnoreHotkeyTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;

  if (target.isContentEditable) return true;

  const interactiveTag = target.tagName;
  if (
    interactiveTag === "INPUT" ||
    interactiveTag === "TEXTAREA" ||
    interactiveTag === "SELECT" ||
    interactiveTag === "BUTTON"
  ) {
    return true;
  }

  return false;
}

export function normalizeHotkey(key: string): string {
  return key.toLowerCase();
}

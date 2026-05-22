export type DailyCheckInData = {
  sleepHours: number | null;
  sleepRating: number | null;
  checkInDate: string;

  didWalk: boolean | null;
  didWorkout: boolean | null;
  didReflection: boolean | null;
  didOneImportantTask: boolean | null;
  didOneChore: boolean | null;

  isSick: boolean | null;
  hasHangover: boolean | null;

  hasInsomnia: boolean | null;
  hasFatigue: boolean | null;
  hasHeadache: boolean | null;
  hasMigraine: boolean | null;
  hasBrainfog: boolean | null;
  hasCravings: boolean | null;

  feelsFocused: boolean | null;
  feelsExcited: boolean | null;
  feelsHappy: boolean | null;
  feelsEnergetic: boolean | null;
  feelsInspired: boolean | null;
  feelsCalm: boolean | null;
  feelsConfident: boolean | null;
  feelsDrivenMotivated: boolean | null;
  feelsOptimisticUplifted: boolean | null;
  feelsAnxious: boolean | null;
  feelsStressed: boolean | null;
  feelsUnfocused: boolean | null;
  feelsTired: boolean | null;
  feelsNumb: boolean | null;
  feelsDrained: boolean | null;
  feelsIrritable: boolean | null;
  feelsWithdrawnIsolated: boolean | null;
  feelsSelfCritical: boolean | null;
  feelsGuilty: boolean | null;
  feelsObsessiveThoughts: boolean | null;
};

export type DailyCheckInBooleanField = Exclude<
  keyof DailyCheckInData,
  "sleepHours" | "sleepRating" | "checkInDate"
>;

export type DailyCheckInPayload = {
  sleepHours: number | null;
  sleepRating: number | null;
} & Partial<Record<DailyCheckInBooleanField, boolean>>;

export type DailyCheckInViewMode = "view" | "create" | "edit" | "wizard";

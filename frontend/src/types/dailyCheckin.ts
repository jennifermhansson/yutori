export type DailyCheckInFormData = {
  sleepHours: number;
  sleepRating: number;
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
  keyof DailyCheckInFormData,
  "sleepHours" | "sleepRating" | "checkInDate"
>;

export type DailyCheckInPayload = {
  sleepHours: number;
  sleepRating: number;
  checkInDate: string;
} & Partial<Record<DailyCheckInBooleanField, boolean>>;

export type DailyCheckInFormProps = {
  accessToken: string;
  initialData?: DailyCheckInFormData;
  mode?: "create" | "edit";
  onSuccess?: (data: DailyCheckInFormData) => void;
};

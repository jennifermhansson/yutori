export type DailyCheckInFormData = {
  sleepHours: number;
  sleepRating: number;
  checkInDate: string;

  didWalk: boolean;
  didWorkout: boolean;
  didReflection: boolean;
  didOneImportantTask: boolean;
  didOneChore: boolean;

  isSick: boolean;
  hasHangover: boolean;

  hasInsomnia: boolean;
  hasFatigue: boolean;
  hasHeadache: boolean;
  hasMigraine: boolean;
  hasBrainfog: boolean;
  hasCravings: boolean;

  feelsFocused: boolean;
  feelsExcited: boolean;
  feelsHappy: boolean;
  feelsEnergetic: boolean;
  feelsInspired: boolean;
  feelsCalm: boolean;
  feelsConfident: boolean;
  feelsDrivenMotivated: boolean;
  feelsOptimisticUplifted: boolean;
  feelsAnxious: boolean;
  feelsStressed: boolean;
  feelsUnfocused: boolean;
  feelsTired: boolean;
  feelsNumb: boolean;
  feelsDrained: boolean;
  feelsIrritable: boolean;
  feelsWithdrawnIsolated: boolean;
  feelsSelfCritical: boolean;
  feelsGuilty: boolean;
  feelsObsessiveThoughts: boolean;
};

export type DailyCheckInBooleanField = Exclude<
  keyof DailyCheckInFormData,
  "sleepHours" | "sleepRating" | "checkInDate"
>;

export type DailyCheckInFormProps = {
  accessToken: string;
};

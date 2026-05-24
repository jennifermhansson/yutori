import type { DailyCheckInData } from "../types/dailyCheckIn";

export const initialDailyCheckInFormData: DailyCheckInData = {
  sleepHours: null,
  sleepRating: null,
  checkInDate: new Date().toISOString().split("T")[0],

  didWalk: null,
  didWorkout: null,
  didReflection: null,
  didOneImportantTask: null,
  didOneChore: null,

  isSick: null,
  hasHangover: null,

  hasInsomnia: null,
  hasFatigue: null,
  hasHeadache: null,
  hasMigraine: null,
  hasBrainfog: null,
  hasCravings: null,

  feelsFocused: null,
  feelsExcited: null,
  feelsHappy: null,
  feelsEnergetic: null,
  feelsInspired: null,
  feelsCalm: null,
  feelsConfident: null,
  feelsDrivenMotivated: null,
  feelsOptimisticUplifted: null,
  feelsAnxious: null,
  feelsStressed: null,
  feelsUnfocused: null,
  feelsTired: null,
  feelsNumb: null,
  feelsDrained: null,
  feelsIrritable: null,
  feelsWithdrawnIsolated: null,
  feelsSelfCritical: null,
  feelsGuilty: null,
  feelsObsessiveThoughts: null,
};

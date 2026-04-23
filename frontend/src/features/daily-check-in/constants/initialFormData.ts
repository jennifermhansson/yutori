import type { DailyCheckInFormData } from "../types/dailyCheckin";

export const initialDailyCheckInFormData: DailyCheckInFormData = {
  sleepHours: 0,
  sleepRating: 0,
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

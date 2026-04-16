import type { DailyCheckInFormData } from "../types/dailyCheckin";

export const initialDailyCheckInFormData: DailyCheckInFormData = {
  sleepHours: 0,
  sleepRating: 0,
  checkInDate: new Date().toISOString().split("T")[0],

  didWalk: false,
  didWorkout: false,
  didReflection: false,
  didOneImportantTask: false,
  didOneChore: false,

  isSick: false,
  hasHangover: false,

  hasInsomnia: false,
  hasFatigue: false,
  hasHeadache: false,
  hasMigraine: false,
  hasBrainfog: false,
  hasCravings: false,

  feelsFocused: false,
  feelsExcited: false,
  feelsHappy: false,
  feelsEnergetic: false,
  feelsInspired: false,
  feelsCalm: false,
  feelsConfident: false,
  feelsDrivenMotivated: false,
  feelsOptimisticUplifted: false,
  feelsAnxious: false,
  feelsStressed: false,
  feelsUnfocused: false,
  feelsTired: false,
  feelsNumb: false,
  feelsDrained: false,
  feelsIrritable: false,
  feelsWithdrawnIsolated: false,
  feelsSelfCritical: false,
  feelsGuilty: false,
  feelsObsessiveThoughts: false,
};

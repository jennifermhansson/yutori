import type { FastifyRequest } from "fastify";

export type CreateDailyCheckInInput = {
  userId: number;
  sleepHours: number;
  sleepRating: number;
  didWalk?: boolean;
  didWorkout?: boolean;
  didReflection?: boolean;
  didOneImportantTask?: boolean;
  didOneChore?: boolean;
  isSick?: boolean;
  hasHangover?: boolean;
  hasInsomnia?: boolean;
  hasFatigue?: boolean;
  hasHeadache?: boolean;
  hasMigraine?: boolean;
  hasBrainfog?: boolean;
  hasCravings?: boolean;
  feelsFocused?: boolean;
  feelsExcited?: boolean;
  feelsHappy?: boolean;
  feelsEnergetic?: boolean;
  feelsInspired?: boolean;
  feelsCalm?: boolean;
  feelsConfident?: boolean;
  feelsDrivenMotivated?: boolean;
  feelsOptimisticUplifted?: boolean;
  feelsAnxious?: boolean;
  feelsStressed?: boolean;
  feelsUnfocused?: boolean;
  feelsTired?: boolean;
  feelsNumb?: boolean;
  feelsDrained?: boolean;
  feelsIrritable?: boolean;
  feelsWithdrawnIsolated?: boolean;
  feelsSelfCritical?: boolean;
  feelsGuilty?: boolean;
  feelsObsessiveThoughts?: boolean;
  checkInDate?: string;
};

export type DailyCheckIn = {
  id: number;
  userId: number;
  sleepHours: number;
  sleepRating: number;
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
  checkInDate: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateDailyCheckInRequest = FastifyRequest<{
  Params: {
    userId: string;
  };
  Body: {
    sleepHours: number;
    sleepRating: number;
    checkInDate?: string;

    didWalk?: boolean;
    didWorkout?: boolean;
    didReflection?: boolean;
    didOneImportantTask?: boolean;
    didOneChore?: boolean;

    isSick?: boolean;
    hasHangover?: boolean;

    hasInsomnia?: boolean;
    hasFatigue?: boolean;
    hasHeadache?: boolean;
    hasMigraine?: boolean;
    hasBrainfog?: boolean;
    hasCravings?: boolean;

    feelsFocused?: boolean;
    feelsExcited?: boolean;
    feelsHappy?: boolean;
    feelsEnergetic?: boolean;
    feelsInspired?: boolean;
    feelsCalm?: boolean;
    feelsConfident?: boolean;
    feelsDrivenMotivated?: boolean;
    feelsOptimisticUplifted?: boolean;
    feelsAnxious?: boolean;
    feelsStressed?: boolean;
    feelsUnfocused?: boolean;
    feelsTired?: boolean;
    feelsNumb?: boolean;
    feelsDrained?: boolean;
    feelsIrritable?: boolean;
    feelsWithdrawnIsolated?: boolean;
    feelsSelfCritical?: boolean;
    feelsGuilty?: boolean;
    feelsObsessiveThoughts?: boolean;
  };
}>;

export type DailyCheckInRow = {
  id: number;
  user_id: number;

  sleep_hours: number;
  sleep_rating: number;

  did_walk: boolean;
  did_workout: boolean;
  did_reflection: boolean;
  did_one_important_task: boolean;
  did_one_chore: boolean;

  is_sick: boolean;
  has_hangover: boolean;

  has_insomnia: boolean;
  has_fatigue: boolean;
  has_headache: boolean;
  has_migraine: boolean;
  has_brainfog: boolean;
  has_cravings: boolean;

  feels_focused: boolean;
  feels_excited: boolean;
  feels_happy: boolean;
  feels_energetic: boolean;
  feels_inspired: boolean;
  feels_calm: boolean;
  feels_confident: boolean;
  feels_driven_motivated: boolean;
  feels_optimistic_uplifted: boolean;
  feels_anxious: boolean;
  feels_stressed: boolean;
  feels_unfocused: boolean;
  feels_tired: boolean;
  feels_numb: boolean;
  feels_drained: boolean;
  feels_irritable: boolean;
  feels_withdrawn_isolated: boolean;
  feels_self_critical: boolean;
  feels_guilty: boolean;
  feels_obsessive_thoughts: boolean;

  check_in_date: string;
  created_at: string;
  updated_at: string;
};

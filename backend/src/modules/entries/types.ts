/**
|--------------------------------------------------
| 1. Domain: Main business logic model (CheckInDomain)
| 2. API: Incoming data (CheckInCreateRequest, CheckInUpdateRequest)
| 3. Internal: Payload with userId (CheckInCreatePayload, CheckInUpdatePayload)
| 4. Database: Entity (CheckInEntity)
| 5. API: Public user data (DailyReport)
|--------------------------------------------------
*/

/**
|--------------------------------------------------
| Domain: Main business logic model (camelCase, includes all fields)
|--------------------------------------------------
*/
export type CheckInDomain = {
  id: number;
  userId: number;
  sleepHours: number;
  sleepRating: number;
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
  checkInDate: string;
  createdAt: string;
  updatedAt: string;
};

/**
|--------------------------------------------------
| API: Incoming data from frontend (no userId)
|--------------------------------------------------
*/
export type CheckInCreateRequest = Omit<
  CheckInDomain,
  "id" | "userId" | "createdAt" | "updatedAt"
>;
export type CheckInUpdateRequest = Partial<CheckInCreateRequest>;

/**
|--------------------------------------------------
| Internal: Payload
|--------------------------------------------------
*/

export type CheckInCreateInput = CheckInCreateRequest & { userId: number };

// export type CheckInPayload = {
//   userId: number;
//   sleepHours: number;
//   sleepRating: number;
//   didWalk?: boolean;
//   didWorkout?: boolean;
//   didReflection?: boolean;
//   didOneImportantTask?: boolean;
//   didOneChore?: boolean;
//   isSick?: boolean;
//   hasHangover?: boolean;
//   hasInsomnia?: boolean;
//   hasFatigue?: boolean;
//   hasHeadache?: boolean;
//   hasMigraine?: boolean;
//   hasBrainfog?: boolean;
//   hasCravings?: boolean;
//   feelsFocused?: boolean;
//   feelsExcited?: boolean;
//   feelsHappy?: boolean;
//   feelsEnergetic?: boolean;
//   feelsInspired?: boolean;
//   feelsCalm?: boolean;
//   feelsConfident?: boolean;
//   feelsDrivenMotivated?: boolean;
//   feelsOptimisticUplifted?: boolean;
//   feelsAnxious?: boolean;
//   feelsStressed?: boolean;
//   feelsUnfocused?: boolean;
//   feelsTired?: boolean;
//   feelsNumb?: boolean;
//   feelsDrained?: boolean;
//   feelsIrritable?: boolean;
//   feelsWithdrawnIsolated?: boolean;
//   feelsSelfCritical?: boolean;
//   feelsGuilty?: boolean;
//   feelsObsessiveThoughts?: boolean;
//   checkInDate?: string;
// };

export type DailyReport = Omit<CheckInDomain, "id" | "userId">;

export type CheckInEntity = {
  id: number;
  user_id: number;
  sleep_hours: number;
  sleep_rating: number;
  did_walk: boolean | null;
  did_workout: boolean | null;
  did_reflection: boolean | null;
  did_one_important_task: boolean | null;
  did_one_chore: boolean | null;
  is_sick: boolean | null;
  has_hangover: boolean | null;
  has_insomnia: boolean | null;
  has_fatigue: boolean | null;
  has_headache: boolean | null;
  has_migraine: boolean | null;
  has_brainfog: boolean | null;
  has_cravings: boolean | null;
  feels_focused: boolean | null;
  feels_excited: boolean | null;
  feels_happy: boolean | null;
  feels_energetic: boolean | null;
  feels_inspired: boolean | null;
  feels_calm: boolean | null;
  feels_confident: boolean | null;
  feels_driven_motivated: boolean | null;
  feels_optimistic_uplifted: boolean | null;
  feels_anxious: boolean | null;
  feels_stressed: boolean | null;
  feels_unfocused: boolean | null;
  feels_tired: boolean | null;
  feels_numb: boolean | null;
  feels_drained: boolean | null;
  feels_irritable: boolean | null;
  feels_withdrawn_isolated: boolean | null;
  feels_self_critical: boolean | null;
  feels_guilty: boolean | null;
  feels_obsessive_thoughts: boolean | null;
  check_in_date: string;
  created_at: string;
  updated_at: string;
};

/**
|--------------------------------------------------
| Types Overview
|--------------------------------------------------
| 1. CheckIn: Canonical business logic model (all fields, camelCase)
| 2. CheckInCreateRequest, CheckInUpdateRequest: API request types (frontend → backend)
| 3. CheckInCreateInput, CheckInUpdateInput: Service layer input types (backend internal)
| 4. CheckInEntity: Database entity type (all fields, snake_case)
| 5. CheckInEntityCreateInput, CheckInEntityUpdateInput: Repository layer input types (for DB inserts/updates)
| 6. DailyReport: API response type (backend → frontend)
|--------------------------------------------------
*/

/**
|--------------------------------------------------
| Domain: Main business logic model (camelCase, includes all fields)
|--------------------------------------------------
| The canonical business logic representation of a check-in.
| Used throughout the application for core logic and mapping.
*/
export type CheckIn = {
  id: number;
  userId: number;
  sleepHours: number | null;
  sleepRating: number | null;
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
| API Request Types (Frontend → Backend)
|--------------------------------------------------
| Types representing the shape of data expected from the frontend.
| - Create: All fields required. Excludes: id, userId, and timestamps.
| - Update: All fields optional. Excludes: id, userId, and timestamps.
*/
export type CheckInCreateRequest = Omit<
  CheckIn,
  "id" | "userId" | "createdAt" | "updatedAt" | "checkInDate"
>;
export type CheckInUpdateRequest = Partial<CheckInCreateRequest>;

/**
|--------------------------------------------------
| Service Layer Input Types (Backend Internal)
|--------------------------------------------------
| Types used internally in the service layer after authentication.
| - Create: All fields required. Includes userId. Excludes id and timestamps.
| - Update: All fields optional (expect userId which is required). Includes userId. Excludes id, and timestamps.
*/
export type CheckInCreateInput = CheckInCreateRequest & {
  userId: number;
  checkInDate: string;
};
export type CheckInUpdateInput = CheckInUpdateRequest & {
  userId: number;
  checkInDate?: string;
};

/**
|--------------------------------------------------
| Database Entity Type
|--------------------------------------------------
| Representation of a check-in as stored in the database.
| - All fields, snake_case, matches DB schema.
*/
export type CheckInEntity = {
  id: number;
  user_id: number;
  sleep_hours: number | null;
  sleep_rating: number | null;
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

/**
|--------------------------------------------------
| Database Input Types
|--------------------------------------------------
*/
export type CheckInEntityCreateInput = Omit<
  CheckInEntity,
  "id" | "created_at" | "updated_at"
>;

export type CheckInEntityUpdateInput = Partial<CheckInEntityCreateInput> & {
  user_id: number;
};

/**
|--------------------------------------------------
| API Response Type (Backend → Frontend)
|--------------------------------------------------
| Type for public API output sent to the frontend.
| - Excludes id and userId.
*/
export type DailyReport = Omit<CheckIn, "id" | "userId">;

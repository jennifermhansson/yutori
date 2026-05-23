import type {
  CheckInCreateInput,
  CheckIn,
  CheckInEntity,
  CheckInEntityCreateInput,
  CheckInUpdateInput,
  DailyReport,
  CheckInEntityUpdateInput,
} from "./types";

export const EntryMapper = {
  toDomain(row: CheckInEntity): CheckIn {
    return {
      id: row.id,
      userId: row.user_id,
      sleepHours: row.sleep_hours,
      sleepRating: row.sleep_rating,
      didWalk: row.did_walk,
      didWorkout: row.did_workout,
      didReflection: row.did_reflection,
      didOneImportantTask: row.did_one_important_task,
      didOneChore: row.did_one_chore,
      isSick: row.is_sick,
      hasHangover: row.has_hangover,
      hasInsomnia: row.has_insomnia,
      hasFatigue: row.has_fatigue,
      hasHeadache: row.has_headache,
      hasMigraine: row.has_migraine,
      hasBrainfog: row.has_brainfog,
      hasCravings: row.has_cravings,
      feelsFocused: row.feels_focused,
      feelsExcited: row.feels_excited,
      feelsHappy: row.feels_happy,
      feelsEnergetic: row.feels_energetic,
      feelsInspired: row.feels_inspired,
      feelsCalm: row.feels_calm,
      feelsConfident: row.feels_confident,
      feelsDrivenMotivated: row.feels_driven_motivated,
      feelsOptimisticUplifted: row.feels_optimistic_uplifted,
      feelsAnxious: row.feels_anxious,
      feelsStressed: row.feels_stressed,
      feelsUnfocused: row.feels_unfocused,
      feelsTired: row.feels_tired,
      feelsNumb: row.feels_numb,
      feelsDrained: row.feels_drained,
      feelsIrritable: row.feels_irritable,
      feelsWithdrawnIsolated: row.feels_withdrawn_isolated,
      feelsSelfCritical: row.feels_self_critical,
      feelsGuilty: row.feels_guilty,
      feelsObsessiveThoughts: row.feels_obsessive_thoughts,
      checkInDate: row.check_in_date,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  },

  toEntityInput(input: CheckInCreateInput): CheckInEntityCreateInput {
    return {
      user_id: input.userId,
      sleep_hours: input.sleepHours ?? null,
      sleep_rating: input.sleepRating ?? null,
      did_walk: input.didWalk ?? null,
      did_workout: input.didWorkout ?? null,
      did_reflection: input.didReflection ?? null,
      did_one_important_task: input.didOneImportantTask ?? null,
      did_one_chore: input.didOneChore ?? null,
      is_sick: input.isSick ?? null,
      has_hangover: input.hasHangover ?? null,
      has_insomnia: input.hasInsomnia ?? null,
      has_fatigue: input.hasFatigue ?? null,
      has_headache: input.hasHeadache ?? null,
      has_migraine: input.hasMigraine ?? null,
      has_brainfog: input.hasBrainfog ?? null,
      has_cravings: input.hasCravings ?? null,
      feels_focused: input.feelsFocused ?? null,
      feels_excited: input.feelsExcited ?? null,
      feels_happy: input.feelsHappy ?? null,
      feels_energetic: input.feelsEnergetic ?? null,
      feels_inspired: input.feelsInspired ?? null,
      feels_calm: input.feelsCalm ?? null,
      feels_confident: input.feelsConfident ?? null,
      feels_driven_motivated: input.feelsDrivenMotivated ?? null,
      feels_optimistic_uplifted: input.feelsOptimisticUplifted ?? null,
      feels_anxious: input.feelsAnxious ?? null,
      feels_stressed: input.feelsStressed ?? null,
      feels_unfocused: input.feelsUnfocused ?? null,
      feels_tired: input.feelsTired ?? null,
      feels_numb: input.feelsNumb ?? null,
      feels_drained: input.feelsDrained ?? null,
      feels_irritable: input.feelsIrritable ?? null,
      feels_withdrawn_isolated: input.feelsWithdrawnIsolated ?? null,
      feels_self_critical: input.feelsSelfCritical ?? null,
      feels_guilty: input.feelsGuilty ?? null,
      feels_obsessive_thoughts: input.feelsObsessiveThoughts ?? null,
      check_in_date: input.checkInDate ?? new Date().toISOString().slice(0, 10),
    };
  },

  toPartialEntityInput(input: CheckInUpdateInput): CheckInEntityUpdateInput {
    const result: CheckInEntityUpdateInput = {
      user_id: input.userId,
    };

    if (input.sleepHours !== undefined) result.sleep_hours = input.sleepHours;
    if (input.sleepRating !== undefined)
      result.sleep_rating = input.sleepRating;
    if (input.didWalk !== undefined) result.did_walk = input.didWalk;
    if (input.didWorkout !== undefined) result.did_workout = input.didWorkout;
    if (input.didReflection !== undefined)
      result.did_reflection = input.didReflection;
    if (input.didOneImportantTask !== undefined)
      result.did_one_important_task = input.didOneImportantTask;
    if (input.didOneChore !== undefined)
      result.did_one_chore = input.didOneChore;
    if (input.isSick !== undefined) result.is_sick = input.isSick;
    if (input.hasHangover !== undefined)
      result.has_hangover = input.hasHangover;
    if (input.hasInsomnia !== undefined)
      result.has_insomnia = input.hasInsomnia;
    if (input.hasFatigue !== undefined) result.has_fatigue = input.hasFatigue;
    if (input.hasHeadache !== undefined)
      result.has_headache = input.hasHeadache;
    if (input.hasMigraine !== undefined)
      result.has_migraine = input.hasMigraine;
    if (input.hasBrainfog !== undefined)
      result.has_brainfog = input.hasBrainfog;
    if (input.hasCravings !== undefined)
      result.has_cravings = input.hasCravings;
    if (input.feelsFocused !== undefined)
      result.feels_focused = input.feelsFocused;
    if (input.feelsExcited !== undefined)
      result.feels_excited = input.feelsExcited;
    if (input.feelsHappy !== undefined) result.feels_happy = input.feelsHappy;
    if (input.feelsEnergetic !== undefined)
      result.feels_energetic = input.feelsEnergetic;
    if (input.feelsInspired !== undefined)
      result.feels_inspired = input.feelsInspired;
    if (input.feelsCalm !== undefined) result.feels_calm = input.feelsCalm;
    if (input.feelsConfident !== undefined)
      result.feels_confident = input.feelsConfident;
    if (input.feelsDrivenMotivated !== undefined)
      result.feels_driven_motivated = input.feelsDrivenMotivated;
    if (input.feelsOptimisticUplifted !== undefined)
      result.feels_optimistic_uplifted = input.feelsOptimisticUplifted;
    if (input.feelsAnxious !== undefined)
      result.feels_anxious = input.feelsAnxious;
    if (input.feelsStressed !== undefined)
      result.feels_stressed = input.feelsStressed;
    if (input.feelsUnfocused !== undefined)
      result.feels_unfocused = input.feelsUnfocused;
    if (input.feelsTired !== undefined) result.feels_tired = input.feelsTired;
    if (input.feelsNumb !== undefined) result.feels_numb = input.feelsNumb;
    if (input.feelsDrained !== undefined)
      result.feels_drained = input.feelsDrained;
    if (input.feelsIrritable !== undefined)
      result.feels_irritable = input.feelsIrritable;
    if (input.feelsWithdrawnIsolated !== undefined)
      result.feels_withdrawn_isolated = input.feelsWithdrawnIsolated;
    if (input.feelsSelfCritical !== undefined)
      result.feels_self_critical = input.feelsSelfCritical;
    if (input.feelsGuilty !== undefined)
      result.feels_guilty = input.feelsGuilty;
    if (input.feelsObsessiveThoughts !== undefined)
      result.feels_obsessive_thoughts = input.feelsObsessiveThoughts;
    if (input.checkInDate !== undefined)
      result.check_in_date = input.checkInDate;

    return result;
  },

  toDailyReport(checkIn: CheckIn): DailyReport {
    const { id: _id, userId: _userId, ...dailyReport } = checkIn;
    return dailyReport;
  },
};

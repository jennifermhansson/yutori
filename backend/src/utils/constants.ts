export const UPLIFTER_OPTIONS = [
  { key: "didWalk", label: "<20 min walk" },
  { key: "didWorkout", label: "Workout" },
  { key: "didReflection", label: "Reflection" },
  { key: "didOneImportantTask", label: "One important task" },
  { key: "didOneChore", label: "One chore" },
] as const;

export const DOWNGRADER_OPTIONS = [
  { key: "isSick", label: "Sick / flu" },
  { key: "hasHangover", label: "Hangover" },
] as const;

export const SYMPTOM_OPTIONS = [
  { key: "hasInsomnia", label: "Insomnia" },
  { key: "hasFatigue", label: "Fatigue" },
  { key: "hasHeadache", label: "Headache" },
  { key: "hasMigraine", label: "Migraine" },
  { key: "hasBrainfog", label: "Brainfog" },
  { key: "hasCravings", label: "Cravings" },
] as const;

export const FEELING_OPTIONS = [
  { key: "feelsFocused", label: "Focused" },
  { key: "feelsExcited", label: "Excited" },
  { key: "feelsHappy", label: "Happy" },
  { key: "feelsEnergetic", label: "Energetic" },
  { key: "feelsInspired", label: "Inspired" },
  { key: "feelsCalm", label: "Calm" },
  { key: "feelsConfident", label: "Confident" },
  { key: "feelsDrivenMotivated", label: "Driven / Motivated" },
  { key: "feelsOptimisticUplifted", label: "Optimistic / Uplifted" },
  { key: "feelsAnxious", label: "Anxious" },
  { key: "feelsStressed", label: "Stressed" },
  { key: "feelsUnfocused", label: "Unfocused" },
  { key: "feelsTired", label: "Tired" },
  { key: "feelsNumb", label: "Numb" },
  { key: "feelsDrained", label: "Drained" },
  { key: "feelsIrritable", label: "Irritable" },
  { key: "feelsWithdrawnIsolated", label: "Withdrawn / Isolated" },
  { key: "feelsSelfCritical", label: "Self-critical" },
  { key: "feelsGuilty", label: "Guilty" },
  { key: "feelsObsessiveThoughts", label: "Obsessive thoughts" },
] as const;

export const BOOLEAN_CHECK_IN_FIELDS = [
  ...UPLIFTER_OPTIONS,
  ...DOWNGRADER_OPTIONS,
  ...SYMPTOM_OPTIONS,
  ...FEELING_OPTIONS,
] as const;

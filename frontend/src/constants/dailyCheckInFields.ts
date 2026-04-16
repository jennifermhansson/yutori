import type { DailyCheckInBooleanField } from "../types/dailyCheckin";

type BooleanFieldGroup = {
  title: string;
  fields: {
    name: DailyCheckInBooleanField;
    label: string;
  }[];
};
export const BOOLEAN_FIELD_GROUPS: BooleanFieldGroup[] = [
  {
    title: "Habits",
    fields: [
      { name: "didWalk", label: "Walked" },
      { name: "didWorkout", label: "Worked out" },
      { name: "didReflection", label: "Reflected" },
      { name: "didOneImportantTask", label: "Completed one important task" },
      { name: "didOneChore", label: "Completed one chore" },
    ],
  },
  {
    title: "Conditions",
    fields: [
      { name: "isSick", label: "Sick" },
      { name: "hasHangover", label: "Hungover" },
    ],
  },
  {
    title: "Symptoms",
    fields: [
      { name: "hasInsomnia", label: "Insomnia" },
      { name: "hasFatigue", label: "Fatigue" },
      { name: "hasHeadache", label: "Headache" },
      { name: "hasMigraine", label: "Migraine" },
      { name: "hasBrainfog", label: "Brain fog" },
      { name: "hasCravings", label: "Cravings" },
    ],
  },
  {
    title: "Feelings",
    fields: [
      { name: "feelsFocused", label: "Focused" },
      { name: "feelsExcited", label: "Excited" },
      { name: "feelsHappy", label: "Happy" },
      { name: "feelsEnergetic", label: "Energetic" },
      { name: "feelsInspired", label: "Inspired" },
      { name: "feelsCalm", label: "Calm" },
      { name: "feelsConfident", label: "Confident" },
      { name: "feelsDrivenMotivated", label: "Driven / motivated" },
      { name: "feelsOptimisticUplifted", label: "Optimistic / uplifted" },
      { name: "feelsAnxious", label: "Anxious" },
      { name: "feelsStressed", label: "Stressed" },
      { name: "feelsUnfocused", label: "Unfocused" },
      { name: "feelsTired", label: "Tired" },
      { name: "feelsNumb", label: "Numb" },
      { name: "feelsDrained", label: "Drained" },
      { name: "feelsIrritable", label: "Irritable" },
      { name: "feelsWithdrawnIsolated", label: "Withdrawn / isolated" },
      { name: "feelsSelfCritical", label: "Self-critical" },
      { name: "feelsGuilty", label: "Guilty" },
      { name: "feelsObsessiveThoughts", label: "Obsessive thoughts" },
    ],
  },
];

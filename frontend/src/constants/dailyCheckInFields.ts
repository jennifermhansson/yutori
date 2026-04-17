import type { DailyCheckInBooleanField } from "../types/dailyCheckin";

type BooleanFieldGroup = {
  title: string;
  fields: {
    name: DailyCheckInBooleanField;
    label: string;
    emoji?: string;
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
      { name: "feelsFocused", label: "Focused", emoji: "🎯" },
      { name: "feelsExcited", label: "Excited", emoji: "🤩" },
      { name: "feelsHappy", label: "Happy", emoji: "😊" },
      { name: "feelsEnergetic", label: "Energetic", emoji: "⚡" },
      { name: "feelsInspired", label: "Inspired", emoji: "💡" },
      { name: "feelsCalm", label: "Calm", emoji: "😌" },
      { name: "feelsConfident", label: "Confident", emoji: "😎" },
      {
        name: "feelsDrivenMotivated",
        label: "Driven / motivated",
        emoji: "🔥",
      },
      {
        name: "feelsOptimisticUplifted",
        label: "Optimistic / uplifted",
        emoji: "🌈",
      },

      { name: "feelsAnxious", label: "Anxious", emoji: "😟" },
      { name: "feelsStressed", label: "Stressed", emoji: "😰" },
      { name: "feelsUnfocused", label: "Unfocused", emoji: "😵‍💫" },
      { name: "feelsTired", label: "Tired", emoji: "😴" },
      { name: "feelsNumb", label: "Numb", emoji: "😶" },
      { name: "feelsDrained", label: "Drained", emoji: "🪫" },
      { name: "feelsIrritable", label: "Irritable", emoji: "😤" },
      {
        name: "feelsWithdrawnIsolated",
        label: "Withdrawn / isolated",
        emoji: "🚪",
      },
      { name: "feelsSelfCritical", label: "Self-critical", emoji: "🪞" },
      { name: "feelsGuilty", label: "Guilty", emoji: "😔" },
      {
        name: "feelsObsessiveThoughts",
        label: "Obsessive thoughts",
        emoji: "🔁",
      },
    ],
  },
];

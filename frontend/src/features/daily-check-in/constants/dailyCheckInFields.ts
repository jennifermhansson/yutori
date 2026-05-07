import type { DailyCheckInBooleanField } from "../types/dailyCheckIn";

type BooleanFieldGroup = {
  title: string;
  fields: {
    name: DailyCheckInBooleanField;
    label: string;
    emoji?: string;
    scoreImpact?: number;
  }[];
};

type SleepFieldGroup = {
  title: string;
  fields: {
    name: "sleepHours" | "sleepRating";
    label: string;
  }[];
};

export const SLEEP_FIELD_GROUP: SleepFieldGroup[] = [
  {
    title: "Sleep",
    fields: [
      { name: "sleepHours", label: "Sleep Hours" },
      { name: "sleepRating", label: "Sleep Rating" },
    ],
  },
];

export const BOOLEAN_FIELD_GROUPS: BooleanFieldGroup[] = [
  {
    title: "Habits",
    fields: [
      { name: "didWalk", label: "Walked", scoreImpact: -5 },
      { name: "didWorkout", label: "Worked out", scoreImpact: -10 },
      { name: "didReflection", label: "Reflected", scoreImpact: -5 },
      {
        name: "didOneImportantTask",
        label: "Completed one important task",
        scoreImpact: -5,
      },
      { name: "didOneChore", label: "Completed one chore", scoreImpact: -5 },
    ],
  },
  {
    title: "Conditions",
    fields: [
      { name: "isSick", label: "Sick", scoreImpact: -10 },
      { name: "hasHangover", label: "Hungover", scoreImpact: -15 },
    ],
  },
  {
    title: "Symptoms",
    fields: [
      { name: "hasInsomnia", label: "Insomnia", scoreImpact: -5 },
      { name: "hasFatigue", label: "Fatigue", scoreImpact: -5 },
      { name: "hasHeadache", label: "Headache", scoreImpact: -5 },
      { name: "hasMigraine", label: "Migraine", scoreImpact: -5 },
      { name: "hasBrainfog", label: "Brain fog", scoreImpact: -5 },
      { name: "hasCravings", label: "Cravings", scoreImpact: -5 },
    ],
  },
  {
    title: "Feelings",
    fields: [
      { name: "feelsFocused", label: "Focused", emoji: "🎯", scoreImpact: -5 },
      { name: "feelsExcited", label: "Excited", emoji: "🤩", scoreImpact: -5 },
      { name: "feelsHappy", label: "Happy", emoji: "😊", scoreImpact: -5 },
      {
        name: "feelsEnergetic",
        label: "Energetic",
        emoji: "⚡",
        scoreImpact: -5,
      },
      {
        name: "feelsInspired",
        label: "Inspired",
        emoji: "💡",
        scoreImpact: -5,
      },
      { name: "feelsCalm", label: "Calm", emoji: "😌", scoreImpact: -5 },
      {
        name: "feelsConfident",
        label: "Confident",
        emoji: "😎",
        scoreImpact: -5,
      },
      {
        name: "feelsDrivenMotivated",
        label: "Driven / motivated",
        emoji: "🔥",
        scoreImpact: -5,
      },
      {
        name: "feelsOptimisticUplifted",
        label: "Optimistic / uplifted",
        emoji: "🌈",
        scoreImpact: -5,
      },

      { name: "feelsAnxious", label: "Anxious", emoji: "😟", scoreImpact: +5 },
      {
        name: "feelsStressed",
        label: "Stressed",
        emoji: "😰",
        scoreImpact: +5,
      },
      {
        name: "feelsUnfocused",
        label: "Unfocused",
        emoji: "😵‍💫",
        scoreImpact: +5,
      },
      { name: "feelsTired", label: "Tired", emoji: "😴", scoreImpact: +5 },
      { name: "feelsNumb", label: "Numb", emoji: "😶", scoreImpact: +5 },
      { name: "feelsDrained", label: "Drained", emoji: "🪫", scoreImpact: +5 },
      {
        name: "feelsIrritable",
        label: "Irritable",
        emoji: "😤",
        scoreImpact: +5,
      },
      {
        name: "feelsWithdrawnIsolated",
        label: "Withdrawn / isolated",
        emoji: "🚪",
        scoreImpact: +5,
      },
      {
        name: "feelsSelfCritical",
        label: "Self-critical",
        emoji: "🪞",
        scoreImpact: +5,
      },
      { name: "feelsGuilty", label: "Guilty", emoji: "😔", scoreImpact: +5 },
      {
        name: "feelsObsessiveThoughts",
        label: "Obsessive thoughts",
        emoji: "🔁",
        scoreImpact: +5,
      },
    ],
  },
];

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
      { name: "didWalk", label: "Walked", scoreImpact: -2 },
      { name: "didWorkout", label: "Worked out", scoreImpact: -5 },
      { name: "didReflection", label: "Reflected", scoreImpact: -3 },

      {
        name: "didOneImportantTask",
        label: "Completed one important task",
        scoreImpact: -4,
      },

      {
        name: "didOneChore",
        label: "Completed one chore",
        scoreImpact: -2,
      },
    ],
  },
  {
    title: "Conditions",
    fields: [
      { name: "isSick", label: "Sick", scoreImpact: +20 },
      { name: "hasHangover", label: "Hungover", scoreImpact: +25 },
    ],
  },
  {
    title: "Symptoms",
    fields: [
      { name: "hasInsomnia", label: "Insomnia", scoreImpact: +20 },
      { name: "hasFatigue", label: "Fatigue", scoreImpact: +12 },
      { name: "hasHeadache", label: "Headache", scoreImpact: +8 },
      { name: "hasMigraine", label: "Migraine", scoreImpact: +15 },
      { name: "hasBrainfog", label: "Brain fog", scoreImpact: +10 },
      { name: "hasCravings", label: "Cravings", scoreImpact: +5 },
    ],
  },
  {
    title: "Feelings",
    fields: [
      { name: "feelsFocused", label: "Focused", scoreImpact: -4 },
      { name: "feelsExcited", label: "Excited", scoreImpact: -3 },
      { name: "feelsHappy", label: "Happy", scoreImpact: -3 },
      { name: "feelsEnergetic", label: "Energetic", scoreImpact: -4 },
      { name: "feelsInspired", label: "Inspired", scoreImpact: -3 },
      { name: "feelsCalm", label: "Calm", scoreImpact: -5 },
      { name: "feelsConfident", label: "Confident", scoreImpact: -4 },

      {
        name: "feelsDrivenMotivated",
        label: "Driven / motivated",
        scoreImpact: -4,
      },

      {
        name: "feelsOptimisticUplifted",
        label: "Optimistic / uplifted",
        scoreImpact: -4,
      },

      { name: "feelsAnxious", label: "Anxious", scoreImpact: +15 },

      {
        name: "feelsStressed",
        label: "Stressed",
        scoreImpact: +18,
      },

      {
        name: "feelsUnfocused",
        label: "Unfocused",
        scoreImpact: +10,
      },

      { name: "feelsTired", label: "Tired", scoreImpact: +10 },

      { name: "feelsNumb", label: "Numb", scoreImpact: +15 },

      { name: "feelsDrained", label: "Drained", scoreImpact: +18 },

      {
        name: "feelsIrritable",
        label: "Irritable",
        scoreImpact: +10,
      },

      {
        name: "feelsWithdrawnIsolated",
        label: "Withdrawn / isolated",
        scoreImpact: +15,
      },

      {
        name: "feelsSelfCritical",
        label: "Self-critical",
        scoreImpact: +12,
      },

      { name: "feelsGuilty", label: "Guilty", scoreImpact: +10 },

      {
        name: "feelsObsessiveThoughts",
        label: "Obsessive thoughts",
        scoreImpact: +15,
      },
    ],
  },
];

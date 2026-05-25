import { MoodSwitchGroup } from "../../daily-check-in/components/MoodSwitchGroup";
import type {
  DailyCheckInData,
  DailyCheckInBooleanField,
} from "../../daily-check-in/types/dailyCheckIn";

// Dubbelkolla constants
const MOOD_FIELDS = [
  {
    name: "feelsHappy" as DailyCheckInBooleanField,
    label: "Happy",
    emoji: "😊",
  },
  {
    name: "feelsStressed" as DailyCheckInBooleanField,
    label: "Stressed",
    emoji: "😫",
  },
  {
    name: "feelsAnxious" as DailyCheckInBooleanField,
    label: "Anxious",
    emoji: "😟",
  },
  { name: "feelsCalm" as DailyCheckInBooleanField, label: "Calm", emoji: "😌" },
  {
    name: "feelsEnergetic" as DailyCheckInBooleanField,
    label: "Energetic",
    emoji: "⚡",
  },
  {
    name: "feelsTired" as DailyCheckInBooleanField,
    label: "Tired",
    emoji: "🥱",
  },
];

type Props = {
  formData: DailyCheckInData;
  onChange: (field: DailyCheckInBooleanField, value: boolean) => void;
};

export default function WizardStepMood({ formData, onChange }: Props) {
  return (
    <MoodSwitchGroup
      title=""
      fields={MOOD_FIELDS}
      formData={formData}
      onChange={onChange}
    />
  );
}

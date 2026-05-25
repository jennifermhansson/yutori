import { SymptomsSwitchGroup } from "../../daily-check-in/components/SymptomsSwitchGroup";
import type {
  DailyCheckInData,
  DailyCheckInBooleanField,
} from "../../../features/daily-check-in/types/dailyCheckIn";

const SYMPTOM_FIELDS = [
  { name: "isSick" as DailyCheckInBooleanField, label: "Sick" },
  { name: "hasHangover" as DailyCheckInBooleanField, label: "Hangover" },
  { name: "hasInsomnia" as DailyCheckInBooleanField, label: "Insomnia" },
  { name: "hasFatigue" as DailyCheckInBooleanField, label: "Fatigue" },
  { name: "hasHeadache" as DailyCheckInBooleanField, label: "Headache" },
  { name: "hasMigraine" as DailyCheckInBooleanField, label: "Migraine" },
  { name: "hasBrainfog" as DailyCheckInBooleanField, label: "Brain Fog" },
  { name: "hasCravings" as DailyCheckInBooleanField, label: "Cravings" },
];

type Props = {
  values: DailyCheckInData;
  onToggle: (field: DailyCheckInBooleanField, value: boolean) => void;
};

export default function WizardStepSymptoms({ values, onToggle }: Props) {
  return (
    <SymptomsSwitchGroup
      fields={SYMPTOM_FIELDS}
      formData={values}
      onChange={onToggle}
    />
  );
}
import type { DailyCheckInData, DailyCheckInBooleanField } from "../../../features/daily-check-in/types/dailyCheckIn";

const SYMPTOM_FIELDS: { id: DailyCheckInBooleanField; label: string }[] = [
  { id: "isSick", label: "Sick" },
  { id: "hasHangover", label: "Hangover" },
  { id: "hasInsomnia", label: "Insomnia" },
  { id: "hasFatigue", label: "Fatigue" },
  { id: "hasHeadache", label: "Headache" },
  { id: "hasMigraine", label: "Migraine" },
  { id: "hasBrainfog", label: "Brain Fog" },
  { id: "hasCravings", label: "Cravings" },
];

type Props = {
  values: DailyCheckInData;
  onToggle: (field: DailyCheckInBooleanField, value: boolean) => void;
};

export default function WizardStepSymptoms({ values, onToggle }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {SYMPTOM_FIELDS.map((symptom) => {
        const isSelected = !!values[symptom.id];

        return (
          <button
            key={symptom.id}
            type="button"
            onClick={() => onToggle(symptom.id, !isSelected)}
            className={`rounded-lg border p-3 text-sm font-medium transition-colors ${
              isSelected
                ? "border-primary bg-primary/30 text-primary"
                : "border-gray-200 text-main/70 hover:border-primary/50 hover:bg-gray-50"
            }`}
          >
            {symptom.label}
          </button>
        );
      })}
    </div>
  );
}
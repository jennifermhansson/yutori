import { useState, type FormEvent } from "react";
import type {
  DailyCheckInBooleanField,
  DailyCheckInFormData,
  DailyCheckInFormProps,
} from "../../types/dailyCheckin";
import { initialDailyCheckInFormData } from "../../constants/initialFormData";
import { createDailyCheckIn } from "../../api/dailyCheckIn";
import { BOOLEAN_FIELD_GROUPS } from "../../constants/dailyCheckInFields";

export default function DailyCheckInForm({
  accessToken,
}: DailyCheckInFormProps) {
  const [formData, setFormData] = useState<DailyCheckInFormData>(
    initialDailyCheckInFormData,
  );

  function toggleField(field: DailyCheckInBooleanField) {
    setFormData((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      await createDailyCheckIn(accessToken, formData);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Daily check-in</h2>

      <div>
        <label>Sleep hours</label>
        <input
          type="number"
          value={formData.sleepHours}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              sleepHours: Number(e.target.value),
            }))
          }
        />
      </div>

      <div>
        <label>Sleep rating</label>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() =>
              setFormData((prev) => ({
                ...prev,
                sleepRating: n,
              }))
            }
          >
            {n}
          </button>
        ))}
      </div>

      {BOOLEAN_FIELD_GROUPS.map((group) => (
        <div key={group.title}>
          <h3>{group.title}</h3>

          {group.fields.map((field) => (
            <button
              key={field.name}
              type="button"
              onClick={() => toggleField(field.name)}
            >
              {field.label}: {formData[field.name] ? "Yes" : "No"}
            </button>
          ))}
        </div>
      ))}

      <button type="submit">Save</button>
    </form>
  );
}

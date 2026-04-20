import { useState, type FormEvent } from "react";
import type {
  DailyCheckInBooleanField,
  DailyCheckInFormData,
  DailyCheckInPayload,
} from "../../types/dailyCheckin";
import { initialDailyCheckInFormData } from "../../constants/initialFormData";
import { BOOLEAN_FIELD_GROUPS } from "../../constants/dailyCheckInFields";
import { resolveSleepHours, type SleepInputMode } from "../../utils/sleepHours";
import { createTodaysReport } from "../../api/createTodaysReport";
import { editTodaysReport } from "../../api/editTodayReport";

type Props = {
  accessToken: string;
  initialData?: DailyCheckInFormData;
  mode?: "create" | "edit";
  onSuccess?: (data: DailyCheckInFormData) => void;
};

export default function DailyCheckInForm({
  accessToken,
  initialData,
  mode = "create",
  onSuccess,
}: Props) {
  const [formData, setFormData] = useState<DailyCheckInFormData>(
    initialData ?? initialDailyCheckInFormData,
  );
  const [sleepMode, setSleepMode] = useState<SleepInputMode>("hours");
  const [sleepFrom, setSleepFrom] = useState("");
  const [sleepTo, setSleepTo] = useState("");

  function toggleField(field: DailyCheckInBooleanField) {
    setFormData((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const sleepHours = resolveSleepHours(
      sleepMode,
      formData.sleepHours,
      sleepFrom,
      sleepTo,
    );

    if (sleepHours === null) {
      alert("Invalid sleep input");
      return;
    }

    const checkInDate = formData.checkInDate?.slice(0, 10);
    if (!checkInDate) {
      alert("Check-in date is required");
      return;
    }

    const booleanPayload = Object.fromEntries(
      BOOLEAN_FIELD_GROUPS.flatMap((group) =>
        group.fields
          .map((field) => [field.name, formData[field.name]] as const)
          .filter(([, value]) => value !== null),
      ),
    ) as Partial<Record<DailyCheckInBooleanField, boolean>>;

    const payload: DailyCheckInPayload = {
      sleepHours,
      sleepRating: formData.sleepRating,
      checkInDate,
      ...booleanPayload,
    };

    console.log("mode:", mode);
    console.log("payload:", payload);

    try {
      const savedData =
        mode === "edit"
          ? await editTodaysReport(accessToken, payload)
          : await createTodaysReport(accessToken, payload);

      onSuccess?.(savedData);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{mode === "edit" ? "Edit daily check-in" : "Daily check-in"}</h2>

      <div>
        <label>Sleep Hours</label>

        <div>
          <button
            type="button"
            onClick={() => setSleepMode("hours")}
          >
            Hours
          </button>
          <button
            type="button"
            onClick={() => setSleepMode("time-range")}
          >
            From / Till
          </button>
        </div>

        {sleepMode === "hours" ? (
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
        ) : (
          <>
            <input
              type="time"
              value={sleepFrom}
              onChange={(e) => setSleepFrom(e.target.value)}
            />
            <input
              type="time"
              value={sleepTo}
              onChange={(e) => setSleepTo(e.target.value)}
            />
          </>
        )}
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
              {field.emoji} {field.label}:{" "}
              {formData[field.name] === null
                ? "Not set"
                : formData[field.name]
                  ? "Yes"
                  : "No"}
            </button>
          ))}
        </div>
      ))}

      <button type="submit">{mode === "edit" ? "Update" : "Save"}</button>
    </form>
  );
}

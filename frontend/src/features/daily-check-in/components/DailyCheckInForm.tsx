import { useEffect, useState, type FormEvent } from "react";
import dayjs from "dayjs";
import { MiniCalendar } from "@mantine/dates";
import { Icons } from "../../../components/ui/iconsLibrary";
import { initialDailyCheckInFormData } from "../constants/initialFormData";
import { BOOLEAN_FIELD_GROUPS } from "../constants/dailyCheckInFields";
import { resolveSleepHours, type SleepInputMode } from "../utils/sleepHours";
import {
  createCheckInByDate,
  updateCheckInByDate,
} from "../../../api/dailyReport";
import type {
  DailyCheckInBooleanField,
  DailyCheckInData,
  DailyCheckInPayload,
} from "../types/dailyCheckIn";

type Props = {
  accessToken: string;
  initialData?: DailyCheckInData;
  mode?: "create" | "edit";
  date: string;
  onDateChange: (date: string) => void;
  onSuccess?: (data: DailyCheckInData) => void;
  onCancel?: () => void;
};

export default function DailyCheckInForm({
  accessToken,
  initialData,
  mode = "create",
  date,
  onDateChange,
  onSuccess,
  onCancel,
}: Props) {
  const [formData, setFormData] = useState<DailyCheckInData>(
    initialData ?? initialDailyCheckInFormData,
  );
  const [sleepMode, setSleepMode] = useState<SleepInputMode>("hours");
  const [sleepFrom, setSleepFrom] = useState("");
  const [sleepTo, setSleepTo] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setFormData(initialData ?? initialDailyCheckInFormData);
    setSleepMode("hours");
    setSleepFrom("");
    setSleepTo("");
  }, [date, initialData]);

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
      ...booleanPayload,
    };

    try {
      setIsSubmitting(true);

      const savedCheckIn =
        mode === "edit"
          ? await updateCheckInByDate(accessToken, date, payload)
          : await createCheckInByDate(accessToken, date, payload);

      onSuccess?.(savedCheckIn);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <h2 className="text-lg font-semibold text-main">
        {mode === "edit" ? "Edit daily check-in" : "Daily check-in"}
      </h2>

      <div>
        <label className="mb-2 block font-medium">Check-in date</label>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              onDateChange(dayjs(date).subtract(1, "day").format("YYYY-MM-DD"))
            }
            className="rounded-md border p-2"
            aria-label="Previous day"
          >
            <Icons.ArrowLeft className="h-4 w-4" />
          </button>

          <MiniCalendar
            date={date}
            onDateChange={onDateChange}
            value={date}
            nextControlProps={{ "aria-label": "Next range" }}
            previousControlProps={{ "aria-label": "Previous range" }}
            numberOfDays={1}
          />

          <button
            type="button"
            onClick={() =>
              onDateChange(dayjs(date).add(1, "day").format("YYYY-MM-DD"))
            }
            className="rounded-md border p-2"
            aria-label="Next day"
          >
            <Icons.ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div>
        <label className="mb-2 block font-medium">Sleep Hours</label>

        <div className="mb-3 flex gap-2">
          <button
            type="button"
            onClick={() => setSleepMode("hours")}
            className="rounded-md border px-3 py-2"
          >
            Hours
          </button>

          <button
            type="button"
            onClick={() => setSleepMode("time-range")}
            className="rounded-md border px-3 py-2"
          >
            From / To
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
            className="rounded-md border px-3 py-2"
          />
        ) : (
          <div className="flex gap-2">
            <input
              type="time"
              value={sleepFrom}
              onChange={(e) => setSleepFrom(e.target.value)}
              className="rounded-md border px-3 py-2"
            />

            <input
              type="time"
              value={sleepTo}
              onChange={(e) => setSleepTo(e.target.value)}
              className="rounded-md border px-3 py-2"
            />
          </div>
        )}
      </div>

      <div>
        <label className="mb-2 block font-medium">Sleep rating</label>

        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  sleepRating: rating,
                }))
              }
              className="rounded-md border px-3 py-2"
            >
              {rating}
            </button>
          ))}
        </div>
      </div>

      {BOOLEAN_FIELD_GROUPS.map((group) => (
        <div key={group.title}>
          <h3 className="mb-2 font-semibold">{group.title}</h3>

          <div className="flex flex-col gap-2">
            {group.fields.map((field) => (
              <button
                key={field.name}
                type="button"
                onClick={() => toggleField(field.name)}
                className="rounded-md border px-3 py-2 text-left"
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
        </div>
      ))}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-primary px-4 py-2 font-semibold text-inverted shadow-sm transition hover:bg-primary-hover disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : mode === "edit" ? "Update" : "Save"}
        </button>

        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border px-4 py-2 font-semibold"
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}

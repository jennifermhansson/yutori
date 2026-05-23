import { useEffect, useState, type FormEvent } from "react";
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
import { DateNavigator } from "./DateNavigator";
import { getTodayDateKey } from "../utils/dateFormatter";
import SleepHourSlider from "../../../components/ui/SleepHourSlider";
import SleepRating from "../../../components/ui/SleepRating";
import { MoodSwitchGroup } from "../../../components/ui/MoodSwitchGroup";
import {
  ErrorMessage,
  InvalidSleep,
} from "../../../components/ui/NotificationSystem";
import { openDeleteModal } from "../../../components/ui/ModalsManager";
import { Icons } from "../../../components/ui/iconsLibrary";

type Props = {
  accessToken: string;
  initialData?: DailyCheckInData;
  mode?: "create" | "edit";
  date: string;
  onDateChange: (date: string) => void;
  onSuccess?: (data: DailyCheckInData) => void;
  onCancel?: () => void;
  onDelete?: () => void;
  isDeleting?: boolean;
};

export default function DailyCheckInForm({
  accessToken,
  initialData,
  mode = "create",
  date,
  onDateChange,
  onSuccess,
  onCancel,
  isDeleting,
  onDelete,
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

  function updateBooleanField(field: DailyCheckInBooleanField, value: boolean) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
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
      InvalidSleep();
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
      ErrorMessage();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-3xl flex-col items-stretch space-y-6"
    >
      <h2 className="text-center text-lg font-semibold text-main">
        {mode === "edit" ? "Edit daily check-in" : "Daily check-in"}
      </h2>

      <div className="w-full">
        <div className="flex items-center justify-center gap-3">
          <DateNavigator
            date={date}
            onDateChange={onDateChange}
            disableNext={date === getTodayDateKey()}
          />
        </div>
      </div>

      <div className="w-full rounded-2xl border border-line bg-white p-6 shadow-sm shadow-black/5">
        <SleepHourSlider
          value={formData.sleepHours}
          onChange={(value) => {
            setSleepMode("hours");
            setFormData((prev) => ({
              ...prev,
              sleepHours: value,
            }));
          }}
        />

        <div className="mt-6 flex flex-col items-center">
          <SleepRating
            value={formData.sleepRating}
            onChange={(value) => {
              setFormData((prev) => ({
                ...prev,
                sleepRating: value,
              }));
            }}
          />
        </div>
      </div>

      {BOOLEAN_FIELD_GROUPS.map((group) => (
        <MoodSwitchGroup
          key={group.title}
          title={group.title}
          fields={group.fields}
          formData={formData}
          onChange={updateBooleanField}
        />
      ))}
      <div className="flex justify-center gap-3">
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

        {mode === "edit" && onDelete && (
          <button
            type="button"
            disabled={isDeleting}
            onClick={() =>
              openDeleteModal({
                onConfirm: onDelete,
                isDeleting,
              })
            }
            className="bg-[var(--color-focus)] text-[var(--color-inverted)] rounded-lg border px-4 py-2 font-semibold disabled:opacity-50"
          >
            <Icons.delete />
          </button>
        )}
      </div>
    </form>
  );
}

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { initialDailyCheckInFormData } from "../constants/initialFormData";
import { BOOLEAN_FIELD_GROUPS } from "../constants/dailyCheckInFields";
import {
  createCheckInByDate,
  updateCheckInByDate,
} from "../../../api/dailyReport";
import type {
  DailyCheckInBooleanField,
  DailyCheckInData,
  DailyCheckInPayload,
} from "../types/dailyCheckIn";
import { DateNavigator } from "../../DateNavigator";
import { getTodayDateKey } from "../utils/dateFormatter";
import SleepHourSlider from "./SleepHourSlider";
import SleepRating from "./SleepRating";
import { MoodSwitchGroup } from "./MoodSwitchGroup";
import { ErrorMessage } from "../../../components/ui/NotificationSystem";
import { openDeleteModal } from "../../../components/ui/ModalsManager";
import { Icons } from "../../../components/ui/iconsLibrary";
import {
  createAdvancedFormHotkeys,
  isDesktopHotkeysEnabled,
  normalizeHotkey,
  shouldIgnoreHotkeyTarget,
} from "../utils/advancedFormHotkeys";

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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const advancedFormHotkeys = useMemo(
    () => createAdvancedFormHotkeys(BOOLEAN_FIELD_GROUPS),
    [],
  );

  useEffect(() => {
    setFormData(initialData ?? initialDailyCheckInFormData);
  }, [date, initialData]);

  function updateBooleanField(field: DailyCheckInBooleanField, value: boolean) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!isDesktopHotkeysEnabled()) return;
      if (event.defaultPrevented) return;
      if (event.repeat) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (shouldIgnoreHotkeyTarget(event.target)) return;

      const normalizedKey = normalizeHotkey(event.key);
      const targetField = advancedFormHotkeys.byKey.get(normalizedKey);
      if (!targetField) return;

      event.preventDefault();
      setFormData((prev) => ({
        ...prev,
        [targetField]: prev[targetField] !== true,
      }));
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [advancedFormHotkeys.byKey]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const booleanPayload = Object.fromEntries(
      BOOLEAN_FIELD_GROUPS.flatMap((group) =>
        group.fields
          .map((field) => [field.name, formData[field.name]] as const)
          .filter(([, value]) => value !== null),
      ),
    ) as Partial<Record<DailyCheckInBooleanField, boolean>>;

    const payload: DailyCheckInPayload = {
      sleepHours: formData.sleepHours,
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

      <div
        className="w-full border p-6 shadow-(--shadow-soft)"
        style={{
          background: "var(--container-bg)",
          borderColor: "var(--container-border)",
          borderRadius: "var(--container-border-radius)",
        }}
      >
        <SleepHourSlider
          value={formData.sleepHours}
          onChange={(value) => {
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
          hotkeys={advancedFormHotkeys.byField}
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
            className="btn-secondary"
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
            className="bg-(--color-focus) text-inverted rounded-lg border px-4 py-2 font-semibold disabled:opacity-50"
          >
            <Icons.Delete />
          </button>
        )}
      </div>
    </form>
  );
}

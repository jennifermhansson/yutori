import { useState } from "react";
import WizardStepSleep from "./WizardStepSleep";
import WizardStepSymptoms from "./WizardStepSymptoms";
import WizardStepMood from "./WizardStepMood";
import { initialDailyCheckInFormData } from "../../daily-check-in/constants/initialFormData";
import { createCheckInByDate } from "../../../api/dailyReport";
import { ErrorMessage } from "../../../components/ui/NotificationSystem";

import type {
  DailyCheckInData,
  DailyCheckInBooleanField,
  DailyCheckInPayload,
} from "../../daily-check-in/types/dailyCheckIn";
import { Icons } from "../../../components/ui/iconsLibrary";

type Props = {
  accessToken: string;
  date: string;
  onSuccess: (data: DailyCheckInData) => void;
  onEscape: () => void;
  onCancel: () => void;
};

export default function DailyCheckInWizard({
  accessToken,
  date,
  onSuccess,
  onEscape,
  onCancel,
}: Props) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<DailyCheckInData>(
    initialDailyCheckInFormData,
  );

  function updateBooleanField(field: DailyCheckInBooleanField, value: boolean) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  async function handleFinish() {
    try {
      setIsSubmitting(true);

      const booleanPayload = Object.fromEntries(
        Object.entries(formData).filter(
          ([key, value]) =>
            key !== "sleepHours" &&
            key !== "sleepRating" &&
            key !== "checkInDate" &&
            value !== null,
        ),
      ) as Partial<Record<DailyCheckInBooleanField, boolean>>;

      const payload: DailyCheckInPayload = {
        sleepHours: formData.sleepHours,
        sleepRating: formData.sleepRating,
        ...booleanPayload,
      };

      const savedCheckIn = await createCheckInByDate(
        accessToken,
        date,
        payload,
      );
      onSuccess(savedCheckIn);
    } catch (error) {
      console.error(error);
      ErrorMessage();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center space-y-6">
      <div className="w-full max-w-md rounded-2xl p-8 ">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-sm  text-main">Step {currentStep} of 3</span>
        </div>

        <div className="mb-8 min-h-200px">
          {currentStep === 1 && (
            <div>
              <h2 className="mb-6 text-lg font-bold">How did you sleep?</h2>
              <div className="flex justify-center m-10">
                <Icons.Heart
                  size={70}
                  color="#F8D99A"
                />
              </div>
              <WizardStepSleep
                sleepHours={formData.sleepHours}
                sleepRating={formData.sleepRating}
                onHoursChange={(val) =>
                  setFormData((prev) => ({ ...prev, sleepHours: val }))
                }
                onRatingChange={(val) =>
                  setFormData((prev) => ({ ...prev, sleepRating: val }))
                }
              />
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2
                className="mb-6 text-lg font-bold"
                data-cy="symptoms-title"
              >
                Any physical symptoms?
              </h2>
              <div className="flex justify-center m-10">
                <Icons.Sprout
                  size={70}
                  color="#F8D99A"
                />
              </div>
              <WizardStepSymptoms
                values={formData}
                onToggle={updateBooleanField}
              />
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <h2
                className="mb-6 text-lg font-bold"
                data-cy="mood-title"
              >
                How is your mood today?
              </h2>
              <div className="flex justify-center m-10">
                <Icons.Sun
                  size={70}
                  color="#F8D99A"
                />
              </div>
              <WizardStepMood
                formData={formData}
                onChange={updateBooleanField}
              />
            </div>
          )}
        </div>

        <div className=" border-t border-line pt-6">
          <div className="flex justify-start mb-5 text-sm text-muted text-underline ">
            <button
              type="button"
              onClick={onEscape}
              className="bg-[var(--navbar-button-bg-hover)] text-[var(--muted-text)] rounded-2xl p-1 flex items-center cursor-pointer"
              data-cy="wizard-advanced-form-button"
            >
              Do advanced check-in
              <Icons.ArrowRight size={20} />
            </button>
          </div>
          <div className="flex justify-between">
            {currentStep === 1 ? (
              <button
                type="button"
                onClick={onCancel}
                className="bg-muted text-inverted rounded-lg px-4 py-2 text-sm cursor-pointer"
                data-cy="wizard-cancel-button"
              >
                Cancel
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCurrentStep((prev) => (prev - 1) as 1 | 2)}
                className="bg-muted text-inverted rounded-lg px-4 py-2 text-sm cursor-pointer "
                data-cy="wizard-back-button"
              >
                Back
              </button>
            )}

            {currentStep === 3 ? (
              <button
                type="button"
                disabled={isSubmitting}
                className="rounded-lg bg-primary px-4 py-2 text-sm text-inverted cursor-pointer"
                onClick={handleFinish}
                data-cy="wizard-finish-button"
              >
                {isSubmitting ? "Saving..." : "Done"}
              </button>
            ) : (
              <button
                type="button"
                className="rounded-lg bg-primary px-4 py-2 text-sm text-inverted cursor-pointer"
                onClick={() => setCurrentStep((prev) => (prev + 1) as 2 | 3)}
                data-cy="wizard-next-button"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import SleepHourSlider from "../../daily-check-in/components/SleepHourSlider";
import SleepRating from "../../daily-check-in/components/SleepRating";

type Props = {
  sleepHours: number | null;
  sleepRating: number | null;
  onHoursChange: (hours: number | null) => void;
  onRatingChange: (rating: number | null) => void;
};

export default function WizardStepSleep({
  sleepHours,
  sleepRating,
  onHoursChange,
  onRatingChange,
}: Props) {
  return (
    <div className="flex flex-col items-center gap-6">
      <SleepHourSlider value={sleepHours} onChange={onHoursChange} />
      <SleepRating value={sleepRating} onChange={onRatingChange} />
    </div>
  );
}

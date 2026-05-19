import SleepHourSlider from "../../../components/ui/SleepHourSlider";
import SleepRating from "../../../components/ui/SleepRating";

type Props = {
  sleepHours: number;
  sleepRating: number;
  onHoursChange: (hours: number) => void;
  onRatingChange: (rating: number) => void;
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

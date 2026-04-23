import type { DailyCheckInData } from "../types/dailyCheckIn";
import DailyCheckInSummary from "./DailyCheckInSummary";

type Props = {
  checkIn: DailyCheckInData;
  onEdit: () => void;
};

// Displays saved check-in with summary and edit action

export default function DailyCheckInCard({ checkIn, onEdit }: Props) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-xl shadow-black/20">
      <h2 className="mb-4 text-lg font-semibold text-main">Today's check-in</h2>

      <DailyCheckInSummary checkIn={checkIn} />

      <button
        type="button"
        className="mt-5 rounded-lg bg-primary px-3 py-2 font-semibold text-inverted shadow-sm transition hover:bg-primary-hover"
        onClick={onEdit}
      >
        Edit today's check-in
      </button>
    </div>
  );
}

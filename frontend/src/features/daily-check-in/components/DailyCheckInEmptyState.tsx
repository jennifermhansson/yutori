type Props = {
  onCreate: () => void;
};

// Shown when no check-in exists and prompt is dismissed

export default function DailyCheckInEmptyState({ onCreate }: Props) {
  return (
    <div className="w-52 max-w-sm rounded-xl bg-white p-7 text-center shadow-xl shadow-black/30">
      <p className="mb-4 text-s text-main">
        You haven't created a check-in for today.
      </p>

      <button
        type="button"
        className="rounded-lg bg-primary px-3 py-2 font-semibold text-inverted shadow-sm transition hover:bg-primary-hover"
        onClick={onCreate}
      >
        Create today's check-in
      </button>
    </div>
  );
}

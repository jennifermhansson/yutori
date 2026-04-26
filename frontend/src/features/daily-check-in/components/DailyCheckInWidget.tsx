import DailyCheckInForm from "./DailyCheckInForm";
import DailyCheckInPromptModal from "./DailyCheckInPromptModal";
import { useDailyCheckInPrompt } from "../hooks/useDailyCheckInPrompt";
import { useTodayDailyCheckIn } from "../hooks/useTodayDailyCheckIn";
import DailyCheckInCard from "./DailyCheckInSummaryCard";

type Props = {
  accessToken: string;
};

// Controls the daily check-in flow and decides which view to render

export default function DailyCheckInWidget({ accessToken }: Props) {
  const {
    todayCheckIn,
    isLoading,
    viewMode,
    setViewMode,
    handleCreateSuccess,
    handleEditSuccess,
  } = useTodayDailyCheckIn({ accessToken });

  const { isPromptDismissed, dismissPrompt } = useDailyCheckInPrompt();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (viewMode === "create") {
    return (
      <DailyCheckInForm
        accessToken={accessToken}
        mode="create"
        onSuccess={handleCreateSuccess}
        onCancel={() => setViewMode("view")}
      />
    );
  }

  if (viewMode === "edit") {
    return (
      <DailyCheckInForm
        accessToken={accessToken}
        initialData={todayCheckIn ?? undefined}
        mode="edit"
        onSuccess={handleEditSuccess}
        onCancel={() => setViewMode("view")}
      />
    );
  }

  if (!todayCheckIn && !isPromptDismissed) {
    return (
      <DailyCheckInPromptModal
        isOpen={true}
        onClose={dismissPrompt}
        onRegister={() => setViewMode("create")}
      />
    );
  }

  if (!todayCheckIn) {
    return (
      <div className="w-52 max-w-sm rounded-xl bg-white p-7 text-center shadow-xl shadow-black/30">
        <p className="mb-4 text-s text-main">
          You haven't created a check-in for today.
        </p>

        <button
          type="button"
          className="rounded-lg bg-primary px-3 py-2 font-semibold text-inverted shadow-sm transition hover:bg-primary-hover"
          onClick={() => setViewMode("create")}
        >
          Create today's check-in
        </button>
      </div>
    );
  }

  return (
    <DailyCheckInCard
      checkIn={todayCheckIn}
      onEdit={() => setViewMode("edit")}
    />
  );
}

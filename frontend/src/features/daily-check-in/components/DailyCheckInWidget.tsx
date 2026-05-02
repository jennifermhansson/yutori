import dayjs from "dayjs";
import { useState } from "react";
import DailyCheckInForm from "./DailyCheckInForm";
import DailyCheckInPromptModal from "./DailyCheckInPromptModal";
import { useDailyCheckInPrompt } from "../hooks/useDailyCheckInPrompt";
import { useDailyCheckIn } from "../hooks/useDailyCheckIn";
import DailyCheckInCard from "./DailyCheckInSummaryCard";

type Props = {
  accessToken: string;
};

export default function DailyCheckInWidget({ accessToken }: Props) {
  const [selectedDate, setSelectedDate] = useState(
    dayjs().format("YYYY-MM-DD"),
  );

  const {
    dailyCheckIn,
    isLoading,
    viewMode,
    setViewMode,
    handleCreateSuccess,
    handleEditSuccess,
  } = useDailyCheckIn({ accessToken, date: selectedDate });

  const { isPromptDismissed, dismissPrompt } = useDailyCheckInPrompt();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (viewMode === "create") {
    return (
      <DailyCheckInForm
        accessToken={accessToken}
        mode="create"
        date={selectedDate}
        onDateChange={setSelectedDate}
        onSuccess={handleCreateSuccess}
        onCancel={() => setViewMode("view")}
      />
    );
  }

  if (viewMode === "edit") {
    return (
      <DailyCheckInForm
        accessToken={accessToken}
        initialData={dailyCheckIn ?? undefined}
        mode="edit"
        date={selectedDate}
        onDateChange={setSelectedDate}
        onSuccess={handleEditSuccess}
        onCancel={() => setViewMode("view")}
      />
    );
  }

  if (!dailyCheckIn && !isPromptDismissed) {
    return (
      <DailyCheckInPromptModal
        isOpen={true}
        onClose={dismissPrompt}
        onRegister={() => setViewMode("create")}
      />
    );
  }

  if (!dailyCheckIn) {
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

  return <DailyCheckInCard checkIn={dailyCheckIn} />;
}

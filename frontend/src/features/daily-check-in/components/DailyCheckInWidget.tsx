import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DailyCheckInForm from "./DailyCheckInForm";
import DailyCheckInPromptModal from "./DailyCheckInPromptModal";
import { useDailyCheckInPrompt } from "../hooks/useDailyCheckInPrompt";
import { useDailyCheckIn } from "../hooks/useDailyCheckIn";
import DailyCheckInCard from "./DailyCheckInSummaryCard";
import { Loader } from "@mantine/core";
import { toApiDate } from "../utils/dateFormatter";

type Props = {
  accessToken: string;
};

export default function DailyCheckInWidget({ accessToken }: Props) {
  const [selectedDate, setSelectedDate] = useState(() => toApiDate(new Date()));
  const navigate = useNavigate();

  const { dailyCheckIn, isLoading, viewMode, setViewMode, handleSuccess } =
    useDailyCheckIn({ accessToken, date: selectedDate });

  const { isPromptDismissed, dismissPrompt } = useDailyCheckInPrompt();

  if (isLoading) {
    return <Loader color="var(--color-focus)" />;
  }

  if (viewMode === "create") {
    return (
      <DailyCheckInForm
        accessToken={accessToken}
        mode="create"
        date={selectedDate}
        onDateChange={setSelectedDate}
        onSuccess={handleSuccess}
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
        onSuccess={handleSuccess}
        onCancel={() => setViewMode("view")}
      />
    );
  }

  // Blocket för "wizard" är nu borttaget härifrån

  if (!dailyCheckIn && !isPromptDismissed) {
    return (
      <DailyCheckInPromptModal
        isOpen={true}
        onClose={dismissPrompt}
        onRegister={() => navigate("/daily-check-in-wizard")}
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
          onClick={() => navigate("/daily-check-in-wizard")}
        >
          Create today's check-in
        </button>
      </div>
    );
  }

  return <DailyCheckInCard checkIn={dailyCheckIn} />;
}
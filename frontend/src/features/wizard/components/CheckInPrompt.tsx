import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDailyCheckInPrompt } from "../../daily-check-in/hooks/useDailyCheckInPrompt";
import { useDailyCheckIn } from "../../daily-check-in/hooks/useDailyCheckIn";
import { toApiDate } from "../../daily-check-in/utils/dateFormatter";
import DailyCheckInPromptModal from "./DailyCheckInPromptModal";

type Props = {
  accessToken: string;
};

export default function CheckInPrompt({ accessToken }: Props) {
  const navigate = useNavigate();
  const { isPromptDismissed, dismissPrompt } = useDailyCheckInPrompt();
  const [selectedDate] = useState(() => toApiDate(new Date()));

  const { dailyCheckIn, isLoading } = useDailyCheckIn({
    accessToken,
    date: selectedDate,
  });

  if (dailyCheckIn || isLoading || isPromptDismissed) {
    return null;
  }

  return (
    <DailyCheckInPromptModal
      isOpen={true}
      onClose={dismissPrompt}
      onRegister={() => navigate("/daily-check-in-wizard")}
    />
  );
}
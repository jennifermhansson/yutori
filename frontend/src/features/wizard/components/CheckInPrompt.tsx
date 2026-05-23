import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDailyCheckInPrompt } from "../../daily-check-in/hooks/useDailyCheckInPrompt";
import { useDailyCheckIn } from "../../daily-check-in/hooks/useDailyCheckIn";
import { toApiDate } from "../../daily-check-in/utils/dateFormatter";
import { openDailyCheckInPromptModal } from "../../../components/ui/ModalsManager";

type Props = {
  accessToken: string;
};

export default function CheckInPrompt({ accessToken }: Props) {
  const navigate = useNavigate();
  const { isPromptDismissed, dismissPrompt } = useDailyCheckInPrompt();
  const [selectedDate] = useState(() => toApiDate(new Date()));
  const hasOpenedPrompt = useRef(false);

  const { dailyCheckIn, isLoading } = useDailyCheckIn({
    accessToken,
    date: selectedDate,
  });

  useEffect(() => {
    if (dailyCheckIn || isLoading || isPromptDismissed) return;
    if (hasOpenedPrompt.current) return;

    hasOpenedPrompt.current = true;

    openDailyCheckInPromptModal({
      onClose: dismissPrompt,
      onRegister: () => {
        dismissPrompt();
        navigate("/daily-check-in-wizard");
      },
    });
  }, [dailyCheckIn, isLoading, isPromptDismissed, dismissPrompt, navigate]);

  return null;
}

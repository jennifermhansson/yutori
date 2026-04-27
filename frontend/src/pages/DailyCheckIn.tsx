import { useNavigate } from "react-router-dom";
import DailyCheckInForm from "../features/daily-check-in/components/DailyCheckInForm";
import { useTodayDailyCheckIn } from "../features/daily-check-in/hooks/useTodayDailyCheckIn";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";

export default function DailyCheckIn() {
const navigate = useNavigate()

  const { accessToken } =
    useAuthenticatedUser();

  const { todayCheckIn } = useTodayDailyCheckIn({accessToken: accessToken!})  

  return (
    <DailyCheckInForm
      accessToken={accessToken!}  
      initialData={todayCheckIn || undefined}
      mode={todayCheckIn ? 'edit' : 'create'}
      onSuccess={goToDashboard}
      onCancel={goToDashboard}
    />
  );

  function goToDashboard () {
    navigate("/dashboard")
  }
}

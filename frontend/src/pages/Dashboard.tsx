import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import { DailyCheckInWidget } from "../components/dailyCheckIn/DailyCheckInWidget";

export default function Dashboard() {
  const { accessToken, isAuthenticated, isLoading, user } =
    useAuthenticatedUser();

  if (isLoading) return <p>Loading...</p>;
  if (!isAuthenticated || !accessToken) return <p>You have to login</p>;

  return (
    <div>
      <h1>My Dashboard</h1>
      <h3>Welcome back {user?.name} </h3>

      <DailyCheckInWidget accessToken={accessToken} />
    </div>
  );
}

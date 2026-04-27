import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import DailyCheckInWidget from "../features/daily-check-in/components/DailyCheckInWidget";
import { Navbar } from "../components/Navbar";

export default function Dashboard() {
  const { accessToken, isAuthenticated, isLoading, user } =
    useAuthenticatedUser();

  if (isLoading) return <p>Loading...</p>;
  if (!isAuthenticated || !accessToken) return <p>You have to login</p>;

  return (
    <>
      <div className="p-10">
        <h1>My page</h1>
        <h3>Welcome back {user?.name} </h3>

        <DailyCheckInWidget accessToken={accessToken} />
      </div>
      <Navbar />
    </>
  );
}

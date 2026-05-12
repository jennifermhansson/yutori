import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import DailyCheckInWidget from "../features/daily-check-in/components/DailyCheckInWidget";
import { Navbar } from "../components/Navbar";
import { BurnoutScoreWidget } from "../features/daily-check-in/components/BurnoutScoreWidget";
import { Loader } from "@mantine/core";

export default function Dashboard() {
  const { accessToken, isAuthenticated, isLoading, user } =
    useAuthenticatedUser();

  if (isLoading) return <Loader color="var(--color-primary)" />;

  if (!isAuthenticated || !accessToken) return <p>You have to login</p>;

  return (
    <>
      <h1 className="m-3 p-3">BR-logo</h1>
      <div className="bg-base w-full h-40 p-10"></div>
      <div className="p-10">
        <h1>My page</h1>
        <h3>Welcome back {user?.name} </h3>

        <DailyCheckInWidget accessToken={accessToken} />
        <BurnoutScoreWidget accessToken={accessToken} />
      </div>
      <Navbar />
    </>
  );
}

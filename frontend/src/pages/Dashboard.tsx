import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";
import DailyCheckInWidget from "../features/daily-check-in/components/DailyCheckInWidget";
import { BurnoutScoreWidget } from "../features/daily-check-in/components/BurnoutScoreWidget";
import { Loader } from "@mantine/core";
import QuoteContainer from "../features/daily-check-in/components/QuoteContainer";

export default function Dashboard() {
  const { accessToken, isAuthenticated, isLoading, user } =
    useAuthenticatedUser();

  if (isLoading) return <Loader color="var(--color-focus)" />;

  if (!isAuthenticated || !accessToken) return <p>You have to login</p>;

  return (
    <>
      <div className="bg-base w-full h-40 p-10"></div>
      <div className="p-10">
        <h1>My page</h1>
        <h3>Welcome back {user?.name} </h3>

        <DailyCheckInWidget accessToken={accessToken} />
        <BurnoutScoreWidget accessToken={accessToken} />
        <QuoteContainer />
      </div>
    </>
  );
}

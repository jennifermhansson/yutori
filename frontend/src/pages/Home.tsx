import DailyCheckInForm from "../components/dailyCheckIn/DailyCheckInForm";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";

const Home = () => {
  const { user, isAuthenticated, accessToken } = useAuthenticatedUser();
  return (
    <div>
      <h1>Välkommen till {user?.email} Burnout Radar</h1>
      <p>Projekt av dom 14 olivier</p>

      {isAuthenticated && accessToken ? (
        <DailyCheckInForm accessToken={accessToken} />
      ) : null}
    </div>
  );
};

export default Home;

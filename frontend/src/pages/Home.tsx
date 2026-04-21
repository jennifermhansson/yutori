import DailyCheckInForm from "../components/dailyCheckIn/DailyCheckInForm";
import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";

const Home = () => {
  const { user, isAuthenticated, accessToken } = useAuthenticatedUser();
  return (
    <div>
      <h1>Welcome {user?.name} to Burnout Radar</h1>
      <p>A project by the 14 olivies</p>

      {isAuthenticated && accessToken ? (
        <DailyCheckInForm accessToken={accessToken} />
      ) : null}
    </div>
  );
};

export default Home;

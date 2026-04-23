import { useAuthenticatedUser } from "../hooks/useAuthenticatedUser";

const Home = () => {
  const { user } = useAuthenticatedUser();
  return (
    <div>
      <h1>Welcome {user?.name} to Burnout Radar</h1>
      <p>A project by the 14 olives</p>
    </div>
  );
};

export default Home;

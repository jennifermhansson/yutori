import LoginButton from "../components/LoginButton";

const Home = () => {
  return (
    <div>
      <h1>Welcome to Burnout Radar</h1>
      <p>A project by the 14 olives</p>
      <div className="bg-base w-full h-40 m-1 p-1"></div>
      <LoginButton />
    </div>
  );
};

export default Home;

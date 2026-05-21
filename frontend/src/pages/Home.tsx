import LoginButton from "../components/LoginButton";
import bgImage from "../assets/start.jpg";

const Home = () => {
  return (
    <div 
      className="relative flex flex-col items-center justify-center w-full h-[100dvh] overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }} data-cy="home-start-image"
    >
      <div className="absolute inset-0 bg-base opacity-50"></div>

      <div className="relative z-10 flex flex-col items-center gap-4 text-main text-center p-6">
        <h1 data-cy="home-heading" className="text-4xl font-bold">Welcome to Yutori</h1>
        <p className="text-xs">A project by the 14 olives</p>
        <LoginButton />
      </div>
    </div>
  );
};

export default Home;
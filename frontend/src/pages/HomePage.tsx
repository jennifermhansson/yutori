import LoginButton from "../components/LoginButton";
import bgImage from "../assets/start.jpg";
import { Overlay } from "@mantine/core";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const { isAuthenticated } = useAuth0();
  const navigate = useNavigate();
  return (
    <Overlay backgroundOpacity={0}>
      <div
        className={[
          "mt-(--app-shell-header-height)",
          "relative flex w-full flex-col items-center justify-center overflow-hidden bg-cover bg-center",
          "min-h-[calc(100dvh-var(--app-shell-header-height))]",
        ].join(" ")}
        style={{ backgroundImage: `url(${bgImage})` }}
        data-cy="home-start-image"
      >
        <div className="absolute inset-0 bg-base opacity-50"></div>

        <div className="relative z-10 flex flex-col items-center gap-4 text-main text-center p-6">
          <h1
            data-cy="home-heading"
            className="text-4xl font-bold"
          >
            Welcome to Yutori
          </h1>
          <p className="text-xs">A project by 14 olives</p>
          {!isAuthenticated && <LoginButton />}
          {isAuthenticated && (
            <button
              className="cursor-pointer bg-primary m-5 p-5 rounded-2xl text-inverted"
              onClick={() => navigate("/dashboard")}
            >
              Go to dashboard
            </button>
          )}
        </div>
      </div>
    </Overlay>
  );
};

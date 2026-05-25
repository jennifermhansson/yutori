import { useAuth0 } from "@auth0/auth0-react";

const LoginButton = () => {
  const { loginWithRedirect } = useAuth0();
  return (
    <button
      onClick={() => loginWithRedirect()}
      className="bg-primary m-5 p-5 rounded-2xl text-inverted cursor-pointer"
      data-cy="login-button"
    >
      Login
    </button>
  );
};

export default LoginButton;

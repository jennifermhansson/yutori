import { NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

export const Navbar = () => {
  const { isAuthenticated, loginWithRedirect, logout } = useAuth0();

  return (
    <nav className="mx-auto flex gap-2.5 p-2.5">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>

      {isAuthenticated && <NavLink to="/dashboard">Dashboard</NavLink>}

      <div>
        {!isAuthenticated ? (
          <button onClick={() => loginWithRedirect()}>Log in</button>
        ) : (
          <button
            onClick={() =>
              logout({ logoutParams: { returnTo: window.location.origin } })
            }
          >
            Log out
          </button>
        )}
      </div>
    </nav>
  );
};

import { NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

export const Navbar = () => {
  const { isAuthenticated, loginWithRedirect, logout } = useAuth0();

  return (
    <nav className="mx-auto flex gap-2.5 p-2.5">
      <NavLink to="/">Hem</NavLink>
      <NavLink to="/about">Om oss</NavLink>

      {isAuthenticated && <NavLink to="/dashboard">Min Sida</NavLink>}

      <div>
        {!isAuthenticated ? (
          <button onClick={() => loginWithRedirect()}>Logga in</button>
        ) : (
          <button
            onClick={() =>
              logout({ logoutParams: { returnTo: window.location.origin } })
            }
          >
            Logga ut
          </button>
        )}
      </div>
    </nav>
  );
};

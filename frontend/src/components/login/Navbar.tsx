import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

export const Navbar = () => {
  const { isAuthenticated, loginWithRedirect, logout } = useAuth0();

  return (
    <nav>
      <Link to="/">Hem</Link>
      <Link to="/about">Om oss</Link>

      {isAuthenticated && <Link to="/dashboard">Min Sida</Link>}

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

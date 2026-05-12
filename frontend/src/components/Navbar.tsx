import { NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { Icons } from "./ui/iconsLibrary";

export const Navbar = () => {
  const { isAuthenticated } = useAuth0();

  return (
    <>
      {isAuthenticated && (
        <nav className="w-full h-20 mx-auto gap-15 flex p-5 border border-gray-50 bg-base">
          <NavLink to="/dashboard">
            <Icons.Start className="w-10 h-10 text-muted" />
          </NavLink>

          <NavLink to="/profile">
            <Icons.Profile className="w-10 h-10 mb-1 text-muted" />
          </NavLink>

          <NavLink to="/maincalender">
            <Icons.Calender className="w-10 h-10 mb-1 text-muted" />
          </NavLink>
          <NavLink to="/daily-check-in">
            <Icons.Edit className="w-10 h-10 mb-1 text-muted" />
          </NavLink>
        </nav>
      )}
    </>
  );
};

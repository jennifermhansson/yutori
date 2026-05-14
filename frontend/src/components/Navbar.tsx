import { NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { Icons } from "./ui/iconsLibrary";

export const Navbar = () => {
  const { isAuthenticated } = useAuth0();

  return (
    <>
      {isAuthenticated && (
        <nav className="mx-auto flex w-full items-center justify-between gap-6 rounded-2xl border border-gray-50 p-4 sm:justify-center sm:gap-10">
          <NavLink to="/dashboard">
            <Icons.Start className="w-10 h-10 text-muted" />
          </NavLink>
          <NavLink to="/insights">
            <Icons.Insights className="w-10 h-10 text-muted" />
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

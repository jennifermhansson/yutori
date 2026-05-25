import { NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { Icons } from "./ui/iconsLibrary";

export const Navbar = () => {
  const { isAuthenticated } = useAuth0();
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "text-[var-(--color-focus)]" : "text-inverted";

  return (
    <>
      {isAuthenticated && (
        <nav
          className=" bg-primary mx-auto flex w-full items-center justify-between gap-6 border-b-gray-50 p-4 sm:justify-center sm:gap-10"
          data-cy="navbar"
        >
          <NavLink
            to="/dashboard"
            data-cy="dashboard-button"
            className={navLinkClass}
          >
            <Icons.Start className="w-10 h-10 mb-1 transition-transform duration-200 hover:scale-110" />
          </NavLink>

          <NavLink
            to="/calendar"
            data-cy="calendar-button"
            className={navLinkClass}
          >
            <Icons.Calendar className="w-10 h-10 mb-1 transition-transform duration-200 hover:scale-110" />
          </NavLink>
          <NavLink
            to="/daily-check-in"
            data-cy="daily-check-in-button"
            className={navLinkClass}
          >
            <Icons.Edit className="w-10 h-10 mb-1 transition-transform duration-200 hover:scale-110" />
          </NavLink>
          <NavLink
            to="/profile"
            data-cy="profile-button"
            className={navLinkClass}
          >
            <Icons.Profile className="w-10 h-10 mb-1 transition-transform duration-200 hover:scale-110" />
          </NavLink>
        </nav>
      )}
    </>
  );
};

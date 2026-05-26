import { NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { Icons } from "./ui/iconsLibrary";

export const Navbar = () => {
  const { isAuthenticated } = useAuth0();

  const links = [
    { to: "/dashboard", icon: Icons.Start, dataCy: "dashboard-button" },
    { to: "/calendar", icon: Icons.Calendar, dataCy: "calendar-button" },
    {
      to: "/daily-check-in",
      icon: Icons.Edit,
      dataCy: "daily-check-in-button",
    },
    { to: "/profile", icon: Icons.Profile, dataCy: "profile-button" },
  ];

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "flex items-center justify-center rounded-full px-3 py-1 sm:px-8 sm:py-1.5 border transition-colors duration-200",
      isActive
        ? "bg-[var(--navbar-button-bg-active)] border-[var(--navbar-button-border-active)] text-[var(--navbar-icon-color-active)]"
        : "bg-[var(--navbar-button-bg)] border-[var(--navbar-button-border)] text-[var(--navbar-icon-color)] hover:bg-[var(--navbar-button-bg-hover)] hover:border-[var(--navbar-button-border-hover)] hover:text-[var(--navbar-icon-color-hover)]",
    ].join(" ");

  return (
    <>
      {isAuthenticated && (
        <nav
          className="mx-auto flex h-full w-full items-center justify-between gap-2 px-3 py-2 sm:justify-center sm:gap-10 sm:px-4 sm:py-4"
          style={{
            background: "var(--navbar-bg-color)",
            borderTop: "1px solid var(--navbar-bg-color)",
          }}
          data-cy="navbar"
        >
          {links.map(({ to, icon, dataCy }) => {
            const Icon = icon;
            return (
              <NavLink
                key={to}
                to={to}
                className={navLinkClass}
                data-cy={dataCy}
              >
                {Icon && (
                  <Icon
                    size={16}
                    className="w-8 h-8 sm:w-10 sm:h-10 transition-transform duration-200 hover:scale-110"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>
      )}
    </>
  );
};

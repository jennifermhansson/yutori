import { NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { Icons } from "./ui/iconsLibrary";

export const Navbar = () => {
  const { isAuthenticated } = useAuth0();

  const links = [
    { to: "/dashboard", icon: Icons.Start },
    { to: "/calendar", icon: Icons.Calendar },
    { to: "/daily-check-in", icon: Icons.Edit },
    { to: "/profile", icon: Icons.Profile },
  ];

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "text-[var(--color-secondary)]" : "text-inverted";

  return (
    <>
      {isAuthenticated && (
        <nav
          className=" bg-primary mx-auto flex h-full w-full items-center justify-between gap-6 border-b-gray-50 p-4 sm:justify-center sm:gap-10"
          data-cy="navbar"
        >
          {links.map(({ to, icon }) => {
            const Icon = icon;
            return (
              <NavLink
                key={to}
                to={to}
                className={navLinkClass}
              >
                {Icon && (
                  <Icon
                    size={16}
                    className="w-10 h-10 transition-transform duration-200 hover:scale-110"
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

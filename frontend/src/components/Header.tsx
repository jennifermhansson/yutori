import { Badge } from "@mantine/core";
import { Link } from "react-router-dom";
import { Icons } from "./ui/iconsLibrary";
import type { AuthState } from "@auth0/auth0-react/dist/auth-state";
import YutoriLogo from "./YutoriLogo";

type Props = {
  user: AuthState["user"];
  isAuthenticated: boolean;
};

function Header({ user, isAuthenticated }: Props) {
  function getBadgeName(user: AuthState["user"]) {
    const name = user?.name;

    if (!name || name.includes("@")) {
      return user?.nickname ?? "User";
    }

    return name.split(" ")[0];
  }
  return (
    <header className="h-(--app-shell-header-height) mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <Link
        to="/dashboard"
        className="flex items-center gap-4"
      >
        <Icons.Bird className="h-7 w-auto text-(--icon-color)" />

        <YutoriLogo className="h-10 w-auto" />
      </Link>

      <div className="flex items-center gap-4">
        {isAuthenticated && (
          <Badge
            color="var(--decoration-stroke)"
            className="max-w-[140px] truncate"
          >
            {getBadgeName(user)}
          </Badge>
        )}
      </div>
    </header>
  );
}

export default Header;

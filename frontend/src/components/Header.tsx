import { Badge } from "@mantine/core";
import { Icons } from "./ui/iconsLibrary";
import type { AuthState } from "@auth0/auth0-react/dist/auth-state";
import YutoriLogo from "./YutoriLogo";

type Props = {
  user: AuthState["user"];
  isAuthenticated: boolean;
};

function Header({ user, isAuthenticated }: Props) {
  const firstName = user?.name?.split(" ")[0];
  return (
    <>
      <header className="h-(--app-shell-header-height) flex items-center justify-between mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Icons.Bird className="h-7 w-auto text-(--icon-color)" />

          <YutoriLogo className="h-10 w-auto" />
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated && (
            <Badge color="var(--decoration-stroke)">
              {user?.name?.split(" ")[0]}
            </Badge>
          )}
        </div>
      </header>
    </>
  );
}

export default Header;

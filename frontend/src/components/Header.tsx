import { Badge } from "@mantine/core";
import { Icons } from "./ui/iconsLibrary";
import type { AuthState } from "@auth0/auth0-react/dist/auth-state";

type Props = {
  user: AuthState["user"];
};

function Header({ user }: Props) {
  return (
    <>
      <header className=" h-(--app-shell-header-height) flex items-center gap-2 justify-between mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Icons.Bird className="h-7 w-auto text-(--color-focus) duration-200 hover:scale-105 -mr-8" />
          <img
            src="/yutori_logo.svg"
            alt="Yutori logo"
            className="h-30 w-auto transition-transform duration-200 hover:scale-105 dark:invert-80"
          />
        </div>
        <Badge variant="light">{user?.nickname ?? user?.name}</Badge>
      </header>
    </>
  );
}

export default Header;

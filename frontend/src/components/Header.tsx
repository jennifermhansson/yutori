import { Badge } from "@mantine/core";
import { Icons } from "./ui/iconsLibrary";
import type { AuthState } from "@auth0/auth0-react/dist/auth-state";

type Props = {
  user: AuthState["user"];
};

function Header({ user }: Props) {
  return (
    <>
      <header className="flex items-center justify-between gap-4 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex items-center gap-2">
          <Icons.Bird className="h-7 w-7 text-(--color-focus)" />
          <p className="font-semibold text-(--color-text)">Burnout Radar</p>
        </div>

        <Badge variant="light">{user?.nickname ?? user?.name}</Badge>
      </header>
    </>
  );
}

export default Header;

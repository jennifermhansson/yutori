import { Badge } from "@mantine/core";
import { Icons } from "./ui/iconsLibrary";
import type { AuthState } from "@auth0/auth0-react/dist/auth-state";

type Props = {
  user: AuthState["user"];
};

function Header({ user }: Props) {
  return (
    <>
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Icons.Bird className="h-7 w-7 text-[var(--color-focus)]" />
          <p className="font-semibold text-[var(--color-text)]">
            Burnout Radar
          </p>
        </div>

        <Badge variant="light">{user?.name}</Badge>
      </header>
    </>
  );
}

export default Header;

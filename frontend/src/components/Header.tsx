import { Badge, Box } from "@mantine/core";
import { Icons } from "./ui/iconsLibrary";
import type { AuthState } from "@auth0/auth0-react/dist/auth-state";
import DarkMode from "./ui/DarkMode";
import YutoriLogo from "./YutoriLogo";

type Props = {
  user: AuthState["user"];
};

function Header({ user }: Props) {
  return (
    <>
      <header className="h-(--app-shell-header-height) flex items-center justify-between mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4" id="LogoContainer">
          <Icons.Bird className="h-7 w-auto text-(--color-focus)" />

          <YutoriLogo className="h-10 w-auto"  />
        </div>

        <div className="flex items-center gap-4">
          <Badge variant="light">{user?.nickname ?? user?.name}</Badge>
          <Box className="mx-auto hidden sm:block">
            <DarkMode />
          </Box>
        </div>
      </header>
    </>
  );
}

export default Header;

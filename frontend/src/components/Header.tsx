import { Badge, Box, useComputedColorScheme } from "@mantine/core";
import { Icons } from "./ui/iconsLibrary";
import type { AuthState } from "@auth0/auth0-react/dist/auth-state";
import DarkMode from "./ui/DarkMode";

type Props = {
  user: AuthState["user"];
};

function Header({ user }: Props) {
  const colorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });
  const isDark = colorScheme === "dark";

  return (
    <>
      <header className="h-(--app-shell-header-height) flex items-center justify-between mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Icons.Bird className="h-7 w-auto text-(--color-focus) -mr-12" />
          <img
            src="/yutori_logo.svg"
            alt="Yutori logo"
            className={`h-35 w-auto transition-transform duration-200 hover:scale-110 ${isDark ? "invert-80" : ""}`}
          />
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

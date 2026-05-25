import {
  ActionIcon,
  Menu,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { Icons } from "./iconsLibrary";

function DarkMode() {
  const { LightMode, DarkMode: DarkModeIcon } = Icons;
  const { setColorScheme } = useMantineColorScheme({ keepTransitions: true });
  const computedColorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });

  const dark = computedColorScheme === "dark";

  return (
    <Menu position="bottom-end" shadow="md" withinPortal>
      <Menu.Target>
        <ActionIcon
          size="xl"
          data-cy="dark-mode-toggle"
          variant="outline"
          color={dark ? "yellow" : "blue"}
          title="Change color scheme"
          aria-label="Change color scheme"
        >
          {dark ? (
            <LightMode style={{ width: "100%" }} />
          ) : (
            <DarkModeIcon style={{ width: "100%" }} />
          )}
        </ActionIcon>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>Theme</Menu.Label>
        <Menu.Item onClick={() => setColorScheme("light")}>Light</Menu.Item>
        <Menu.Item onClick={() => setColorScheme("dark")}>Dark</Menu.Item>
        <Menu.Item onClick={() => setColorScheme("auto")}>Auto</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}

export default DarkMode;

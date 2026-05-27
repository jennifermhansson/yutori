import {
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
    <Menu
      position="bottom-end"
      shadow="md"
      withinPortal
    >
      <Menu.Target>
        <button className="button-mode">
          {dark ? (
            <LightMode
              size={24}
              style={{ color: "var(--icon-color)" }}
            ></LightMode>
          ) : (
            <DarkModeIcon
              size={24}
              style={{ color: "var(--icon-color)" }}
            ></DarkModeIcon>
          )}
        </button>
      </Menu.Target>

      <Menu.Dropdown className="border-[var(--container-border)] bg-[var(--container-bg)]">
        <Menu.Label className="text-[var(--text-muted-color)]">
          Theme
        </Menu.Label>

        <Menu.Item
          className="text-[var(--text-main-color)] hover:bg-[var(--card-bg)]"
          onClick={() => setColorScheme("light")}
        >
          Light
        </Menu.Item>

        <Menu.Item
          className="text-[var(--text-main-color)] hover:bg-[var(--card-bg)]"
          onClick={() => setColorScheme("dark")}
        >
          Dark
        </Menu.Item>

        <Menu.Item
          className="text-[var(--text-main-color)] hover:bg-[var(--card-bg)]"
          onClick={() => setColorScheme("auto")}
        >
          Auto
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}

export default DarkMode;

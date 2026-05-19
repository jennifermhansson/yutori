import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";

export type ColorScheme = "light" | "dark";

const ColorSchemeContext = createContext<{
  colorScheme: ColorScheme;
  setColorScheme: Dispatch<SetStateAction<ColorScheme>>;
} | null>(null);

export default ColorSchemeContext;

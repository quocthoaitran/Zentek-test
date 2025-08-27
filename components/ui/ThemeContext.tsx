"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark";

interface ThemeConfig {
  bg: string;
  text: string;
  primary: string;
  headerBg: string;
  headerText: string;
}

const themeConfig: Record<Theme, ThemeConfig> = {
  light: {
    bg: "#fff",
    text: "#222",
    primary: "#0070f3",
    headerBg: "#f5f5f5",
    headerText: "#222",
  },
  dark: {
    bg: "#131415",
    text: "#fafafa",
    primary: "#38bdf8",
    headerBg: "#232326",
    headerText: "#fafafa",
  },
};

interface ThemeContextProps {
  theme: Theme;
  toggleTheme: () => void;
  config: ThemeConfig;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme, config: themeConfig[theme] }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

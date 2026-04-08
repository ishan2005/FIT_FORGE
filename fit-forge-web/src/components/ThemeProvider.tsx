"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { getThemeById, DEFAULT_THEME_ID, type ThemePalette } from "@/lib/themes";

interface ThemeContextValue {
  theme: ThemePalette;
  setThemeId: (id: string) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: getThemeById(DEFAULT_THEME_ID),
  setThemeId: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState(DEFAULT_THEME_ID);
  const theme = getThemeById(themeId);

  useEffect(() => {
    const saved = localStorage.getItem("fitforge-theme");
    if (saved) setThemeId(saved);
  }, []);

  const handleSetTheme = (id: string) => {
    setThemeId(id);
    localStorage.setItem("fitforge-theme", id);
  };

  // Apply CSS custom properties to document
  useEffect(() => {
    const root = document.documentElement;
    const c = theme.colors;
    root.style.setProperty("--ff-accent", c.accent);
    root.style.setProperty("--ff-accent-soft", c.accentSoft);
    root.style.setProperty("--ff-accent-muted", c.accentMuted);
    root.style.setProperty("--ff-secondary", c.secondary);
    root.style.setProperty("--ff-secondary-soft", c.secondarySoft);
    root.style.setProperty("--ff-warm", c.warm);
    root.style.setProperty("--ff-surface", c.surface);
    root.style.setProperty("--ff-surface-hover", c.surfaceHover);
    root.style.setProperty("--ff-border", c.border);
    root.style.setProperty("--ff-glow", c.glow);
    root.style.setProperty("--ff-gradient", c.gradient);
    root.style.setProperty("--ff-gradient-subtle", c.gradientSubtle);
    root.style.setProperty("--ff-chart-1", c.chartPrimary);
    root.style.setProperty("--ff-chart-2", c.chartSecondary);
    root.style.setProperty("--ff-chart-3", c.chartTertiary);
    root.style.setProperty("--ff-success", c.success);
    root.style.setProperty("--ff-danger", c.danger);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setThemeId: handleSetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

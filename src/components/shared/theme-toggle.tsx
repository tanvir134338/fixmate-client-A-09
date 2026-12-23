"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-primary transition-all duration-200 hover:border-secondary hover:bg-secondary/10"
    >
      <Moon size={19} className="block dark:hidden" />
      <Sun size={19} className="hidden dark:block" />
    </button>
  );
}

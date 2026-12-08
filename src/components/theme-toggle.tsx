"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="relative size-10 rounded-full text-muted-foreground hover:text-foreground"
      aria-label="Toggle light and dark theme"
      title="Toggle color theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Sun className="size-[17px] rotate-0 scale-100 transition-all duration-300 dark:scale-0 dark:-rotate-90 dark:opacity-0" />
      <Moon className="absolute size-[17px] rotate-90 scale-0 opacity-0 transition-all duration-300 dark:rotate-0 dark:scale-100 dark:opacity-100" />
      <span className="sr-only">Toggle color theme</span>
    </Button>
  );
}

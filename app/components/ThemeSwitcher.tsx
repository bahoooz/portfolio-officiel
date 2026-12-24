"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useTheme } from "next-themes";

const iconClassName = "text-darkBrown dark:text-white";

export default function ThemeSwitcher({ label }: { label: string }) {
  const { setTheme, resolvedTheme } = useTheme();

  // Les deux icônes sont rendues et le CSS choisit : pas d'écart d'hydratation.
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="hover:scale-95 hover:opacity-90 transition-all"
    >
      <Sun weight="fill" size={30} className={`${iconClassName} hidden dark:block`} />
      <Moon weight="fill" size={32} className={`${iconClassName} dark:hidden`} />
    </button>
  );
}

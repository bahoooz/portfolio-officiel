"use client";

import Link from "next/link";
import { useState } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { type Locale, localePath } from "@/lib/i18n";
import BurgerMenu from "./BurgerMenu";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Navbar({
  locale,
  labels,
}: {
  locale: Locale;
  labels: Dictionary["nav"];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <nav className="fixed h-14 z-20 top-5 w-full flex justify-between items-center px-10">
      <Link
        className="hidden md:block text-darkBrown dark:text-lightYellow hover:underline"
        href={localePath(locale, "/contact")}
        onClick={close}
      >
        {labels.quote}
      </Link>
      <div className="flex gap-16 justify-between w-full md:w-fit">
        <div className="flex gap-4 items-center">
          <ThemeSwitcher label={labels.toggleTheme} />
          <LanguageSwitcher
            locale={locale}
            label={labels.switchLanguage}
            onClick={close}
          />
        </div>
        <BurgerMenu
          locale={locale}
          labels={labels}
          isOpen={isOpen}
          onToggle={() => setIsOpen(!isOpen)}
          onClose={close}
        />
      </div>
    </nav>
  );
}

"use client";

import { List, X } from "@phosphor-icons/react";
import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import { type Locale, localePath } from "@/lib/i18n";
import Diamond from "./Diamond";

type BurgerMenuProps = {
  locale: Locale;
  labels: Dictionary["nav"];
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export default function BurgerMenu({
  locale,
  labels,
  isOpen,
  onToggle,
  onClose,
}: BurgerMenuProps) {
  const links = [
    { path: "/", label: labels.home },
    { path: "/portfolio", label: labels.projects },
    { path: "/parcours", label: labels.background },
    { path: "/contact", label: labels.contact },
  ];
  const Icon = isOpen ? X : List;

  return (
    <div>
      <button
        type="button"
        className="block"
        aria-label={isOpen ? labels.closeMenu : labels.openMenu}
        aria-expanded={isOpen}
        aria-controls="burger-menu"
        onClick={onToggle}
      >
        <Icon size={32} className="dark:text-lightYellow text-darkBrown" />
      </button>
      <div
        id="burger-menu"
        inert={!isOpen}
        className={`bg-bgColorLight dark:bg-bgColorDark h-dvh w-full fixed -z-10 left-0 top-0 transition-transform duration-500 flex flex-col items-start justify-center ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="ml-20 sm:ml-40 md:ml-48 lg:ml-80 xl:ml-96 flex flex-col gap-8 -mt-6">
          {links.map(({ path, label }) => (
            <li key={path}>
              <Link
                onClick={onClose}
                href={localePath(locale, path)}
                className="menu-link text-2xl font-light dark:text-darkYellow text-darkBrown"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <Diamond className="w-[50px] sm:w-16 bottom-8 lg:bottom-12 xl:bottom-16 right-8 lg:right-12 xl:right-16" />
      </div>
    </div>
  );
}

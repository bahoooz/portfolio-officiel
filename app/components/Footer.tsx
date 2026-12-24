import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";
import { type Locale, localePath } from "@/lib/i18n";
import { socialLinks } from "@/lib/site";
import Diamond from "./Diamond";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Footer({ locale }: { locale: Locale }) {
  const { footer, nav } = getDictionary(locale);

  const pages = [
    { path: "/", label: footer.home },
    { path: "/portfolio", label: "Portfolio" },
    { path: "/parcours", label: footer.findMe },
    { path: "/contact", label: "Contact" },
  ];
  const socials = [
    { href: socialLinks.linkedin, label: "Linkedin" },
    { href: socialLinks.fiverr, label: "Fiverr" },
    { href: socialLinks.github, label: "Github" },
    { href: socialLinks.twitter, label: "Twitter / X" },
  ];
  const switchers = (
    <>
      <ThemeSwitcher label={nav.toggleTheme} />
      <LanguageSwitcher locale={locale} label={nav.switchLanguage} />
    </>
  );

  return (
    <footer className="bg-bgFooterLight dark:bg-bgFooterDark relative overflow-hidden py-24 md:py-36">
      <Diamond className="w-[50px] -rotate-45 right-3 md:right-12 top-5 md:top-11" />
      <div className="flex justify-center">
        <div className="flex section-width gap-14">
          <ul className="flex flex-col gap-6 text-lightBrown dark:text-darkYellow">
            {pages.map(({ path, label }) => (
              <li key={path}>
                <Link href={localePath(locale, path)} className="hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col gap-6 text-darkBrown dark:text-lightYellow">
            {socials.map(({ href, label }) => (
              <li key={label}>
                <a href={href} className="hover:underline" target="_blank">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <Link href={localePath(locale, "/contact")} className="hover:underline">
                Mail
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="flex justify-center items-center gap-6 my-16 md:hidden">
        {switchers}
      </div>
      <div className="flex justify-center md:mr-11 md:items-center md:mt-16 md:gap-11 md:absolute md:right-0">
        <p className="w-[302px] sm:w-[404px] md:w-fit">
          © Copyright 2025 - Julien Brault--Chérif
        </p>
        <div className="hidden md:gap-6 md:flex md:items-center">{switchers}</div>
      </div>
    </footer>
  );
}

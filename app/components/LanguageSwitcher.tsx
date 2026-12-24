"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type Locale, otherLocalePath } from "@/lib/i18n";

export default function LanguageSwitcher({
  locale,
  label,
  onClick,
}: {
  locale: Locale;
  label: string;
  onClick?: () => void;
}) {
  const pathname = usePathname();

  return (
    <Link href={otherLocalePath(locale, pathname)} onClick={onClick}>
      <Image
        src={locale === "en" ? "/assets/flag_fr.png" : "/assets/flag_en.png"}
        className="w-8 hover:scale-95 hover:opacity-90 transition-all"
        alt={label}
        width={32}
        height={32}
      />
    </Link>
  );
}

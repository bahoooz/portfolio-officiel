import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

export default function ParcoursPage({ locale }: { locale: Locale }) {
  return (
    <div className="h-screen py-32 flex items-center justify-center">
      <h1 className="dark:text-lightYellow text-darkBrown leading-8 text-xl px-8">
        {getDictionary(locale).parcours.text}
      </h1>
    </div>
  );
}

import type { Locale } from "@/lib/i18n";
import APropos from "./APropos";
import AvisClients from "./AvisClients";
import Header from "./Header";
import Portfolio from "./Portfolio";
import Skills from "./Skills";

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <div className="overflow-x-hidden">
      <Header locale={locale} />
      <APropos locale={locale} />
      <Portfolio locale={locale} />
      <AvisClients locale={locale} />
      <Skills locale={locale} />
    </div>
  );
}

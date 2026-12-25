import Image from "next/image";
import { skillGroups } from "@/data/skills";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import RevealSection from "./RevealSection";

export default function Skills({ locale }: { locale: Locale }) {
  return (
    <RevealSection className="flex justify-center my-24 lg:my-36">
      <div className="section-width">
        <h2 className="section-title mb-12 lg:mb-16">
          {getDictionary(locale).home.skillsTitle}
        </h2>
        <div className="flex gap-24 xl:gap-20 2xl:gap-24 xl:justify-center overflow-x-scroll pb-2 scrollbar-custom">
          {skillGroups.map(({ label, labelClassName = "", skills }) => (
            <div key={label.en} className="flex flex-col gap-9">
              <p className={`dark:text-darkYellow text-darkBrown ${labelClassName}`}>
                {label[locale]}
              </p>
              <ul className="flex flex-col gap-3">
                {skills.map(({ name, href, icon, iconClassName = "size-4", offset }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      className={`flex items-center hover:scale-95 transition-all duration-300 ${
                        offset ? "gap-1.5 -ml-0.5" : "gap-2"
                      }`}
                    >
                      {/* Icônes de 1 à 5 Ko : rien à gagner à les optimiser */}
                      <Image
                        src={`/assets/technos_icon/${icon}`}
                        alt=""
                        width={24}
                        height={24}
                        className={`rounded-xs ${iconClassName}`}
                        unoptimized
                      />
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

import * as motion from "motion/react-client";
import { projectYears } from "@/data/projects";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import ProjectsByYear from "./ProjectsByYear";

export default function PortfolioPage({ locale }: { locale: Locale }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-32"
    >
      <div className="flex justify-center">
        <h1 className="text-lightBrown dark:text-lightYellow text-2xl sm:text-3xl font-bold mb-24 md:mb-32 lg:mb-40 xl:mb-48 md:mt-16 page-title-width">
          {getDictionary(locale).portfolio.title}
        </h1>
      </div>
      <div className="flex flex-col gap-28 lg:gap-40 xl:gap-48">
        {projectYears.map((year) => (
          <ProjectsByYear key={year} year={year} locale={locale} />
        ))}
      </div>
    </motion.div>
  );
}

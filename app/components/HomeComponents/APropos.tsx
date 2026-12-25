import Image from "next/image";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import RevealSection from "./RevealSection";

const photoClassName =
  "w-[90%] sm:w-[404px] md:w-[431px] h-[40vw] sm:h-48 xl:h-52 object-cover mx-auto rounded-lg lg:absolute lg:w-3/4 xl:w-4/5";
const photoSizes = "(min-width: 1024px) 400px, (min-width: 640px) 431px, 90vw";

export default function APropos({ locale }: { locale: Locale }) {
  const { home } = getDictionary(locale);

  return (
    <RevealSection id="about" className="my-24 lg:my-36">
      <div className="lg:flex lg:justify-center lg:gap-16 xl:gap-24 2xl:gap-32">
        <div className="flex flex-col items-center">
          <div className="max-w-[302px] sm:max-w-[404px] md:max-w-[431px] xl:max-w-[480px] 2xl:max-w-[500px]">
            <h2 className="section-title mb-8 lg:mb-12">{home.aboutTitle}</h2>
            <p className="mb-7 leading-8">{home.aboutText}</p>
            <a
              href="/cv-julien.pdf"
              target="_blank"
              className="inline-block bg-lightBrown dark:bg-darkYellow px-7 py-3 rounded-xl text-sm text-white hover:bg-lightBrown/75 dark:hover:bg-darkYellow/75 transition-all"
            >
              {home.downloadCv}
            </a>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-7 lg:relative lg:w-[350px] xl:w-[400px] 2xl:w-[500px] lg:mt-0 lg:h-[400px] xl:h-[450px] lg:gap-0">
          <Image
            src="/assets/trophy_a_propos.webp"
            alt="photo trophée"
            width={900}
            height={1200}
            sizes={photoSizes}
            className={`${photoClassName} lg:top-1/3 xl:top-1/4 lg:-translate-y-1/2 right-0 object-[0_-50px]`}
          />
          <Image
            src="/assets/la_toile.webp"
            alt="photo la toile"
            width={1200}
            height={800}
            sizes={photoSizes}
            className={`${photoClassName} lg:bottom-1/4 xl:bottom-[35%] lg:translate-y-1/2 left-0`}
          />
        </div>
      </div>
    </RevealSection>
  );
}

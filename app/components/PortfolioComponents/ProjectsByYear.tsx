import * as motion from "motion/react-client";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { type Locale, localePath } from "@/lib/i18n";

export default function ProjectsByYear({
  year,
  locale,
}: {
  year: number;
  locale: Locale;
}) {
  return (
    <div className="lg:flex lg:justify-center lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex flex-col items-center gap-12 xl:gap-24 relative lg:flex-row lg:justify-start lg:flex-wrap lg:w-[816px] xl:w-[912px] 2xl:w-[1056px]"
      >
        <h2 className="absolute w-[302px] lg:w-full lg:text-center -top-16 text-darkBrown dark:text-lightYellow font-medium">
          {year}
        </h2>
        {projects
          .filter((project) => project.year === year)
          .map(({ slug, title, image, backgroundColor }) => (
            <div key={slug} className="hover:scale-105 transition-all">
              <Link
                href={localePath(locale, `/portfolio/${slug}`)}
                style={{ backgroundColor }}
                className="h-36 lg:h-60 2xl:h-72 rounded-xl overflow-hidden flex justify-center items-center w-[350px] lg:w-60 2xl:w-72"
              >
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 160px, 128px"
                  alt={title[locale]}
                  className="w-32 lg:w-40 object-cover"
                />
              </Link>
              <h3 className="text-center mt-5 font-medium text-darkBrown dark:text-darkYellow xl:text-lg">
                {title[locale]}
              </h3>
            </div>
          ))}
      </motion.div>
    </div>
  );
}

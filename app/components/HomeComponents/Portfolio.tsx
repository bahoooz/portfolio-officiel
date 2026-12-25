import Image from "next/image";
import Link from "next/link";
import { getProject } from "@/data/projects";
import { getDictionary } from "@/lib/dictionaries";
import { type Locale, localePath } from "@/lib/i18n";
import RevealSection from "./RevealSection";

const featuredProjects = [
  { slug: "mgr", imageClassName: "w-32" },
  { slug: "melovibs", imageClassName: "w-28" },
  { slug: "gmc", imageClassName: "w-32" },
];

export default function Portfolio({ locale }: { locale: Locale }) {
  return (
    <RevealSection>
      <div className="flex flex-col items-center">
        <div className="section-width">
          <h2 className="section-title mb-8 sm:mb-12 md:mb-16">Portfolio</h2>
          <div className="flex flex-col items-center gap-8 lg:flex-row">
            {featuredProjects.map(({ slug, imageClassName }) => {
              const project = getProject(slug);
              if (!project) return null;

              return (
                <Link
                  key={slug}
                  href={localePath(locale, `/portfolio/${slug}`)}
                  style={{ backgroundColor: project.backgroundColor }}
                  className="w-full h-[200px] flex justify-center items-center rounded-lg hover:scale-105 transition-all"
                >
                  <Image
                    src={project.image.src}
                    alt={project.title[locale]}
                    width={project.image.width}
                    height={project.image.height}
                    sizes="128px"
                    className={`max-h-full object-cover ${imageClassName}`}
                  />
                </Link>
              );
            })}
          </div>
          <div className="flex justify-center">
            <Link
              className="mt-8 text-lightBrown dark:text-darkYellow underline hover:scale-95 transition-all hover:opacity-85"
              href={localePath(locale, "/portfolio")}
            >
              {getDictionary(locale).home.allProjects}
            </Link>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

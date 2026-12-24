import { ArrowCircleLeft, GithubLogo } from "@phosphor-icons/react/ssr";
import * as motion from "motion/react-client";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { getDictionary } from "@/lib/dictionaries";
import { type Locale, localePath } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";
import Techno from "./Techno";

export type ProjectPageProps = { params: Promise<{ name_project: string }> };

export function projectStaticParams() {
  return projects.map(({ slug }) => ({ name_project: slug }));
}

export async function projectMetadata(
  locale: Locale,
  { params }: ProjectPageProps
): Promise<Metadata> {
  const project = getProject((await params).name_project);
  if (!project) return {};

  const [firstSentence] = project.description[locale].split(/(?<=\.)\s/);
  return createMetadata(locale, `/portfolio/${project.slug}`, {
    title: `${project.title[locale]} - ${getDictionary(locale).project.metadataSuffix}`,
    description: firstSentence,
    keywords: project.technos,
  });
}

export default async function ProjectPage({
  locale,
  params,
}: ProjectPageProps & { locale: Locale }) {
  const project = getProject((await params).name_project);
  if (!project) notFound();

  const labels = getDictionary(locale).project;
  const { image, backgroundColor, websiteLink, githubLink } = project;
  const title = project.title[locale];

  const slideIn = (delay: number) => ({
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.4, delay },
  });
  const zoomIn = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5 },
  };

  return (
    <div className="flex flex-col items-center py-32 md:py-40 lg:py-48 relative">
      <Link
        className="fixed right-5 lg:right-auto bottom-5 lg:bottom-auto lg:left-16 2xl:left-32 lg:top-24 2xl:top-32 z-10 bg-darkBrown dark:bg-darkYellow p-1 rounded-full"
        href={localePath(locale, "/portfolio")}
        aria-label={labels.back}
      >
        <ArrowCircleLeft className="text-white" size={32} />
      </Link>
      <div className="lg:flex lg:justify-center gap-12 xl:gap-24">
        <motion.div
          {...zoomIn}
          style={{ backgroundColor }}
          className="rounded-xl justify-center items-center hidden lg:flex w-80 xl:w-96 2xl:w-[450px] lg:p-8"
        >
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            sizes="320px"
            alt={title}
            className="xl:max-w-80"
          />
        </motion.div>
        <div className="w-[302px] sm:w-[404px] md:w-[431px] flex flex-col lg:items-start gap-8">
          <motion.h1
            {...slideIn(0.2)}
            className="text-2xl xl:text-3xl font-medium dark:text-darkYellow text-lightBrown"
          >
            {title}
          </motion.h1>
          <motion.div
            {...zoomIn}
            style={{ backgroundColor }}
            className="rounded-xl flex justify-center items-center lg:hidden p-8"
          >
            <Image
              src={image.src}
              width={image.width}
              height={image.height}
              sizes="256px"
              alt={title}
              className="max-w-64"
            />
          </motion.div>
          <motion.p {...slideIn(0.4)} className="leading-[26px]">
            {project.description[locale]}
          </motion.p>
          <motion.div {...slideIn(0.6)} className="flex justify-center">
            <ul className="flex gap-3 overflow-x-scroll lg:overflow-x-hidden lg:flex-wrap scrollbar-custom pb-2">
              {project.technos.map((techno) => (
                <Techno name={techno} key={techno} />
              ))}
            </ul>
          </motion.div>
          <motion.div
            {...slideIn(0.8)}
            className="flex flex-col items-center gap-3 justify-center text-center text-white dark:text-bgColorDark font-medium lg:w-full"
          >
            {websiteLink && (
              <a
                className="w-full h-[50px] flex justify-center items-center bg-lightBrown dark:bg-lightYellow rounded-xl hover:bg-lightBrown/80 dark:hover:bg-lightYellow/80"
                href={websiteLink}
                target="_blank"
              >
                {labels.visit}
              </a>
            )}
            <div className="flex items-center gap-3 w-full">
              {/* TODO : brancher sur la vidéo de démo (10 s) de chaque projet */}
              <button
                className="w-full h-[50px] flex justify-center items-center border-darkBrown text-darkBrown border-2 dark:text-darkYellow bg-transparent dark:border-darkYellow rounded-xl cursor-wait"
                disabled
              >
                {labels.demo}
              </button>
              {githubLink && (
                <a
                  href={githubLink}
                  target="_blank"
                  aria-label={labels.github}
                  className="h-[50px] aspect-square bg-gray-800 hover:bg-gray-800/80 dark:bg-gray-700 dark:hover:bg-gray-700/80 flex justify-center items-center rounded-xl"
                >
                  <GithubLogo color="white" size={28} />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

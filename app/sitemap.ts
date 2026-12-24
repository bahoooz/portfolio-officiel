import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { locales } from "@/lib/i18n";
import { languageAlternates } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/portfolio",
    "/parcours",
    "/contact",
    ...projects.map(({ slug }) => `/portfolio/${slug}`),
  ];

  return paths.flatMap((path) => {
    const languages = languageAlternates(path);
    return locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}

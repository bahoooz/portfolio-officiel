import type { Metadata } from "next";
import { type Locale, localePath } from "./i18n";
import { siteUrl } from "./site";

type PageMetadata = {
  title: string;
  description: string;
  keywords?: string[];
};

const site = {
  fr: {
    name: "Portfolio Bahoz",
    ogLocale: "fr_FR",
    bannerAlt: "Portfolio Bahoz - bannière",
  },
  en: {
    name: "Bahoz Portfolio",
    ogLocale: "en_US",
    bannerAlt: "Bahoz Portfolio - banner",
  },
};

const banner = "/assets/opengraph/banner_opengraph.png";

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  authors: [{ name: "Bahoz" }],
  icons: {
    icon: [
      { url: "/assets/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/assets/logo_192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/assets/logo_512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/assets/favicon.ico",
    apple: "/assets/apple-touch-icon.png",
  },
};

/** URLs d'une page dans chaque langue, pour les balises hreflang et le sitemap. */
export function languageAlternates(path: string) {
  return {
    fr: siteUrl + localePath("fr", path),
    en: siteUrl + localePath("en", path),
  };
}

/** `path` est le chemin sans préfixe de langue ("/portfolio"). */
export function createMetadata(
  locale: Locale,
  path: string,
  { title, description, keywords }: PageMetadata
): Metadata {
  const { name, ogLocale, bannerAlt } = site[locale];
  const languages = languageAlternates(path);

  return {
    title,
    description,
    keywords,
    robots: { index: true, follow: true },
    alternates: {
      canonical: languages[locale],
      languages: { ...languages, "x-default": languages.fr },
    },
    openGraph: {
      title,
      description,
      url: languages[locale],
      siteName: name,
      locale: ogLocale,
      type: "website",
      images: [{ url: banner, width: 1200, height: 630, alt: bannerAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [banner],
    },
  };
}

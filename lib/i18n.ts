export const locales = ["fr", "en"] as const;

export type Locale = (typeof locales)[number];

/** Le français est à la racine, l'anglais sous /en. */
export function localePath(locale: Locale, path = "/") {
  if (locale === "fr") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/** URL de la même page dans l'autre langue. */
export function otherLocalePath(locale: Locale, pathname: string) {
  if (locale === "fr") return localePath("en", pathname);
  return pathname.replace(/^\/en(?=\/|$)/, "") || "/";
}

export const locales = ["en", "sv"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localeFromPath(pathname: string): Locale {
  return pathname === "/sv" || pathname.startsWith("/sv/") ? "sv" : "en";
}

export function withLocale(locale: Locale, path: string) {
  const normalised = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") {
    return normalised === "/" ? "/" : normalised;
  }
  return normalised === "/" ? "/sv" : `/sv${normalised}`;
}

export function switchLocalePath(pathname: string, nextLocale: Locale) {
  const withoutSv =
    pathname === "/sv"
      ? "/"
      : pathname.startsWith("/sv/")
        ? pathname.slice(3)
        : pathname;
  return withLocale(nextLocale, withoutSv || "/");
}

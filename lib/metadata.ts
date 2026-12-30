import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { withLocale } from "@/lib/i18n";
import { getContent } from "@/lib/content";
import { absoluteUrl, indexingRobots, siteConfig } from "@/lib/site";

const ogImage = {
  url: "/images/film-cover.jpg",
  alt: "Yourmind — Turning ideas into impact",
};

export function pageMetadata(locale: Locale, key: string, path: string): Metadata {
  const content = getContent(locale);
  const page = content.metadata.pages[key] ?? {
    title: content.metadata.title,
    description: content.metadata.description,
  };
  const canonicalPath = withLocale(locale, path);
  const englishPath = withLocale("en", path);
  const swedishPath = withLocale("sv", path);
  const canonical = absoluteUrl(canonicalPath);
  const localeCode = locale === "sv" ? "sv_SE" : "en_GB";
  const alternateLocale = locale === "sv" ? "en_GB" : "sv_SE";

  return {
    title: page.title,
    description: page.description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical,
      languages: {
        en: absoluteUrl(englishPath),
        sv: absoluteUrl(swedishPath),
        "x-default": absoluteUrl(englishPath),
      },
    },
    robots: indexingRobots(),
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonical,
      siteName: "Yourmind",
      locale: localeCode,
      alternateLocale: [alternateLocale],
      type: key === "solid-match" || key === "eugenia" || key === "pharmacy-garden" ? "article" : "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [ogImage.url],
    },
  };
}

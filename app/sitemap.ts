import type { MetadataRoute } from "next";
import { withLocale } from "@/lib/i18n";
import { publicPages } from "@/lib/seo/pages";
import { absoluteUrl, isPublicProduction } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublicProduction()) {
    return [];
  }

  return publicPages.flatMap((page) => {
    const english = absoluteUrl(withLocale("en", page.path));
    const swedish = absoluteUrl(withLocale("sv", page.path));
    const languages = {
      en: english,
      sv: swedish,
      "x-default": english,
    };

    return [
      {
        url: english,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: { languages },
      },
      {
        url: swedish,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: { languages },
      },
    ];
  });
}

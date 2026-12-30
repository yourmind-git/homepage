import type { MetadataRoute } from "next";
import { aiCrawlerAgents } from "@/lib/seo/pages";
import { absoluteUrl, isPublicProduction, siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!isPublicProduction()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [...aiCrawlerAgents],
        allow: "/",
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}

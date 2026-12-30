const PRODUCTION_HOSTS = new Set(["yourmind.se", "www.yourmind.se"]);

function readEnv(name: string) {
  return process.env[name]?.trim() ?? "";
}

function hostnameFromUrl(value: string) {
  try {
    return new URL(value).hostname;
  } catch {
    return "";
  }
}

function stripTrailingSlash(value: string) {
  return value.replace(/\/$/, "");
}

const siteEnv = readEnv("NEXT_PUBLIC_SITE_ENV") === "production" ? "production" : "development";
const fallbackUrl = siteEnv === "production" ? "https://yourmind.se" : "http://localhost:3000";
const siteUrl = stripTrailingSlash(readEnv("NEXT_PUBLIC_SITE_URL") || fallbackUrl);
const siteHost = hostnameFromUrl(siteUrl);

export const siteConfig = {
  env: siteEnv,
  url: siteUrl,
  host: siteHost,
  productionHosts: PRODUCTION_HOSTS,
  analytics: {
    enabled: readEnv("NEXT_PUBLIC_ENABLE_ANALYTICS") === "true",
    measurementId: readEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID"),
  },
} as const;

export function isPublicProduction() {
  return siteConfig.env === "production" && PRODUCTION_HOSTS.has(siteConfig.host);
}

export function isAnalyticsConfigured() {
  return (
    isPublicProduction() &&
    siteConfig.analytics.enabled &&
    siteConfig.analytics.measurementId.startsWith("G-")
  );
}

export function absoluteUrl(path: string) {
  const normalised = path.startsWith("/") ? path : `/${path}`;
  return normalised === "/" ? siteConfig.url : `${siteConfig.url}${normalised}`;
}

export function indexingRobots() {
  if (!isPublicProduction()) {
    return {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    };
  }

  return {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large" as const,
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}

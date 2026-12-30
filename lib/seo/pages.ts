import { caseStudySlugs } from "@/lib/routes";

export type PublicPage = {
  key: string;
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
};

export const publicPages: PublicPage[] = [
  { key: "home", path: "/", changeFrequency: "weekly", priority: 1 },
  { key: "offers", path: "/offers", changeFrequency: "monthly", priority: 0.9 },
  { key: "results", path: "/results", changeFrequency: "monthly", priority: 0.8 },
  ...caseStudySlugs.map((slug) => ({
    key: slug,
    path: `/results/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  })),
  { key: "approach", path: "/approach", changeFrequency: "monthly", priority: 0.8 },
  { key: "about", path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { key: "faq", path: "/faq", changeFrequency: "monthly", priority: 0.8 },
  { key: "contact", path: "/contact", changeFrequency: "monthly", priority: 0.8 },
];

export const aiCrawlerAgents = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
] as const;

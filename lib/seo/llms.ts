import { getContent } from "@/lib/content";
import { withLocale } from "@/lib/i18n";
import { publicPages } from "@/lib/seo/pages";
import { absoluteUrl, siteConfig } from "@/lib/site";

function pageLine(locale: "en" | "sv", key: string, path: string) {
  const content = getContent(locale);
  const page = content.metadata.pages[key] ?? {
    title: content.metadata.title,
    description: content.metadata.description,
  };
  return `- [${page.title}](${absoluteUrl(withLocale(locale, path))}): ${page.description}`;
}

export function buildLlmsTxt() {
  const en = getContent("en");
  const sv = getContent("sv");

  return [
    "# Yourmind",
    "",
    `> ${en.metadata.description}`,
    "",
    "Yourmind AB is an AI implementation partner based in Solna, Sweden. Founder: David Nayeem. Contact: David.n@yourmind.se.",
    "",
    "## English pages",
    ...publicPages.map((page) => pageLine("en", page.key, page.path)),
    "",
    "## Swedish pages",
    ...publicPages.map((page) => pageLine("sv", page.key, page.path)),
    "",
    "## Key facts",
    `- Legal name: Yourmind AB`,
    `- Org.nr: 559590-5380`,
    `- Address: ${en.footer.address}, Sweden`,
    `- Email: ${en.footer.email}`,
    `- Website: ${siteConfig.url}`,
    `- Swedish site: ${absoluteUrl("/sv")}`,
    "",
    "## Optional",
    `- [Full answers and case summaries](${absoluteUrl("/llms-full.txt")})`,
    `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
    `- Summary in Swedish: ${sv.metadata.description}`,
    "",
  ].join("\n");
}

export function buildLlmsFullTxt() {
  const en = getContent("en");
  const sv = getContent("sv");

  const faqBlock = (locale: "en" | "sv") => {
    const content = getContent(locale);
    const items = [...content.pages.faq.general, ...content.pages.faq.working];
    return items.flatMap((item) => [`### ${item.question}`, item.answer, ""]);
  };

  const caseBlock = (locale: "en" | "sv") => {
    const content = getContent(locale);
    return Object.values(content.cases).flatMap((study) => [
      `### ${study.title}`,
      study.intro,
      ...study.facts.map((fact) => `- ${fact.label}: ${fact.value}`),
      "",
    ]);
  };

  return [
    buildLlmsTxt().trimEnd(),
    "",
    "## English FAQ",
    ...faqBlock("en"),
    "## Swedish FAQ",
    ...faqBlock("sv"),
    "## English case studies",
    ...caseBlock("en"),
    "## Swedish case studies",
    ...caseBlock("sv"),
    "## Approach",
    ...en.approachHome.steps.map((step) => `- ${step.number}. ${step.title}: ${step.body}`),
    "",
    "## Swedish approach",
    ...sv.approachHome.steps.map((step) => `- ${step.number}. ${step.title}: ${step.body}`),
    "",
  ].join("\n");
}

import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { withLocale } from "@/lib/i18n";
import { isCaseStudySlug } from "@/lib/routes";
import { absoluteUrl, siteConfig } from "@/lib/site";

const ORGANIZATION_ID = `${absoluteUrl("/")}#organization`;
const WEBSITE_ID = `${absoluteUrl("/")}#website`;
const FOUNDER_ID = `${absoluteUrl("/about")}#david-nayeem`;

function pageUrl(locale: Locale, path: string) {
  return absoluteUrl(withLocale(locale, path));
}

function faqEntities(items: { question: string; answer: string }[]) {
  return items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  }));
}

export function siteJsonLd() {
  const en = getContent("en");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORGANIZATION_ID,
        name: "Yourmind",
        legalName: "Yourmind AB",
        url: siteConfig.url,
        email: en.footer.email,
        description: en.metadata.description,
        foundingLocation: "Solna, Sweden",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Armégatan 3",
          postalCode: "171 69",
          addressLocality: "Solna",
          addressCountry: "SE",
        },
        identifier: {
          "@type": "PropertyValue",
          name: "Org.nr",
          value: "559590-5380",
        },
        founder: { "@id": FOUNDER_ID },
        areaServed: ["SE", "Worldwide"],
        knowsLanguage: ["en", "sv"],
        logo: absoluteUrl("/favicon.ico"),
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: "David Nayeem",
        jobTitle: "Founder",
        worksFor: { "@id": ORGANIZATION_ID },
        email: en.footer.email,
        image: absoluteUrl("/images/david-nayeem.jpg"),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "Yourmind",
        url: siteConfig.url,
        inLanguage: ["en", "sv"],
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

export function pageJsonLd(locale: Locale, page: string) {
  const content = getContent(locale);
  const metadata = content.metadata.pages[page] ?? {
    title: content.metadata.title,
    description: content.metadata.description,
  };
  const path =
    page === "home"
      ? "/"
      : isCaseStudySlug(page)
        ? `/results/${page}`
        : `/${page}`;
  const url = pageUrl(locale, path);
  const language = locale === "sv" ? "sv-SE" : "en-GB";

  const webPageType =
    page === "about"
      ? "AboutPage"
      : page === "contact"
        ? "ContactPage"
        : page === "faq"
          ? "FAQPage"
          : "WebPage";

  const graph: Record<string, unknown>[] = [
    {
      "@type": webPageType,
      "@id": `${url}#webpage`,
      url,
      name: metadata.title,
      description: metadata.description,
      inLanguage: language,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems(locale, page, url),
    },
  ];

  if (page === "home") {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      inLanguage: language,
      mainEntity: faqEntities(content.faqHome.items),
    });
  }

  if (page === "faq") {
    graph[0] = {
      ...graph[0],
      mainEntity: faqEntities([...content.pages.faq.general, ...content.pages.faq.working]),
    };
  }

  if (page === "offers") {
    graph.push({
      "@type": "OfferCatalog",
      name: content.pages.offers.title,
      itemListElement: [...content.starter.cards, ...content.services.cards].map((card, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: card.title,
          description: card.body,
          provider: { "@id": ORGANIZATION_ID },
          areaServed: "SE",
        },
      })),
    });
  }

  if (page === "approach") {
    graph.push({
      "@type": "HowTo",
      name: content.pages.approach.processTitle,
      description: content.pages.approach.processBody,
      step: content.approachHome.steps.map((step) => ({
        "@type": "HowToStep",
        position: Number(step.number),
        name: step.title,
        text: step.body,
      })),
    });
  }

  if (isCaseStudySlug(page)) {
    const study = content.cases[page];
    graph.push({
      "@type": "Article",
      headline: study.title,
      description: study.intro,
      inLanguage: language,
      mainEntityOfPage: url,
      author: { "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
      about: study.facts[0]?.value,
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function breadcrumbItems(locale: Locale, page: string, url: string) {
  const homeName = locale === "sv" ? "Startsida" : "Home";
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: homeName,
      item: pageUrl(locale, "/"),
    },
  ];

  if (page === "home") {
    return items;
  }

  if (isCaseStudySlug(page)) {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: locale === "sv" ? "Resultat" : "Results",
      item: pageUrl(locale, "/results"),
    });
    items.push({
      "@type": "ListItem",
      position: 3,
      name: getContent(locale).cases[page].title,
      item: url,
    });
    return items;
  }

  items.push({
    "@type": "ListItem",
    position: 2,
    name: getContent(locale).metadata.pages[page]?.title ?? page,
    item: url,
  });
  return items;
}

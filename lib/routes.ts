export const routes = {
  home: "/",
  offers: "/offers",
  results: "/results",
  solidMatch: "/results/solid-match",
  eugenia: "/results/eugenia",
  pharmacyGarden: "/results/pharmacy-garden",
  approach: "/approach",
  about: "/about",
  faq: "/faq",
  contact: "/contact",
} as const;

export const caseStudySlugs = ["solid-match", "eugenia", "pharmacy-garden"] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];

export function isCaseStudySlug(value: string): value is CaseStudySlug {
  return (caseStudySlugs as readonly string[]).includes(value);
}

import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { CaseStudyPage } from "@/components/case-studies/CaseStudyPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { pageJsonLd } from "@/lib/seo/jsonld";
import type { Locale } from "@/lib/i18n";
import { isCaseStudySlug } from "@/lib/routes";

async function CaseStudy({
  locale,
  params,
}: {
  locale: Locale;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isCaseStudySlug(slug)) {
    notFound();
  }
  const study = getContent(locale).cases[slug];

  return (
    <>
      <JsonLd data={pageJsonLd(locale, slug)} />
      <CaseStudyPage locale={locale} study={study} />
    </>
  );
}

function CaseStudyFallback({ locale }: { locale: Locale }) {
  const label = locale === "sv" ? "Laddar kundcase" : "Loading case study";

  return (
    <div aria-busy="true" aria-label={label}>
      <section className="bg-paper pb-16 pt-12 md:pb-24 md:pt-[112px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
          <div className="h-8 w-40 animate-pulse rounded-full bg-amber/70" />
          <div className="h-10 max-w-[1050px] animate-pulse rounded-lg bg-stone md:h-16" />
          <div className="h-6 max-w-[780px] animate-pulse rounded bg-stone" />
          <div className="grid gap-5 pt-6 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-28 animate-pulse rounded-[22px] bg-white shadow-card" />
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-white py-8 md:py-10">
        <div className="mx-auto flex w-full max-w-[1440px] items-center gap-10 px-5 md:px-10 lg:px-[120px]">
          <div className="h-16 w-[200px] animate-pulse rounded bg-stone" />
          <div className="hidden h-[52px] w-px bg-line md:block" />
          <div className="h-10 w-64 animate-pulse rounded bg-stone" />
        </div>
      </section>
    </div>
  );
}

export function CaseStudyRoute({
  locale,
  params,
}: {
  locale: Locale;
  params: Promise<{ slug: string }>;
}) {
  return (
    <SiteShell locale={locale}>
      <Suspense fallback={<CaseStudyFallback locale={locale} />}>
        <CaseStudy locale={locale} params={params} />
      </Suspense>
    </SiteShell>
  );
}

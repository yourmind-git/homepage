import type { Locale } from "@/lib/i18n";
import { Hero } from "@/components/sections/Hero";
import { ClientStrip } from "@/components/sections/ClientStrip";
import { StarterOffers, Services } from "@/components/sections/StarterOffers";
import { ResultsGrid } from "@/components/sections/ResultsGrid";
import { ApproachSteps } from "@/components/sections/ApproachSteps";
import { FaqSection } from "@/components/sections/FaqSection";
import { AboutPanel } from "@/components/sections/AboutPanel";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { getContent } from "@/lib/content";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <>
      <Hero locale={locale} />
      <ClientStrip label={t.trusted} />
      <StarterOffers locale={locale} />
      <Services locale={locale} />
      <ResultsGrid locale={locale} />
      <ApproachSteps locale={locale} />
      <FaqSection locale={locale} />
      <AboutPanel locale={locale} />
      <ClosingCta locale={locale} />
    </>
  );
}

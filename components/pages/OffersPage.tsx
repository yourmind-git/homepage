import type { Locale } from "@/lib/i18n";
import { getContent } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { StarterOffers, Services } from "@/components/sections/StarterOffers";
import { ApproachSteps } from "@/components/sections/ApproachSteps";
import { ClosingCta } from "@/components/sections/ClosingCta";

export function OffersPage({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <>
      <PageHeader {...t.pages.offers} />
      <StarterOffers locale={locale} />
      <Services locale={locale} />
      <ApproachSteps locale={locale} />
      <ClosingCta locale={locale} />
    </>
  );
}

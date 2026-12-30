import type { Locale } from "@/lib/i18n";
import { getContent } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingCta } from "@/components/sections/ClosingCta";

export function FaqPage({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const page = t.pages.faq;

  return (
    <>
      <PageHeader pill={page.pill} title={page.title} body={page.body} />
      <FaqSection
        locale={locale}
        pill={page.generalPill}
        title={page.generalTitle}
        body={page.generalBody}
        items={page.general}
        tone="white"
      />
      <FaqSection
        locale={locale}
        pill={page.workingPill}
        title={page.workingTitle}
        body={page.workingBody}
        items={page.working}
        tone="stone"
        showCallout={false}
      />
      <ClosingCta locale={locale} />
    </>
  );
}

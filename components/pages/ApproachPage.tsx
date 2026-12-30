import type { Locale } from "@/lib/i18n";
import { getContent } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { ApproachSteps } from "@/components/sections/ApproachSteps";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Pill } from "@/components/ui/Pill";

export function ApproachPage({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const page = t.pages.approach;

  return (
    <>
      <PageHeader pill={page.pill} title={page.title} body={page.body} />
      <ApproachSteps
        locale={locale}
        pill={page.processPill}
        title={page.processTitle}
        body={page.processBody}
        note={page.processNote}
        tone="white"
      />
      <section className="bg-paper py-16 md:py-[112px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
          <Pill label={page.principlesPill} />
          <h2 className="font-heading text-[32px] font-bold tracking-[-0.03em] text-ink md:text-[52px]">
            {page.principlesTitle}
          </h2>
          <div className="grid gap-5 pt-4 md:grid-cols-2">
            {page.principles.map((item) => (
              <article key={item.title} className="rounded-[22px] bg-white p-6 shadow-card md:p-8">
                <h3 className="font-heading text-[22px] font-bold tracking-[-0.02em] text-ink">{item.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.5] text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ClosingCta locale={locale} />
    </>
  );
}

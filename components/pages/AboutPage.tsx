import type { Locale } from "@/lib/i18n";
import { getContent } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { AboutPanel } from "@/components/sections/AboutPanel";
import { ClientStrip } from "@/components/sections/ClientStrip";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Pill } from "@/components/ui/Pill";

export function AboutPage({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const page = t.pages.about;

  return (
    <>
      <PageHeader pill={page.pill} title={page.title} body={page.body} />
      <AboutPanel locale={locale} />
      <section className="bg-white py-16 md:py-[112px]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 md:grid-cols-2 md:px-10 lg:px-[120px]">
          <div className="flex flex-col gap-6">
            <Pill label={page.missionPill} />
            <h2 className="font-heading text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-ink md:text-[48px]">
              {page.missionTitle}
            </h2>
          </div>
          <div className="flex flex-col gap-5">
            {page.mission.map((paragraph) => (
              <p key={paragraph} className="text-[18px] leading-[1.5] text-muted md:text-[20px]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>
      <ClientStrip label={t.trusted} />
      <section className="bg-paper py-16 md:py-[112px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
          <Pill label={page.valuesPill} />
          <h2 className="font-heading text-[32px] font-bold tracking-[-0.03em] text-ink md:text-[52px]">
            {page.valuesTitle}
          </h2>
          <div className="grid gap-5 pt-4 md:grid-cols-3">
            {page.values.map((item) => (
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

import type { Locale } from "@/lib/i18n";
import { getContent } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { ResultsGrid } from "@/components/sections/ResultsGrid";
import { ClosingCta } from "@/components/sections/ClosingCta";

export function ResultsPage({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <>
      <PageHeader pill={t.pages.results.pill} title={t.pages.results.title} body={t.pages.results.body} />
      <section className="bg-paper pb-8 md:pb-12">
        <div className="mx-auto grid w-full max-w-[1440px] gap-5 px-5 md:grid-cols-2 xl:grid-cols-3 md:px-10 lg:px-[120px]">
          {t.stats.map((stat) => (
            <article
              key={stat.value}
              className="flex items-center gap-3 rounded-[22px] bg-white px-5 py-[18px] shadow-card md:flex-col md:items-start md:gap-2 md:p-8"
            >
              <span className="hidden h-1 w-10 rounded-sm bg-amber md:block" />
              <p className="w-[120px] shrink-0 font-heading text-[30px] font-bold tracking-[-0.03em] text-ink md:w-auto md:text-[56px]">
                {stat.value}
              </p>
              <div>
                <p className="text-[16px] leading-[1.45] text-ink md:text-[19px]">{stat.label}</p>
                {stat.source ? (
                  <p className="mt-1 font-heading text-[13px] uppercase tracking-[0.12em] text-muted md:mt-2">{stat.source}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
      <ResultsGrid
        locale={locale}
        title={t.pages.results.casesTitle}
        body={t.pages.results.casesBody}
      />
      <ClosingCta locale={locale} />
    </>
  );
}

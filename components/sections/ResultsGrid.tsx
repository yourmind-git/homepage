import Link from "next/link";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { withLocale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CaseCard } from "@/lib/content/types";

export function ResultsGrid({
  locale,
  title,
  body,
  pill,
  cards,
  excludeSlug,
}: {
  locale: Locale;
  title?: string;
  body?: string;
  pill?: string;
  cards?: CaseCard[];
  excludeSlug?: string;
}) {
  const t = getContent(locale);
  const items = (cards ?? t.resultsHome.cards).filter((card) => card.slug !== excludeSlug);

  return (
    <section className="relative overflow-hidden bg-plum py-16 md:py-[112px]">
      <img
        src="/images/lattice-results.svg"
        alt=""
        width={1440}
        height={1019}
        className="pointer-events-none absolute left-0 top-0 max-w-none"
      />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
        <SectionHeading
          pill={pill ?? t.resultsHome.pill}
          title={title ?? t.resultsHome.title}
          body={body ?? t.resultsHome.body}
          light
        />
        <div className="grid gap-5 pt-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((card) => (
            <article
              key={card.slug}
              className="flex flex-col gap-3.5 rounded-[22px] bg-white p-6 shadow-card md:p-9"
            >
              <span className="inline-flex w-fit rounded-full bg-stone px-4 py-1.5 font-heading text-[12px] uppercase tracking-[0.12em] text-ink md:text-[14px]">
                {card.tag}
              </span>
              <span className="inline-flex w-fit rounded-[14px] bg-amber px-4 py-1 font-heading text-[32px] font-bold tracking-[-0.03em] text-ink md:text-[44px]">
                {card.metric}
              </span>
              <p className="text-[16px] leading-[1.4] text-muted md:text-[17px]">{card.metricLabel}</p>
              <h3 className="font-heading text-[24px] font-bold tracking-[-0.02em] text-ink md:text-[28px]">
                {card.title}
              </h3>
              <p className="font-heading text-[12px] uppercase tracking-[0.12em] text-muted md:text-[13px]">
                {card.meta}
              </p>
              <p className="text-[16px] leading-[1.5] text-muted md:text-[17px]">{card.body}</p>
              <Link
                href={withLocale(locale, `/results/${card.slug}`)}
                className="mt-auto font-heading text-[17px] font-medium text-ink"
              >
                {t.resultsHome.read}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

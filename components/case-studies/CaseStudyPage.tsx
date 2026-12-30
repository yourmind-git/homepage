import Image from "next/image";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import type { CaseStudy } from "@/lib/content/types";
import { Pill } from "@/components/ui/Pill";
import { ResultsGrid } from "@/components/sections/ResultsGrid";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { SolidxWebsiteMock } from "./SolidxWebsiteMock";
import { WeeklyPlan } from "./WeeklyPlan";

export function CaseStudyPage({
  locale,
  study,
}: {
  locale: Locale;
  study: CaseStudy;
}) {
  const t = getContent(locale);

  return (
    <>
      <section className="bg-paper pb-16 pt-12 md:pb-24 md:pt-[112px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
          <Pill label={study.pill} />
          <h1 className="max-w-[1050px] font-heading text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-ink md:text-[60px]">
            {study.title}
          </h1>
          <p className="max-w-[780px] text-[18px] leading-[1.5] text-muted md:text-[21px]">{study.intro}</p>
          <div className="grid gap-5 pt-6 sm:grid-cols-2 xl:grid-cols-4">
            {study.facts.map((fact) => (
              <article key={fact.label} className="rounded-[22px] bg-white p-6 shadow-card md:p-7">
                <p className="font-heading text-[13px] uppercase tracking-[0.12em] text-muted">{fact.label}</p>
                <p className="mt-2 font-heading text-[17px] font-bold leading-[1.35] text-ink md:text-[19px]">
                  {fact.value}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-8 md:py-10">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-4 px-5 md:flex-row md:items-center md:gap-10 md:px-10 lg:px-[120px]">
          <div className="flex h-16 w-[200px] items-center">
            <img src={study.logo} alt={study.logoAlt} width={study.logoWidth} height={study.logoHeight} />
          </div>
          <span className="hidden h-[52px] w-px bg-line md:block" />
          <div>
            <p className="font-heading text-[12px] uppercase tracking-[0.18em] text-muted opacity-70">
              {locale === "sv" ? "KUND" : "CLIENT"}
            </p>
            <p className="mt-1.5 text-[16px] leading-[1.5] text-muted md:text-[18px]">{study.clientInfo}</p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 md:px-10 lg:px-[120px]">
          {study.visual === "solidx" ? <SolidxWebsiteMock mock={t.solidxMock} /> : null}
          {study.visual === "weekly-plan" ? <WeeklyPlan plan={t.weeklyPlan} /> : null}
          {study.visual === "pharmacy" ? (
            <div className="overflow-hidden rounded-[22px] border border-[#e4e1da]">
              <Image
                src="/images/pharmacy-landing.jpg"
                alt={study.visualCaption}
                width={1440}
                height={627}
                className="h-auto w-full"
                sizes="(max-width: 1440px) 100vw, 1200px"
              />
            </div>
          ) : null}
          <p className="text-[15px] leading-[1.5] text-muted md:text-[16px]">{study.visualCaption}</p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-[112px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
          <Pill label={study.challengePill} />
          <h2 className="max-w-[1000px] font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-ink md:text-[48px]">
            {study.challengeTitle}
          </h2>
          {study.challengeBody ? (
            <p className="max-w-[820px] text-[18px] leading-[1.55] text-muted md:text-[20px]">{study.challengeBody}</p>
          ) : null}
          <div className={`grid gap-5 pt-6 sm:grid-cols-2 ${study.challengeCards.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
            {study.challengeCards.map((card) => (
              <article key={card.title} className="rounded-[22px] bg-paper p-6 md:p-8">
                <span className="mb-3 block h-1 w-10 rounded-sm bg-amber-soft" />
                <h3 className="font-heading text-[20px] font-bold tracking-[-0.02em] text-ink md:text-[22px]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.5] text-muted md:text-[17px]">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-[112px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
          <Pill label={study.approachPill} />
          <h2 className="max-w-[1000px] font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-ink md:text-[48px]">
            {study.approachTitle}
          </h2>
          {study.approachBody ? (
            <p className="max-w-[820px] text-[18px] leading-[1.55] text-muted md:text-[20px]">{study.approachBody}</p>
          ) : null}
          <div className={`grid gap-4 pt-6 sm:grid-cols-2 ${study.approachSteps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3 xl:grid-cols-5"}`}>
            {study.approachSteps.map((step) => (
              <article key={step.title} className="rounded-[22px] bg-white px-6 py-7 shadow-card">
                <p className="font-heading text-[13px] uppercase tracking-[0.12em] text-amber-soft">{step.number}</p>
                <h3 className="mt-3 font-heading text-[18px] font-bold tracking-[-0.02em] text-ink md:text-[21px]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.5] text-muted md:text-[16px]">{step.body}</p>
              </article>
            ))}
          </div>
          {study.approachNote ? (
            <p className="max-w-[1000px] font-heading text-[18px] font-bold leading-[1.4] text-ink md:text-[19px]">
              {study.approachNote}
            </p>
          ) : null}
        </div>
      </section>

      <section className="bg-white py-16 md:py-[112px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
          <Pill label={study.solutionPill} />
          <h2 className="max-w-[1000px] font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-ink md:text-[48px]">
            {study.solutionTitle}
          </h2>
          {study.solutionBody ? (
            <p className="max-w-[820px] text-[18px] leading-[1.55] text-muted md:text-[20px]">{study.solutionBody}</p>
          ) : null}
          {study.solutionCards.length ? (
            <div className={`grid gap-5 pt-6 sm:grid-cols-2 ${study.solutionCards.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
              {study.solutionCards.map((card) => (
                <article key={card.title} className="rounded-[22px] bg-paper p-6 md:p-8">
                  <h3 className="font-heading text-[20px] font-bold tracking-[-0.02em] text-ink md:text-[22px]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.5] text-muted md:text-[17px]">{card.body}</p>
                </article>
              ))}
            </div>
          ) : null}
          {study.beforeAfter && study.beforeAfterLabels ? (
            <div className="mt-4">
              <div className="hidden md:block">
                <div className="grid grid-cols-[1.1fr_1.2fr_1.4fr]">
                  <p className="px-6 py-3 font-heading text-[14px] font-semibold text-muted">{study.beforeAfterLabels.job}</p>
                  <p className="px-6 py-3 font-heading text-[14px] font-semibold text-muted">{study.beforeAfterLabels.before}</p>
                  <p className="bg-cyan px-6 py-3 font-heading text-[14px] font-semibold text-ink">{study.beforeAfterLabels.after}</p>
                </div>
                {study.beforeAfter.map((row) => (
                  <div key={row.job} className="grid grid-cols-[1.1fr_1.2fr_1.4fr] border-t border-stone">
                    <p className="px-6 py-6 font-heading text-[18px] font-bold text-ink md:text-[20px]">{row.job}</p>
                    <p className="px-6 py-6 text-[16px] leading-[1.45] text-muted md:text-[18px]">{row.before}</p>
                    <p className="bg-cyan px-6 py-6 text-[16px] leading-[1.45] text-ink md:text-[18px]">{row.after}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 md:hidden">
                {study.beforeAfter.map((row) => (
                  <article key={row.job} className="overflow-hidden rounded-[22px] bg-paper">
                    <p className="px-5 py-4 font-heading text-[18px] font-bold text-ink">{row.job}</p>
                    <div className="px-5 pb-4">
                      <p className="font-heading text-[12px] uppercase tracking-[0.12em] text-muted">{study.beforeAfterLabels?.before}</p>
                      <p className="mt-1 text-[16px] leading-[1.45] text-muted">{row.before}</p>
                    </div>
                    <div className="bg-cyan px-5 py-4">
                      <p className="font-heading text-[12px] uppercase tracking-[0.12em] text-ink">{study.beforeAfterLabels?.after}</p>
                      <p className="mt-1 text-[16px] leading-[1.45] text-ink">{row.after}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-plum py-16 md:py-[112px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
          <Pill label={study.techPill} />
          <h2 className="max-w-[1000px] font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-white md:text-[48px]">
            {study.techTitle}
          </h2>
          <div className="grid gap-4 pt-6 sm:grid-cols-2 xl:grid-cols-4">
            {study.techSteps.map((step) => (
              <article
                key={step.title}
                className="rounded-[22px] border border-white/15 bg-white/5 p-6 md:p-8"
              >
                <p className="font-heading text-[13px] uppercase tracking-[0.12em] text-amber-soft">{step.number}</p>
                <h3 className="mt-3 font-heading text-[20px] font-bold tracking-[-0.02em] text-white md:text-[22px]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.5] text-[#dbd1d6] md:text-[16px]">{step.body}</p>
              </article>
            ))}
          </div>
          {study.tools ? (
            <div className="flex flex-wrap items-center gap-2.5 pt-4">
              <p className="font-heading text-[13px] uppercase tracking-[0.12em] text-[#dbd1d6]">{study.builtWith}</p>
              {study.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-[20px] border border-white/35 px-4 py-2 font-heading text-[14px] text-white md:text-[15px]"
                >
                  {tool}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-paper py-16 md:py-[112px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
          <Pill label={study.resultsPill} />
          <h2 className="max-w-[1000px] font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-ink md:text-[48px]">
            {study.resultsTitle}
          </h2>
          {study.resultsBody ? (
            <p className="max-w-[820px] text-[18px] leading-[1.5] text-muted md:text-[20px]">{study.resultsBody}</p>
          ) : null}
          <div className={`grid gap-5 pt-6 sm:grid-cols-2 ${study.results.length === 3 ? "lg:grid-cols-3" : "xl:grid-cols-4"}`}>
            {study.results.map((stat) => (
              <article key={stat.label} className="rounded-[22px] bg-white p-6 shadow-card md:p-8">
                <span className="mb-3 block h-1 w-10 rounded-sm bg-amber-soft" />
                <p className="font-heading text-[36px] font-bold tracking-[-0.03em] text-ink md:text-[56px]">{stat.value}</p>
                <p className="mt-2 text-[16px] leading-[1.5] text-muted md:text-[18px]">{stat.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-[112px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
          <Pill label={study.learningsPill} />
          <h2 className="max-w-[1000px] font-heading text-[28px] font-bold leading-[1.12] tracking-[-0.03em] text-ink md:text-[48px]">
            {study.learningsTitle}
          </h2>
          <div className="grid gap-5 pt-6 md:grid-cols-3">
            {study.learnings.map((item) => (
              <article key={item.title} className="rounded-[22px] bg-paper p-6 md:p-8">
                <p className="font-heading text-[24px] font-bold text-amber-soft md:text-[28px]">{item.mark}</p>
                <h3 className="mt-3 font-heading text-[20px] font-bold tracking-[-0.02em] text-ink md:text-[22px]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.5] text-muted md:text-[17px]">{item.body}</p>
              </article>
            ))}
          </div>
          <div className="flex flex-col gap-3 rounded-[22px] bg-plum px-6 py-8 md:flex-row md:items-center md:gap-6 md:px-10">
            <p className="font-heading text-[14px] uppercase tracking-[0.12em] text-amber-soft">{study.nextLabel}</p>
            <p className="font-heading text-[20px] font-bold leading-[1.3] tracking-[-0.02em] text-white md:text-[24px]">
              {study.next}
            </p>
          </div>
        </div>
      </section>

      <ResultsGrid
        locale={locale}
        pill={t.moreResults.pill}
        title={t.moreResults.title}
        body={t.moreResults.body}
        excludeSlug={study.slug}
      />
      <ClosingCta locale={locale} />
    </>
  );
}

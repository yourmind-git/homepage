import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { withLocale } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";
import { FilmPlayer } from "@/components/ui/FilmPlayer";

export function Hero({ locale }: { locale: Locale }) {
  const t = getContent(locale);

  return (
    <section className="relative overflow-hidden bg-paper pb-16 pt-10 md:pb-24 md:pt-[88px]">
      <img
        src="/images/lattice-hero.svg"
        alt=""
        width={1440}
        height={1165}
        className="pointer-events-none absolute left-0 top-0 hidden max-w-none md:block"
      />
      <img
        src="/images/lattice-mobile.svg"
        alt=""
        width={1721.82}
        height={1393}
        className="pointer-events-none absolute left-1/2 top-0 max-w-none -translate-x-1/2 md:hidden"
      />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-7 px-5 md:px-10 lg:px-[120px]">
        <div className="flex flex-col gap-10 xl:flex-row xl:items-center">
          <div className="flex flex-1 flex-col gap-7">
            <Pill label={t.hero.pill} />
            <h1 className="max-w-[600px] font-heading text-[39px] font-bold leading-[1.02] tracking-[-0.03em] text-ink md:text-[68px]">
              {t.hero.title}
            </h1>
            <p className="max-w-[560px] text-[17px] leading-[1.5] text-muted md:text-[21px]">
              {t.hero.body}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button href={withLocale(locale, routes.contact)} className="w-full sm:w-auto">
                {t.hero.primary}
              </Button>
              <Button href={withLocale(locale, routes.offers)} variant="secondary" className="w-full sm:w-auto">
                {t.hero.secondary}
              </Button>
            </div>
          </div>
          <div className="flex w-full flex-col gap-5 xl:w-[576px]">
            <FilmPlayer
              title={t.hero.filmTitle}
              duration={t.hero.filmDuration}
              playLabel={t.hero.playFilm}
              closeLabel={t.hero.closeFilm}
            />
            <div className="rounded-[22px] border border-white/90 bg-white/80 px-4 py-3.5 backdrop-blur-[8px] md:px-6 md:py-5">
              <p className="font-heading text-[16px] font-medium text-ink md:text-[19px]">{t.hero.quote}</p>
              <p className="mt-1.5 font-heading text-[12px] uppercase tracking-[0.12em] text-muted md:text-[13px]">
                {t.hero.quoteBy}
              </p>
            </div>
          </div>
        </div>
        <div className="grid gap-2.5 pt-6 md:grid-cols-3 md:gap-5">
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
                  <p className="mt-1 font-heading text-[13px] uppercase tracking-[0.12em] text-muted md:mt-2 md:text-[14px]">
                    {stat.source}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

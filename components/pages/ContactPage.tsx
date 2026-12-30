import type { Locale } from "@/lib/i18n";
import { getContent } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";

export function ContactPage({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const page = t.pages.contact;

  return (
    <>
      <PageHeader pill={page.pill} title={page.title} body={page.body} />
      <section className="bg-white py-16 md:py-[112px]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 md:grid-cols-2 md:px-10 lg:px-[120px]">
          <div className="rounded-[22px] bg-paper p-6 md:p-10">
            <h2 className="font-heading text-[28px] font-bold tracking-[-0.03em] text-ink md:text-[36px]">
              {page.bookingTitle}
            </h2>
            <p className="mt-3 text-[17px] leading-[1.5] text-muted md:text-[19px]">{page.bookingBody}</p>
            <div className="mt-8 flex min-h-[280px] flex-col items-center justify-center rounded-[22px] border border-dashed border-line bg-white px-6 text-center">
              <p className="font-heading text-[22px] font-semibold text-ink">{page.bookingPlaceholder}</p>
              <p className="mt-3 max-w-[420px] text-[16px] leading-[1.5] text-muted">{page.bookingNote}</p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="rounded-[22px] bg-paper p-6 md:p-8">
              <h2 className="font-heading text-[24px] font-bold text-ink md:text-[28px]">{page.nextTitle}</h2>
              <div className="mt-6 flex flex-col gap-5">
                {page.steps.map((step) => (
                  <article key={step.title} className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber font-heading font-bold text-ink">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-heading text-[18px] font-bold text-ink">{step.title}</h3>
                      <p className="mt-1 text-[16px] leading-[1.5] text-muted">{step.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="rounded-[22px] bg-plum p-6 text-white md:p-8">
              <h2 className="font-heading text-[24px] font-bold md:text-[28px]">{page.emailTitle}</h2>
              <p className="mt-6 font-heading text-[13px] uppercase tracking-[0.12em] text-amber">{page.emailLabel}</p>
              <a href={`mailto:${t.footer.email}`} className="mt-1 block text-[18px]">
                {t.footer.email}
              </a>
              <p className="mt-5 font-heading text-[13px] uppercase tracking-[0.12em] text-amber">{page.officeLabel}</p>
              <p className="mt-1 text-[18px]">{t.footer.address}</p>
              <p className="mt-5 font-heading text-[13px] uppercase tracking-[0.12em] text-amber">{page.companyLabel}</p>
              <p className="mt-1 text-[18px]">{page.companyValue}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

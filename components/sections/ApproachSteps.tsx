import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import type { Step } from "@/lib/content/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ApproachSteps({
  locale,
  pill,
  title,
  body,
  note,
  steps,
  tone = "paper",
}: {
  locale: Locale;
  pill?: string;
  title?: string;
  body?: string;
  note?: string;
  steps?: Step[];
  tone?: "paper" | "white";
}) {
  const t = getContent(locale);
  const items = steps ?? t.approachHome.steps;

  return (
    <section className={`${tone === "white" ? "bg-white" : "bg-paper"} py-16 md:py-[112px]`}>
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:px-[120px]">
        <SectionHeading
          pill={pill ?? t.approachHome.pill}
          title={title ?? t.approachHome.title}
          body={body ?? t.approachHome.body}
        />
        <div className={`grid gap-4 pt-6 sm:grid-cols-2 ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5"}`}>
          {items.map((step) => (
            <article
              key={`${step.number}-${step.title}`}
              className="flex flex-col items-start gap-3 rounded-[22px] bg-white p-6 shadow-card md:p-7"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-amber font-heading text-[20px] font-bold text-ink">
                {step.number}
              </span>
              <h3 className="font-heading text-[20px] font-bold tracking-[-0.02em] text-ink md:text-[24px]">
                {step.title}
              </h3>
              <p className="text-[16px] leading-[1.5] text-muted md:text-[17px]">{step.body}</p>
            </article>
          ))}
        </div>
        {note ?? t.approachHome.note ? (
          <p className="font-heading text-[18px] font-medium text-ink md:text-[20px]">
            {note ?? t.approachHome.note}
          </p>
        ) : null}
      </div>
    </section>
  );
}

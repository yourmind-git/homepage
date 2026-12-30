import type { SiteContent } from "@/lib/content/types";

const toneClass = {
  urgent: "bg-[#f4d6d6] text-[#8a1f1f]",
  tenant: "bg-cyan text-ink",
  planned: "bg-stone text-ink",
  legal: "bg-amber text-ink",
};

export function WeeklyPlan({ plan }: { plan: SiteContent["weeklyPlan"] }) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line px-5 py-4 md:px-6">
        <p className="font-heading text-[20px] font-bold text-ink md:text-[24px]">{plan.title}</p>
        <span className="rounded-full bg-stone px-3 py-1 font-heading text-[12px] uppercase tracking-[0.12em] text-muted">
          {plan.status}
        </span>
      </div>
      <div className="flex flex-col lg:flex-row">
        <div className="grid flex-1 grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:p-0">
          {plan.days.map((day) => (
            <div key={day.day} className="border-line lg:border-r lg:p-4">
              <p className="mb-3 font-heading text-[14px] font-semibold text-ink">{day.day}</p>
              <div className="flex flex-col gap-2">
                {day.tasks.map((task) => (
                  <article key={task.title} className="rounded-[14px] bg-paper p-3">
                    <span className={`inline-flex rounded-full px-2 py-0.5 font-heading text-[10px] uppercase tracking-[0.08em] ${toneClass[task.tone]}`}>
                      {task.type}
                    </span>
                    <p className="mt-2 font-heading text-[14px] font-semibold leading-[1.3] text-ink">
                      {task.title}
                    </p>
                    <p className="mt-1 text-[12px] text-muted">{task.meta}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
        <aside className="flex w-full flex-col gap-3.5 bg-plum px-6 py-7 text-white lg:w-[286px]">
          <p className="font-heading text-[16px] font-semibold">{plan.linn}</p>
          {plan.suggestions.map((item) => (
            <p key={item} className="text-[15px] leading-[1.45] text-[#dbd1d6]">
              {item}
            </p>
          ))}
          <div className="mt-auto flex flex-col gap-2 pt-4">
            <span className="rounded-[14px] bg-amber px-4 py-3 text-center font-heading text-[15px] text-plum">
              {plan.approve}
            </span>
            <span className="rounded-[14px] border border-white/40 px-4 py-3 text-center font-heading text-[15px] text-white">
              {plan.change}
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

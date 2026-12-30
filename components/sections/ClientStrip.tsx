export function ClientStrip({ label }: { label: string }) {
  return (
    <section className="border-y border-[#e5e3de] bg-white py-10 md:py-14">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-7 px-5 md:px-10 lg:px-[120px]">
        <p className="font-heading text-[12px] uppercase tracking-[0.18em] text-muted opacity-70">
          {label}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-0">
          <div className="flex h-16 w-[160px] items-center justify-center md:h-20 md:w-[260px]">
            <img src="/logos/wallenstam.svg" alt="Wallenstam" width={88.189} height={48} />
          </div>
          <span className="hidden h-11 w-px bg-line md:block" />
          <div className="flex h-16 w-[160px] items-center justify-center md:h-20 md:w-[260px]">
            <img src="/logos/solidx.svg" alt="Solidx" width={67.3077} height={28} />
          </div>
          <span className="hidden h-11 w-px bg-line md:block" />
          <div className="flex h-16 w-[180px] items-center justify-center md:h-20 md:w-[260px]">
            <img src="/logos/pharmacy-garden.svg" alt="Pharmacy.Garden" width={105.263} height={30} />
          </div>
        </div>
      </div>
    </section>
  );
}

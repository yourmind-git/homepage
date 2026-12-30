import type { SiteContent } from "@/lib/content/types";

export function SolidxWebsiteMock({ mock }: { mock: SiteContent["solidxMock"] }) {
  return (
    <div className="overflow-hidden rounded-[22px] bg-[#f4f4f6]">
      <div className="relative h-[210px] w-full sm:h-[280px] md:h-[500px]">
        <div className="absolute left-1/2 top-0 w-[1200px] origin-top -translate-x-1/2 scale-[0.3] sm:scale-[0.45] md:scale-[0.62] lg:scale-[0.84] xl:scale-100">
          <div className="relative h-[500px] w-[1200px] overflow-hidden bg-[#f4f4f6]">
            <img
              src="/images/solidx-headline.svg"
              alt="Hejdå. Flådigt kontor."
              width={1200}
              height={500}
            />
            <div className="absolute left-5 top-[12.52px]">
              <img src="/logos/solidx-menu.svg" alt="SolidX" width={60} height={24.96} />
            </div>
            <nav className="absolute left-[413px] top-[15px] flex gap-8 text-[13px] text-black">
              {mock.menu.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </nav>
            <span className="absolute right-5 top-[15px] block h-5 w-5">
              <span className="absolute left-0 top-[9px] h-[1.6px] w-5 bg-black" />
              <span className="absolute left-[9px] top-0 h-5 w-[1.6px] bg-black" />
            </span>
            <div className="absolute left-[297px] top-[316px] w-[640px] text-center text-[15px] leading-[1.25] text-[#76767a]">
              {mock.copy.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="absolute left-[484px] top-[396px] flex items-center gap-3">
              <span className="flex h-10 w-[127px] items-center justify-center rounded-full bg-[#e06436] text-[13px] text-white">
                {mock.primary}
              </span>
              <span className="flex h-10 w-[81px] items-center justify-center rounded-full border border-[#cfcfd3] text-[13px] text-black">
                {mock.secondary}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

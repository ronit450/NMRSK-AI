import { trustLogos } from "@/data/site-content";

export function TrustBar() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-20 md:px-10">
      <div className="mb-7 text-center">
        <div className="font-body text-[11px] font-medium tracking-[2px] text-slate-400 uppercase">
          Trusted by teams at
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-8 opacity-30 sm:gap-12">
        {trustLogos.map((logo) => (
          <div key={logo} className="font-heading text-lg font-bold tracking-wide text-slate-500">
            {logo}
          </div>
        ))}
      </div>
    </div>
  );
}

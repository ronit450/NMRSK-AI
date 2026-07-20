import { whyUs } from "@/data/site-content";
import { Reveal } from "@/components/ui/Reveal";

export function WhyUs() {
  return (
    <div className="border-y border-black/4 bg-slate-50 px-6 py-20 md:px-10">
      <Reveal className="mx-auto max-w-5xl">
        <div className="mb-4 font-body text-[11px] font-semibold tracking-[2px] text-cyan-500 uppercase">
          Why NMRSK AI
        </div>
        <h2 className="m-0 mb-12 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-gray-900">
          Not another <span className="text-slate-400">proof-of-concept shop.</span>
        </h2>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-black/6 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w) => (
            <div key={w.label} className="bg-white p-7">
              <div className="mb-1 font-heading text-[15px] font-bold text-gray-900">
                {w.label}
              </div>
              <div className="mt-3 flex gap-6">
                <div>
                  <div className="mb-1.5 font-body text-[10px] font-medium tracking-wide text-slate-400 uppercase">
                    Others
                  </div>
                  <div className="font-body text-[13px] leading-snug text-slate-300">
                    {w.others}
                  </div>
                </div>
                <div>
                  <div className="mb-1.5 font-body text-[10px] font-medium tracking-wide text-cyan-500 uppercase">
                    NMRSK AI
                  </div>
                  <div className="font-body text-[13px] leading-snug font-medium text-gray-900">
                    {w.us}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

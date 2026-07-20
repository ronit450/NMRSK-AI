import { Check, X } from "lucide-react";
import { whyUs } from "@/data/site-content";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

export function WhyUs() {
  return (
    <div className="bg-navy px-6 py-20 md:px-10">
      <Reveal className="mx-auto max-w-5xl">
        <div className="mb-4 font-body text-xs font-semibold tracking-[2px] text-cyan-400 uppercase">
          Why NMRSK AI
        </div>
        <h2 className="m-0 mb-12 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-white">
          Not another <span className="text-white/40">proof-of-concept shop.</span>
        </h2>
        <Stagger className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w) => (
            <StaggerItem key={w.label} className="h-full">
              <div className="h-full bg-navy-2 p-7">
                <div className="mb-4 font-heading text-[15px] font-bold text-white">{w.label}</div>
                <div className="space-y-3.5">
                  <div className="flex items-start gap-2.5">
                    <X size={14} className="mt-0.5 shrink-0 text-red-400/90" aria-hidden="true" />
                    <div>
                      <div className="mb-1 font-body text-xs font-medium tracking-wide text-slate-500 uppercase">
                        Others
                      </div>
                      <div className="font-body text-[13px] leading-snug text-slate-400">{w.others}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check size={14} className="mt-0.5 shrink-0 text-cyan-400" aria-hidden="true" />
                    <div>
                      <div className="mb-1 font-body text-xs font-medium tracking-wide text-cyan-400 uppercase">
                        NMRSK AI
                      </div>
                      <div className="font-body text-[13px] leading-snug font-medium text-white">{w.us}</div>
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Reveal>
    </div>
  );
}

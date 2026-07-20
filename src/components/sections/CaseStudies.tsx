"use client";

import { useState } from "react";
import { caseStudies } from "@/data/site-content";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { Counter } from "@/components/ui/Counter";
import { DetailModal } from "@/components/ui/DetailModal";

const spanClass: Record<number, string> = {
  5: "md:col-span-5",
  6: "md:col-span-6",
  7: "md:col-span-7",
};

export function CaseStudies() {
  const [active, setActive] = useState<number | null>(null);
  const activeCase = active !== null ? caseStudies[active] : null;

  return (
    <Reveal id="cases" className="mx-auto max-w-5xl px-6 pb-20 md:px-10">
      <div className="mb-4 font-body text-xs font-semibold tracking-[2px] text-cyan-600 uppercase">
        Results
      </div>
      <h2 className="m-0 mb-10 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-gray-900">
        Case Studies
      </h2>
      <Stagger className="grid grid-cols-1 gap-5 md:grid-cols-12">
        {caseStudies.map((cs, i) => (
          <StaggerItem key={cs.title} className={`col-span-1 ${spanClass[cs.span]}`}>
            <button
              type="button"
              onClick={() => cs.details && setActive(i)}
              aria-haspopup={cs.details ? "dialog" : undefined}
              className="h-full w-full cursor-pointer rounded-2xl border border-black/6 bg-white p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
            >
              <div className="font-body text-xs font-semibold tracking-wide text-cyan-600 uppercase">
                {cs.industry}
              </div>
              <h3 className="mt-3.5 mb-2.5 font-heading text-[22px] font-bold text-gray-900">
                {cs.title}
              </h3>
              <p className="m-0 font-body text-sm leading-relaxed text-slate-500">{cs.challenge}</p>
              <div className="mt-5 flex items-baseline gap-2 border-t border-black/5 pt-4">
                <Counter
                  value={cs.stat}
                  className="font-heading text-[32px] font-extrabold text-gray-900"
                />
                <span className="font-body text-[13px] text-slate-400">{cs.statLabel}</span>
              </div>
              {cs.details && (
                <div className="mt-4 font-body text-xs font-medium text-cyan-600">
                  View full case study →
                </div>
              )}
            </button>
          </StaggerItem>
        ))}
      </Stagger>
      <DetailModal
        open={active !== null}
        title={activeCase?.title ?? ""}
        industry={activeCase?.industry ?? ""}
        detail={activeCase?.details}
        onClose={() => setActive(null)}
      />
    </Reveal>
  );
}

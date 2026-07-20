import { sentinelCases } from "@/data/site-content";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";

export function SentinelCases() {
  return (
    <Reveal className="mx-auto max-w-5xl px-6 py-20 md:px-10">
      <div className="mb-4 font-body text-[11px] font-semibold tracking-[2px] text-cyan-500 uppercase">
        Sentinel Projects
      </div>
      <h2 className="m-0 mb-12 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-gray-900">
        From orbit to insight.
      </h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {sentinelCases.map((sc) => (
          <div
            key={sc.title}
            className="overflow-hidden rounded-2xl border border-black/6 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.07)]"
          >
            <div className="h-1.5 bg-gradient-to-r from-cyan-500 to-cyan-600" />
            <div className="px-7 pt-7 pb-6">
              <div className="mb-3.5 inline-block rounded-[10px] bg-cyan-500/8 px-2.5 py-1 font-body text-[10px] font-semibold tracking-wide text-cyan-500 uppercase">
                {sc.industry}
              </div>
              <h3 className="mt-3.5 mb-2.5 font-heading text-xl font-bold text-gray-900">
                {sc.title}
              </h3>
              <p className="m-0 font-body text-sm leading-relaxed text-slate-500">
                {sc.challenge}
              </p>
              <div className="mt-5 flex gap-5 border-t border-black/5 pt-4">
                <div>
                  <Counter
                    value={sc.stat1}
                    className="font-heading text-2xl font-extrabold text-gray-900"
                  />
                  <div className="mt-1 font-body text-[11px] text-slate-400">{sc.label1}</div>
                </div>
                <div>
                  <Counter
                    value={sc.stat2}
                    className="font-heading text-2xl font-extrabold text-gray-900"
                  />
                  <div className="mt-1 font-body text-[11px] text-slate-400">{sc.label2}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

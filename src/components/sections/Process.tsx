import { processSteps } from "@/data/site-content";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  return (
    <Reveal className="mx-auto max-w-5xl px-6 pb-24 md:px-10">
      <div className="mb-4 font-body text-[11px] font-semibold tracking-[2px] text-cyan-500 uppercase">
        Process
      </div>
      <h2 className="m-0 mb-12 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-gray-900">
        How We Work
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <div key={step.num} className="relative">
            <div className="mb-4 font-heading text-5xl font-extrabold text-cyan-500/8">
              {step.num}
            </div>
            <h3 className="m-0 mb-2 font-heading text-lg font-bold text-gray-900">
              {step.title}
            </h3>
            <p className="m-0 font-body text-sm leading-relaxed text-slate-500">{step.desc}</p>
            {i < processSteps.length - 1 && (
              <div className="absolute top-7 -right-3.5 hidden h-px w-7 bg-slate-200 lg:block" />
            )}
          </div>
        ))}
      </div>
    </Reveal>
  );
}

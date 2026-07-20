import { techStack } from "@/data/site-content";
import { Reveal } from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

export function TechStack() {
  return (
    <div className="border-y border-black/4 bg-slate-50 px-6 py-20 md:px-10">
      <Reveal className="mx-auto max-w-5xl">
        <div className="mb-4 font-body text-xs font-semibold tracking-[2px] text-cyan-600 uppercase">
          Tech Stack
        </div>
        <h2 className="m-0 mb-12 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-gray-900">
          Production-grade, <span className="text-slate-400">not proof-of-concept.</span>
        </h2>
        <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {techStack.map((t) => (
            <StaggerItem key={t.name} className="h-full">
              <div className="h-full rounded-xl border border-black/5 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)]">
                <div className="mb-1.5 font-heading text-[13px] font-bold text-gray-900">
                  {t.name}
                </div>
                <div className="font-body text-xs leading-relaxed text-slate-400">{t.desc}</div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Reveal>
    </div>
  );
}

import { industries } from "@/data/site-content";
import { CapabilityCard } from "@/components/ui/CapabilityCard";
import { Reveal } from "@/components/ui/Reveal";

export function Industries() {
  return (
    <Reveal id="industries" className="mx-auto max-w-5xl px-6 pb-20 md:px-10">
      <div className="mb-4 font-body text-[11px] font-semibold tracking-[2px] text-cyan-500 uppercase">
        Industries
      </div>
      <h2 className="m-0 mb-10 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-gray-900">
        Vision AI, tailored to <span className="text-slate-400">your domain.</span>
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((ind) => (
          <CapabilityCard
            key={ind.name}
            title={ind.name}
            sub={ind.desc}
            image={ind.img}
            numberLabel={ind.num}
            aspect="wide"
          />
        ))}
      </div>
    </Reveal>
  );
}

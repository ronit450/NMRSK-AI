import { skillGrid } from "@/data/site-content";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <Reveal id="about" className="mx-auto max-w-5xl px-6 py-20 md:px-10 md:py-24">
      <div className="mb-8 font-body text-[11px] font-semibold tracking-[2px] text-cyan-500 uppercase">
        About the Founder
      </div>
      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[360px_1fr] md:gap-15">
        <div className="relative mx-auto w-full max-w-[360px] md:mx-0">
          <div className="flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[20px] border border-cyan-400/10 bg-gradient-to-br from-navy to-navy-2">
            <div className="p-8 text-center">
              <div className="mx-auto mb-5 flex h-30 w-30 items-center justify-center rounded-full border-2 border-dashed border-cyan-400/15 bg-cyan-400/6">
                <span className="font-body text-[11px] text-cyan-400/35">Photo</span>
              </div>
              <div className="font-heading text-[22px] font-bold text-white">Ronit Kumar</div>
              <div className="mt-1.5 font-body text-[13px] text-white/35">Founder & CEO</div>
            </div>
          </div>
          <div className="absolute -right-3 -bottom-3 rounded-xl bg-cyan-500 px-5 py-3.5 shadow-[0_8px_24px_rgba(6,182,212,0.25)]">
            <div className="font-heading text-xl font-bold text-white">5+</div>
            <div className="mt-1 font-body text-[10px] text-white/70">Years in CV</div>
          </div>
        </div>

        <div>
          <h2 className="m-0 mb-5 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-gray-900">
            Building the bridge between
            <br />
            <span className="text-slate-400">AI research and real-world deployment.</span>
          </h2>
          <p className="m-0 mb-5 font-body text-base leading-relaxed text-slate-500">
            Ronit Kumar founded NMRSK AI with a singular mission: to make production-grade
            computer vision accessible to every industry. With deep expertise spanning object
            detection, multi-object tracking, and vision-language models, Ronit has led
            end-to-end deployments across logistics, agriculture, retail, and manufacturing.
          </p>
          <p className="m-0 mb-8 font-body text-base leading-relaxed text-slate-500">
            Before NMRSK AI, Ronit built and shipped CV systems that processed millions of
            frames daily — from aerial drone analytics to real-time defect detection on factory
            floors. His approach combines research rigor with engineering pragmatism: every
            system ships production-ready, not as a proof of concept.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skillGrid.map((s) => (
              <div key={s.title} className="rounded-xl border border-black/5 bg-slate-50 p-5">
                <div className="font-heading text-sm font-bold text-gray-900">{s.title}</div>
                <div className="mt-1.5 font-body text-[13px] leading-relaxed text-slate-400">
                  {s.desc}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-cyan-400/10 bg-gradient-to-br from-navy to-navy-2 p-6">
            <div className="font-body text-[17px] leading-relaxed text-white/65 italic">
              &ldquo;The best computer vision system is the one your team never has to think
              about — it just works, silently transforming raw pixels into decisions.&rdquo;
            </div>
            <div className="mt-3 font-body text-[13px] font-medium text-cyan-400/60">
              — Ronit Kumar
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

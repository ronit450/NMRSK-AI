import { testimonials } from "@/data/site-content";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <Reveal className="mx-auto max-w-5xl px-6 pb-24 md:px-10">
      <div className="mb-4 font-body text-[11px] font-semibold tracking-[2px] text-cyan-500 uppercase">
        Testimonials
      </div>
      <h2 className="m-0 mb-12 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-gray-900">
        What our partners say.
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="flex flex-col rounded-2xl border border-black/6 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)]"
          >
            <div className="flex-1 font-body text-[15px] leading-relaxed text-slate-600 italic">
              {t.quote}
            </div>
            <div className="mt-5 flex items-center gap-3 border-t border-black/5 pt-4">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full font-heading text-sm font-bold text-white"
                style={{
                  background: `linear-gradient(135deg, ${t.color1}, ${t.color2})`,
                }}
              >
                {t.initials}
              </div>
              <div>
                <div className="font-heading text-sm font-semibold text-gray-900">{t.name}</div>
                <div className="font-body text-xs text-slate-400">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

import { faqs } from "@/data/site-content";
import { Reveal } from "@/components/ui/Reveal";

export function FAQ() {
  return (
    <Reveal className="mx-auto max-w-3xl px-6 pb-24 md:px-10">
      <div className="mb-4 font-body text-[11px] font-semibold tracking-[2px] text-cyan-500 uppercase">
        FAQ
      </div>
      <h2 className="m-0 mb-10 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-gray-900">
        Common questions.
      </h2>
      <div className="flex flex-col gap-3">
        {faqs.map((faq) => (
          <div key={faq.q} className="rounded-xl border border-black/6 bg-white px-6 py-5">
            <div className="mb-2 font-heading text-[15px] font-semibold leading-snug text-gray-900">
              {faq.q}
            </div>
            <div className="font-body text-sm leading-relaxed text-slate-500">{faq.a}</div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

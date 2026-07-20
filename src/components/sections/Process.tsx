import { processSteps } from "@/data/site-content";
import { Reveal } from "@/components/ui/Reveal";

const NODES = [
  { cx: 127, cy: 95, color: "#06B6D4", gradient: "linear-gradient(135deg, #06B6D4, #22d3ee)", delay: "0s" },
  { cx: 382, cy: 70, color: "#0EA5E9", gradient: "linear-gradient(135deg, #0EA5E9, #38bdf8)", delay: "0.4s" },
  { cx: 637, cy: 45, color: "#6366F1", gradient: "linear-gradient(135deg, #6366F1, #818cf8)", delay: "0.8s" },
  { cx: 892, cy: 15, color: "#8B5CF6", gradient: "linear-gradient(135deg, #8B5CF6, #a78bfa)", delay: "1.2s" },
];

export function Process() {
  return (
    <div className="relative overflow-hidden bg-white py-20 pb-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(6,182,212,0.06), transparent)" }}
      />

      <Reveal className="relative mx-auto max-w-5xl px-6 md:px-10">
        <div className="mb-4 font-body text-xs font-semibold tracking-[2px] text-cyan-600 uppercase">
          Process
        </div>
        <h2 className="m-0 mb-5 font-heading text-[clamp(28px,3.5vw,44px)] leading-[1.1] font-extrabold tracking-[-1px] text-gray-900">
          How We Work
        </h2>
        <p className="m-0 mb-14 max-w-[480px] font-body text-base leading-relaxed text-slate-500">
          A proven four-phase methodology that takes you from raw data to production AI.
        </p>

        <div className="relative pt-5">
          <svg
            viewBox="0 0 1020 120"
            preserveAspectRatio="none"
            fill="none"
            className="hidden h-[120px] w-full overflow-visible sm:block"
          >
            <defs>
              <linearGradient id="processPathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06B6D4" />
                <stop offset="33%" stopColor="#0EA5E9" />
                <stop offset="66%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            <path
              d="M 127 95 C 200 95, 220 70, 382 70 C 500 70, 520 45, 637 45 C 760 45, 780 15, 892 15"
              stroke="rgba(0,0,0,0.08)"
              strokeWidth={2}
              strokeLinecap="round"
            />
            <path
              d="M 127 95 C 200 95, 220 70, 382 70 C 500 70, 520 45, 637 45 C 760 45, 780 15, 892 15"
              stroke="url(#processPathGrad)"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeDasharray="8 4"
              style={{ animation: "path-dash 2s linear infinite" }}
            />
            {NODES.map((n) => (
              <g key={n.color}>
                <circle cx={n.cx} cy={n.cy} r={24} fill="none" stroke={n.color} strokeWidth={1} opacity={0.2} style={{ animation: `node-pulse 2.5s ease-in-out infinite ${n.delay}` }} />
                <circle cx={n.cx} cy={n.cy} r={18} fill="#ffffff" stroke={n.color} strokeWidth={2.5} />
                <circle cx={n.cx} cy={n.cy} r={7} fill={n.color} style={{ animation: `node-pulse 2.5s ease-in-out infinite ${n.delay}` }} />
              </g>
            ))}
          </svg>

          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {processSteps.map((step, i) => (
              <div key={step.num} className="flex flex-col items-center px-4 text-center">
                <div
                  className="mb-2 bg-clip-text font-heading text-[42px] leading-none font-extrabold text-transparent"
                  style={{ backgroundImage: NODES[i].gradient }}
                >
                  {step.num}
                </div>
                <h3 className="m-0 mb-2.5 font-heading text-lg font-bold text-gray-900">{step.title}</h3>
                <p className="m-0 font-body text-[13px] leading-relaxed text-slate-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
